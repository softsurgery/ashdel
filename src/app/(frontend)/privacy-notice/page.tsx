import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentPageView } from '@/components/ContentPageView'
import { RichTextContent } from '@/components/RichTextContent'
import { getContentBySlug } from '@/lib/content'

export const dynamic = 'force-dynamic'

const PRIVACY_SLUGS = ['privacy-notice']

export async function generateMetadata(): Promise<Metadata> {
  const doc = await getContentBySlug(PRIVACY_SLUGS)

  if (!doc) {
    return { title: 'Privacy Notice | ASHDEL LLC' }
  }

  return {
    title: `${doc.title} | ASHDEL LLC`,
    description:
      'Privacy Policy & Cookies Disclosure for ASHDEL LLC (USDOT #3628487 | MC #1242182 | SCAC: AKNN).',
  }
}

export default async function PrivacyNoticePage() {
  const doc = await getContentBySlug(PRIVACY_SLUGS)

  if (!doc) {
    notFound()
  }

  return (
    <ContentPageView eyebrow={doc.eyebrow} title={doc.title}>
      <RichTextContent data={doc.body} />
    </ContentPageView>
  )
}
