# HTTPS Email Implementation Guide (Brevo)

## 1. Background & Decision

DigitalOcean blocks outbound traffic on traditional SMTP ports (`25`, `465`, and `587`) on Droplets and does not lift this restriction. Because production (`ashdel-app` in [docker-compose.prod.yml](../docker-compose.prod.yml)) was previously configured for Namecheap Private Email SMTP (`mail.privateemail.com:465`), outbound emails cannot connect from the production server.

**Chosen solution:** **Brevo (Free Tier)** via its **HTTPS REST API** (`POST https://api.brevo.com/v3/smtp/email` over port `443`).

- **Cost:** $0/month
- **Free tier limit:** 300 emails/day (resets daily; no overage charges — returns HTTP `429` if exceeded)
- **Port used:** `443` (HTTPS, allowed on DigitalOcean by default)
- **Inbound mail:** Unaffected — keep Namecheap Private Email MX records untouched so existing mailboxes (e.g., `support@ashdelfleet.com`) continue receiving mail.

---

## 2. Current Email Architecture

All outgoing email goes through Payload CMS's `email` adapter in [src/payload.config.ts](../src/payload.config.ts):

| Call Site | Trigger | Recipients | Content |
| --- | --- | --- | --- |
| [src/app/api/lane-quotes/draft/route.ts](../src/app/api/lane-quotes/draft/route.ts) | User saves a draft lane quote | Requester `email` (`string`) | Plain text + HTML resume link |
| [src/collections/LaneQuotes.ts](../src/collections/LaneQuotes.ts) | Lane quote submitted | `[requesterEmail, ADMIN_EMAIL?]` (`string[]`) | Plain text + HTML summary table |
| [src/collections/DriverApplications.ts](../src/collections/DriverApplications.ts) | Driver application submitted | `[applicantEmail, ADMIN_EMAIL?]` (`string[]`) | Plain text + HTML summary table |
| [src/collections/InvestorInquiries.ts](../src/collections/InvestorInquiries.ts) | Investor inquiry submitted | `[investorEmail, ADMIN_EMAIL?]` (`string[]`) | Plain text + HTML summary table |

Because all 4 call sites use `payload.sendEmail(...)`, **switching only the `email` adapter in `src/payload.config.ts` requires zero changes to the collections or API route.**

---

## 3. What To Do Next (Step-by-Step)

### Step 1: Confirm Your Brevo Dashboard Settings

Before deploying code, double-check these in your Brevo dashboard:

1. **API Key:** Create an API key under **SMTP & API → API Keys** (this is **not** the SMTP password/key — it starts with `xkeysib-...`). Copy it for `BREVO_API_KEY`.
2. **Sender & Domain Verification:** Verify `ashdelfleet.com` under **Senders, Domains & Dedicated IPs → Domains**:
   - **DKIM:** Add the Brevo DNS records shown in the dashboard.
   - **SPF:** If you already have a Namecheap SPF TXT record, merge Brevo's `include:` mechanism into that single `v=spf1 ... ~all` record rather than creating a second SPF record.
   - **DMARC:** Ensure `_dmarc.ashdelfleet.com` has a TXT record (e.g., `v=DMARC1; p=none; rua=mailto:support@ashdelfleet.com`).
   - **MX Records:** Leave Namecheap's MX records untouched.
3. **Verified Sender Address:** Confirm the exact sender address you will use (e.g., `support@ashdelfleet.com`) is verified in Brevo.

---

### Step 2: Test Brevo From Your DigitalOcean Droplet

Run this on your production server to confirm port `443` and your API key work before changing any code:

```bash
curl --request POST \
  --url https://api.brevo.com/v3/smtp/email \
  --header 'accept: application/json' \
  --header 'api-key: YOUR_BREVO_API_KEY' \
  --header 'content-type: application/json' \
  --data '{
    "sender": {
      "name": "ASHDEL LLC",
      "email": "support@ashdelfleet.com"
    },
    "to": [
      {
        "email": "YOUR_TEST_EMAIL@example.com"
      }
    ],
    "subject": "Brevo HTTPS test from DigitalOcean",
    "textContent": "If you received this, Brevo HTTPS email works from DigitalOcean."
  }'
```

Expected response: HTTP `201 Created` with a JSON body containing `messageId`.

---

### Step 3: Add the Brevo HTTPS Adapter

Create a zero-dependency adapter at `src/lib/email/brevo-adapter.ts`:

```ts
import type { EmailAdapter, SendEmailOptions } from 'payload'

type BrevoRecipient = {
  email: string
  name?: string
}

type BrevoEmailAdapterArgs = {
  apiKey: string
  defaultFromAddress: string
  defaultFromName: string
}

const normalizeRecipients = (value: SendEmailOptions['to']): BrevoRecipient[] => {
  if (!value) return []
  const items = Array.isArray(value) ? value : [value]

  return items
    .map((item): BrevoRecipient | null => {
      if (typeof item === 'string') {
        const email = item.trim()
        return email ? { email } : null
      }
      if (item?.address) {
        return {
          email: item.address.trim(),
          ...(item.name ? { name: item.name } : {}),
        }
      }
      return null
    })
    .filter((item): item is BrevoRecipient => item !== null)
}

const normalizeReplyTo = (replyTo: SendEmailOptions['replyTo']): BrevoRecipient | undefined => {
  if (!replyTo) return undefined
  if (Array.isArray(replyTo)) return normalizeRecipients(replyTo)[0]
  return normalizeRecipients(replyTo)[0]
}

export const brevoEmailAdapter = ({
  apiKey,
  defaultFromAddress,
  defaultFromName,
}: BrevoEmailAdapterArgs): EmailAdapter => {
  return () => ({
    name: 'brevo-https',
    defaultFromAddress,
    defaultFromName,
    sendEmail: async (message) => {
      const to = normalizeRecipients(message.to)
      if (to.length === 0) {
        throw new Error('Cannot send email without at least one recipient.')
      }

      const sender: BrevoRecipient =
        typeof message.from === 'string'
          ? { email: message.from, name: defaultFromName }
          : {
              email: message.from?.address || defaultFromAddress,
              name: message.from?.name || defaultFromName,
            }

      const replyTo = normalizeReplyTo(message.replyTo)

      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          'api-key': apiKey,
        },
        body: JSON.stringify({
          sender,
          to,
          subject: message.subject,
          ...(message.html ? { htmlContent: message.html } : {}),
          ...(message.text ? { textContent: message.text } : {}),
          ...(replyTo ? { replyTo } : {}),
        }),
        signal: AbortSignal.timeout(10_000),
      })

      if (!response.ok) {
        const errorBody = await response.text()
        throw new Error(`Brevo API failed (${response.status}): ${errorBody}`)
      }

      return response.json()
    },
  })
}
```

