import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentPageView } from '@/components/ContentPageView'
import { RichTextContent } from '@/components/RichTextContent'
import { getContentBySlug } from '@/lib/content'

export const dynamic = 'force-dynamic'

const TERMS_SLUGS = ['terms-and-conditions', 'terms-of-use']

export async function generateMetadata(): Promise<Metadata> {
  const doc = await getContentBySlug(TERMS_SLUGS)

  if (!doc) {
    return { title: 'Terms & Conditions | ASHDEL LLC' }
  }

  return {
    title: `${doc.title} | ASHDEL LLC`,
    description:
      'Terms & Conditions and Terms of Use for ASHDEL LLC (USDOT #3628487 | MC #1242182 | SCAC: AKNN).',
  }
}

export default async function TermsOfUsePage() {
  const doc = await getContentBySlug(TERMS_SLUGS)

  if (!doc) {
    notFound()
  }

  return (
    <ContentPageView eyebrow={doc.eyebrow} title={doc.title}>
      <RichTextContent data={doc.body} />
    </ContentPageView>
  )
}
