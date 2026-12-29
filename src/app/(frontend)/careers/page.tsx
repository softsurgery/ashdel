import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { TopHeader } from '@/components/landing/TopHeader'
import { TermsAndFooter } from '@/components/landing/TermsAndFooter'
import { CareersOpportunities } from '@/components/careers/CareersOpportunities'

export const metadata: Metadata = {
  title: 'CDL-A Career Opportunities | ASHDEL LLC',
  description:
    'Join a 0% FMCSA crash-rated fleet with dedicated lane stability, modern Class 8 sleepers, and transparent driver pay in Orland Park, IL & Houston, TX.',
}

/**
 * Isolated CDL-A Career Opportunities page.
 */
export default function CareersPage() {
  return (
    <>
      <TopHeader />
      <main>
        <section className="py-16 bg-slate-50 dark:bg-section-odd min-h-[75vh]">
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

            <CareersOpportunities />
          </div>
        </section>
      </main>
      <TermsAndFooter />
    </>
  )
}