Key details tailored to this repo:
- Uses Brevo's required `api-key` header (not `Authorization: Bearer`).
- Uses Brevo's field names: `sender`, `to` (array of `{ email, name? }`), `htmlContent`, `textContent`, `replyTo`.
- Handles both `string` and `string[]` for `to`, matching `LaneQuotes`, `DriverApplications`, and `InvestorInquiries` when `ADMIN_EMAIL` is set.
- `AbortSignal.timeout(10_000)` matches the existing `connectionTimeout: 10000` in [src/payload.config.ts](../src/payload.config.ts).
- Throws on non-2xx responses so existing `try/catch` blocks log errors via `req.payload.logger.error(...)` without breaking form submissions.

---

### Step 4: Wire It Into `src/payload.config.ts`

Use Brevo HTTPS when `BREVO_API_KEY` is set, and fall back to Nodemailer SMTP for local development if `SMTP_HOST` is set:

```ts
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { brevoEmailAdapter } from './lib/email/brevo-adapter'

const defaultFromAddress =
  process.env.EMAIL_FROM ||
  process.env.SMTP_FROM ||
  process.env.SMTP_USER ||
  'support@ashdelfleet.com'
const defaultFromName = process.env.EMAIL_FROM_NAME || 'ASHDEL LLC'

const email = process.env.BREVO_API_KEY
  ? brevoEmailAdapter({
      apiKey: process.env.BREVO_API_KEY,
      defaultFromAddress,
      defaultFromName,
    })
  : nodemailerAdapter({
      defaultFromAddress,
      defaultFromName,
      skipVerify: true,
      transportOptions: process.env.SMTP_HOST
        ? {
            host: process.env.SMTP_HOST,
            port: Number(process.env.SMTP_PORT || 587),
            secure: Number(process.env.SMTP_PORT || 587) === 465,
            connectionTimeout: 10000,
            auth: {
              user: process.env.SMTP_USER,
              pass: process.env.SMTP_PASS,
            },
          }
        : undefined,
    })
```

> **Note:** `src/payload.config.ts` currently falls back to `no-reply@ashdel.com`, whereas the verified domain in [README.md](../README.md) is `ashdelfleet.com`. Always set `EMAIL_FROM` explicitly to your verified Brevo sender address.

---

### Step 5: Update Environment Variables

Add these to:
1. Production `/opt/ashdel/.env` on DigitalOcean (`chmod 600`)
2. [.env.example](../.env.example) (placeholder values only)
3. [README.md](../README.md) server setup section
4. Local `.env` (optional — omit `BREVO_API_KEY` locally if you want to keep using SMTP for dev)

```env
# Brevo HTTPS Email API (Production - bypasses DigitalOcean SMTP port blocks)
BREVO_API_KEY=xkeysib-<your-brevo-api-key>
EMAIL_FROM=support@ashdelfleet.com
EMAIL_FROM_NAME=ASHDEL LLC
ADMIN_EMAIL=operations@ashdelfleet.com
```

---

### Step 6: Deploy & Verify

1. **Deploy a new release tag** (GitHub Actions builds the image and deploys via `docker-compose.prod.yml`):
   ```bash
   git tag v1.0.x
   git push origin v1.0.x
   ```
   *(If you only edited `/opt/ashdel/.env`, restart the container with `docker compose -f docker-compose.prod.yml restart app`.)*

2. **Test all 4 email flows in production:**
   - Save a draft lane quote → confirm resume link email arrives.
   - Submit a lane quote → confirm requester + `ADMIN_EMAIL` receive summary email.
   - Submit a driver application → confirm applicant + `ADMIN_EMAIL` receive summary email.
   - Submit an investor inquiry → confirm investor + `ADMIN_EMAIL` receive summary email.

3. **Check logs & deliverability:**
   ```bash
   docker logs --tail 100 ashdel-app
   ```
   Also check the Brevo **Transactional → Logs** dashboard and inspect received email headers (`Authentication-Results`) to confirm `spf=pass`, `dkim=pass`, and `dmarc=pass`.

---

## 4. Rollback & Contingency

- If Brevo returns `429` (daily 300-email cap reached) or `401` (invalid API key), errors are logged in `ashdel-app` container logs.
- All form submissions are persisted in PostgreSQL **before** `sendEmail` runs, and every collection wraps `sendEmail` in `try/catch`, so **no submissions are lost** if email delivery fails.
- To temporarily disable Brevo, remove `BREVO_API_KEY` from `/opt/ashdel/.env` and restart the `app` container.
- Alternative fallback: Brevo also supports SMTP on port `2525` (`smtp-relay.brevo.com:2525`) with `nodemailer`, though HTTPS (`443`) is preferred.
