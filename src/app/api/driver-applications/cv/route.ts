import configPromise from '@payload-config'
import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'

const MAX_CV_SIZE_BYTES = 5 * 1024 * 1024
const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
])
const ALLOWED_EXTENSIONS = /\.(pdf|doc|docx)$/i

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('file')

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No CV file was provided.' }, { status: 400 })
    }

    if (file.size > MAX_CV_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'CV file must be 5 MB or smaller.' },
        { status: 400 },
      )
    }

    if (!ALLOWED_MIME_TYPES.has(file.type) && !ALLOWED_EXTENSIONS.test(file.name)) {
      return NextResponse.json(
        { error: 'Only PDF, DOC, or DOCX files are accepted.' },
        { status: 400 },
      )
    }

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const payload = await getPayload({ config: configPromise })

    const uploaded = await payload.create({
      collection: 'media',
      data: {
        alt: `Driver CV - ${file.name}`,
      },
      file: {
        data: buffer,
        mimetype: file.type || 'application/octet-stream',
        name: file.name,
        size: file.size,
      },
      overrideAccess: true,
    })

    return NextResponse.json({
      id: uploaded.id,
      filename: uploaded.filename ?? file.name,
      url: uploaded.url ?? null,
    })
  } catch (err) {
    console.error('Failed to upload CV:', err)
    return NextResponse.json(
      { error: 'Unable to upload CV right now. Please try again.' },
      { status: 500 },
    )
  }
}
