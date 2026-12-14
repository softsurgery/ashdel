import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Content } from '@/payload-types'
import { cn } from '@/lib/utils'

interface RichTextContentProps {
  data: Content['body']
  className?: string
}

/**
 * Renders Payload Lexical richText content with consistent light/dark typography styles.
 */
export function RichTextContent({ data, className }: RichTextContentProps) {
  return (
    <RichText
      data={data}
      className={cn(
        'space-y-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed',
        '[&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:text-[#0D1624] dark:[&_h1]:text-white',
        '[&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0D1624] dark:[&_h2]:text-white [&_h2]:pt-2',
        '[&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#0D1624] dark:[&_h3]:text-white [&_h3]:pt-1',
        '[&_strong]:text-[#0D1624] dark:[&_strong]:text-white [&_strong]:font-semibold',
        '[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2',
        '[&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2',
        '[&_a]:text-sky-600 dark:[&_a]:text-sky-400 [&_a]:underline [&_a:hover]:text-sky-700 dark:[&_a:hover]:text-sky-300',
        '[&_blockquote]:border-l-4 [&_blockquote]:border-sky-600 [&_blockquote]:pl-4 [&_blockquote]:italic',
        className,
      )}
    />
  )
}
