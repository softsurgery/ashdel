import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ContentPageView } from '@/components/ContentPageView'
import { RichTextContent } from '@/components/RichTextContent'
import { getContentBySlug } from '@/lib/content'

export const dynamic = 'force-dynamic'

interface ContentSlugPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: ContentSlugPageProps): Promise<Metadata> {
  const { slug } = await params
  const doc = await getContentBySlug(slug)

  if (!doc) {
    return { title: 'Content Not Found | ASHDEL LLC' }
  }

  return {
    title: `${doc.title} | ASHDEL LLC`,
  }
}

export default async function ContentSlugPage({ params }: ContentSlugPageProps) {
  const { slug } = await params
  const doc = await getContentBySlug(slug)

  if (!doc) {
    notFound()
  }

  return (
    <ContentPageView eyebrow={doc.eyebrow} title={doc.title}>
      <RichTextContent data={doc.body} />
    </ContentPageView>
  )
}
