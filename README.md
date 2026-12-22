# ASHDEL LLC (`ASHDELFLEET.COM`)

Asset-based 48-state truckload, drop-and-hook, intermodal rail drayage, and dedicated contract carriage web application built with **Next.js 16**, **Payload CMS 3**, **PostgreSQL**, **Tailwind CSS v4**, **shadcn/ui**, and **GSAP**.

## Tech Stack

- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **CMS & Database:** Payload CMS 3 (`@payloadcms/db-postgres`) + PostgreSQL
- **Styling & UI:** Tailwind CSS v4, shadcn/ui (`new-york` style), `next-themes` (Light / Dark / System mode)
- **Typography:** `Space Grotesk` (headings) and `DM Sans` (body) via `next/font/google`
- **Animations:** GSAP + `@gsap/react` + `ScrollTrigger` (splash screen, hero parallax, stat counters, scroll reveals, and infinite client logo carousel)

## Features

- **Branded Splash Screen & GSAP Choreography:** Full-screen `#0D1624` splash screen with smooth curtain-up handoff into the Hero section, scroll-scrubbed hero background parallax, animated metric counters, directional split reveals, and `prefers-reduced-motion` support.
- **Dark Mode (`next-themes` + shadcn/ui):** `ModeToggle` dropdown (`Light`, `Dark`, `System`) in the sticky header with 300ms CSS color/background/border transitions and dedicated light/dark brand logos.
- **Dynamic Client Ecosystem Carousel:** Full-width (`w-screen`) infinite GSAP marquee fetching client records (`AMAZON`, `FEDEX`, `J.B. HUNT`, `BNSF RAILWAY`, `UNION PACIFIC`, `CITY OF HOUSTON`, `COOK COUNTY / IDOT`) and their light/dark SVG logos from Payload `clients` & `media` collections.
- **Interactive Freight & Recruiting Tools:**
  - Instant Freight Rate Estimator (`dryvan`, `drayage`, `dedicated`, `partner3pl`)
  - Live ELD Shipment & ePOD reference lookup
  - Filterable Client Testimonials with an endorsement submission dialog
  - CDL-A Driver Pre-Qualification form
- **Dedicated Legal Route:** `/terms-of-use` page for Terms & Conditions of Carriage and Website Use, linked from the header and footer `LEGAL` section.

## Payload CMS Collections

- **`users`** (`src/collections/Users.ts`): Auth-enabled admin users.
- **`media`** (`src/collections/Media.ts`): Upload-enabled media assets stored in `media/` and served at `/api/media/file/<filename>`.
- **`clients`** (`src/collections/Clients.ts`): Client entries with `name`, `logo` (`media`), `darkLogo` (`media`), and `order`.

## Local Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Configure environment variables in `.env`:

   ```env
   DATABASE_URL=postgres://postgres:<password>@127.0.0.1:5432/ashdel
   PAYLOAD_SECRET=<your-secret>
   ```

3. Start the development server:

   ```bash
   pnpm dev
   ```

4. Open `http://localhost:3000` for the site and `http://localhost:3000/admin` for the Payload CMS admin panel.

## Scripts

- `pnpm dev` — Start Next.js development server
- `pnpm build` — Build for production
- `pnpm start` — Start production server
- `pnpm payload generate:types` — Regenerate `src/payload-types.ts` from Payload collections
- `pnpm test:int` — Run Vitest integration tests
- `pnpm test:e2e` — Run Playwright end-to-end tests

## Project Structure

```text
src/
├── app/
│   ├── icon.png & apple-icon.png         # App Router favicons generated from logo
│   ├── (frontend)/
│   │   ├── layout.tsx                    # Fonts, ThemeProvider, metadata
│   │   ├── page.tsx                      # Landing page (fetches clients from Payload)
│   │   ├── styles.css                    # Tailwind v4 theme variables & dark mode
│   │   └── terms-of-use/page.tsx         # Dedicated Terms of Use page
│   └── (payload)/                        # Payload admin & API routes
├── collections/
│   ├── Clients.ts                        # Clients collection (logo & darkLogo)
│   ├── Media.ts                          # Media uploads collection
│   └── Users.ts                          # Admin users collection
├── components/
│   ├── landing/                          # Header, SplashScreen, Hero, Services, Clients, Quote/Careers, Footer
│   ├── ui/                               # shadcn/ui components
│   ├── mode-toggle.tsx                   # Light / Dark / System dropdown toggle
│   └── theme-provider.tsx                # next-themes provider
└── lib/
    ├── gsap.ts                           # GSAP & ScrollTrigger registration
    └── utils.ts                          # Utility helpers
```

## Deployment (GitHub Actions + Docker)

Production deployments are automated via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The Docker image is built on GitHub Actions (avoiding high memory usage on the production server), pushed to GitHub Container Registry (`ghcr.io/zc-houssem/ashdel`), and deployed over SSH using `docker-compose.prod.yml`.

### Triggers

- **Tag push** (any tag, e.g. `v1.0.0`) — pushing to `main` alone does **not** trigger a deployment.
- **Manual run** via `workflow_dispatch` in the GitHub Actions tab.

Images are tagged in GHCR with `latest`, the git tag name, and the short commit SHA.

### Deploy a Release

```bash
git tag v1.0.0
git push origin v1.0.0
```

### Required GitHub Secrets

Configure these under **Settings → Secrets and variables → Actions**:

| Secret | Description |
| --- | --- |
| `SERVER_HOST` | Production server IP or hostname |
| `SERVER_USER` | SSH user for deployment (e.g. `root`) |
| `SERVER_SSH_KEY` | Private SSH key authorized on the server |
| `SERVER_PORT` | SSH port *(optional, defaults to `22`)* |

Also ensure **Settings → Actions → General → Workflow permissions** has **Read and write permissions** enabled so GitHub Actions can push images to GHCR.

### Server Setup (`/opt/ashdel`)

The production server hosts:

- `/opt/ashdel/docker-compose.prod.yml` — Runs `ashdel-app` (Next.js standalone) and `ashdel-postgres` (`postgres:16-alpine`).
- `/opt/ashdel/media/` — Persistent volume mounted to `/app/media` for Payload CMS uploads.
- `/opt/ashdel/.env` — Production environment variables (`chmod 600`):

```env
POSTGRES_DB=ashdel
POSTGRES_USER=ashdel
POSTGRES_PASSWORD=<strong-password>
DATABASE_URL=postgres://ashdel:<strong-password>@postgres:5432/ashdel
PAYLOAD_SECRET=<strong-secret>
ALLOWED_DEV_ORIGINS=

# Namecheap Private Email SMTP
SMTP_HOST=mail.privateemail.com
SMTP_PORT=465
SMTP_USER=support@ashdelfleet.com
SMTP_PASS=<smtp-password>
SMTP_FROM=support@ashdelfleet.com
```
