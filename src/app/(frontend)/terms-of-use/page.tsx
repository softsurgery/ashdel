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
    return { title: 'Terms of Use | ASHDEL LLC' }
  }

  return {
    title: `${doc.title} | ASHDEL LLC`,
    description:
      'Terms & Conditions of Carriage, Cargo Liability, Accessorials, and Website Use for ASHDEL LLC (USDOT #3628487 | MC #1242182 | SCAC: AKNN).',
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
