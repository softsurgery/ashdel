import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentPageView } from '@/components/ContentPageView'
import { RichTextContent } from '@/components/RichTextContent'
import { getContentBySlug } from '@/lib/content'

export const dynamic = 'force-dynamic'

const CONDUCT_SLUGS = ['code-of-conduct']

export async function generateMetadata(): Promise<Metadata> {
  const doc = await getContentBySlug(CONDUCT_SLUGS)

  if (!doc) {
    return { title: 'Code of Conduct | ASHDEL LLC' }
  }

  return {
    title: `${doc.title} | ASHDEL LLC`,
    description:
      'Code of Conduct, Ethics, Safety, and Compliance standards for ASHDEL LLC (USDOT #3628487 | MC #1242182 | SCAC: AKNN).',
  }
}

export default async function CodeOfConductPage() {
  const doc = await getContentBySlug(CONDUCT_SLUGS)

  if (!doc) {
    notFound()
  }

  return (
    <ContentPageView eyebrow={doc.eyebrow} title={doc.title}>
      <RichTextContent data={doc.body} />
    </ContentPageView>
  )
}
