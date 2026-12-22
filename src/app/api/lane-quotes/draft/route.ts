import crypto from 'node:crypto'
import configPromise from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import type { LaneQuote } from '@/payload-types'

type DraftPayloadBody = {
  draftToken?: string | null
  lastSavedStep?: number
  submit?: boolean
  data: Omit<
    LaneQuote,
    'id' | 'createdAt' | 'updatedAt' | 'status' | 'draftToken' | 'lastSavedStep'
  >
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('token')?.trim()
  if (!token) {
    return NextResponse.json({ error: 'Draft token is required.' }, { status: 400 })
  }

  try {
    const payload = await getPayload({ config: configPromise })
    const result = await payload.find({
      collection: 'lane-quotes',
      where: {
        and: [{ draftToken: { equals: token } }, { status: { equals: 'draft' } }],
      },
      limit: 1,
      overrideAccess: true,
    })

    const draft = result.docs[0]
    if (!draft) {
      return NextResponse.json(
        { error: 'Draft not found or has already been submitted.' },
        { status: 404 },
      )
    }

    return NextResponse.json({
      draftToken: draft.draftToken,
      lastSavedStep: draft.lastSavedStep ?? 0,
      data: {
        serviceType: draft.serviceType,
        requesterInfo: draft.requesterInfo,
        shipmentDetails: draft.shipmentDetails,
        dryVan: draft.dryVan,
        drayage: draft.drayage,
        dedicated: draft.dedicated,
        partner3pl: draft.partner3pl,
      },
    })
  } catch (err) {
    console.error('Failed to load draft:', err)
    return NextResponse.json({ error: 'Unable to load saved draft.' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as DraftPayloadBody
    const email = body?.data?.requesterInfo?.email?.trim()

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: 'A valid email address is required to save a draft.' },
        { status: 400 },
      )
    }

    const payload = await getPayload({ config: configPromise })
    const existingToken = body.draftToken?.trim()
    let existingDoc: LaneQuote | undefined

    if (existingToken) {
      const found = await payload.find({
        collection: 'lane-quotes',
        where: {
          and: [{ draftToken: { equals: existingToken } }, { status: { equals: 'draft' } }],
        },
        limit: 1,
        overrideAccess: true,
      })
      existingDoc = found.docs[0]
    }

    const isFinalSubmit = Boolean(body.submit)
    const draftToken = existingDoc?.draftToken || existingToken || crypto.randomUUID()
    const status: LaneQuote['status'] = isFinalSubmit ? 'submitted' : 'draft'
    const lastSavedStep = typeof body.lastSavedStep === 'number' ? body.lastSavedStep : 0

    const quoteData = {
      ...body.data,
      status,
      draftToken,
      lastSavedStep,
    }

    if (existingDoc) {
      await payload.update({
        collection: 'lane-quotes',
        id: existingDoc.id,
        data: quoteData,
        overrideAccess: true,
      })
    } else {
      await payload.create({
        collection: 'lane-quotes',
        data: quoteData,
        overrideAccess: true,
      })
    }

    if (isFinalSubmit) {
      return NextResponse.json({ status: 'submitted', draftToken })
    }

    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || req.nextUrl.origin
    const resumeUrl = `${baseUrl}/request-lane-quote?draft=${encodeURIComponent(draftToken)}`

    const requesterInfo = body.data.requesterInfo
    const requesterName =
      requesterInfo.requesterType === 'company'
        ? requesterInfo.contactName?.trim() || requesterInfo.companyName?.trim()
        : requesterInfo.fullName?.trim()

    const greeting = requesterName ? `Hello ${requesterName},` : 'Hello,'

    await payload.sendEmail({
      to: email,
      subject: 'Continue Your ASHDEL Freight Quote Request',
      text: [
        greeting,
        '',
        'You saved your freight quote request as a draft. Use the link below to continue where you left off:',
        '',
        resumeUrl,
        '',
        'Thank you,',
        'ASHDEL LLC Dispatch & Operations',
      ].join('\n'),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0D1624;">
          <h2 style="color: #0284c7;">Continue Your Freight Quote Request</h2>
          <p>${greeting}</p>
          <p>You saved your ASHDEL LLC freight quote request as a draft. Click the button below to resume where you left off:</p>
          <p style="margin: 24px 0;">
            <a href="${resumeUrl}" style="background-color: #0284c7; color: #ffffff; padding: 12px 20px; text-decoration: none; border-radius: 6px; font-weight: bold;">
              Resume Quote Request
            </a>
          </p>
          <p style="font-size: 13px; color: #475569;">Or copy and paste this link into your browser:<br />${resumeUrl}</p>
          <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
          <p style="font-size: 12px; color: #64748b;">ASHDEL LLC &bull; Dispatch &amp; Operations</p>
        </div>
      `,
    })

    return NextResponse.json({
      status: 'draft',
      draftToken,
      resumeUrl,
      emailSent: true,
    })
  } catch (err) {
    console.error('Failed to save draft:', err)
    return NextResponse.json({ error: 'Unable to save draft.' }, { status: 500 })
  }
}
