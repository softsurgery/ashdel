import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { TopHeader } from '@/components/landing/TopHeader'
import { TermsAndFooter } from '@/components/landing/TermsAndFooter'

interface ContentPageViewProps {
  eyebrow?: string | null
  title: string
  children: React.ReactNode
}

/**
 * Shared page shell for Payload-backed content pages (e.g., Terms & Conditions).
 */
export function ContentPageView({ eyebrow, title, children }: ContentPageViewProps) {
  return (
    <>
      <TopHeader />
      <main>
        <section
          id="terms"
          className="py-16 bg-slate-100 dark:bg-[#0d1522] min-h-[70vh]"
        >
          <div className="w-[92%] max-w-[1240px] mx-auto">
            <div className="mb-8">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Link>
            </div>

            <div className="text-center max-w-[780px] mx-auto mb-10">
              {eyebrow ? (
                <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-[#0D1624] dark:text-sky-400 mb-2">
                  {eyebrow}
                </span>
              ) : null}
              <h1 className="text-3xl font-extrabold text-[#0D1624] dark:text-white">
                {title}
              </h1>
            </div>

            <div className="max-w-3xl mx-auto">{children}</div>
          </div>
        </section>
      </main>
      <TermsAndFooter />
    </>
  )
}
