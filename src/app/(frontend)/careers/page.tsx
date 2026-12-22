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
        <section className="py-16 bg-slate-50 dark:bg-[#0d1522] min-h-[75vh]">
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
              <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-emerald-600 dark:text-emerald-400 mb-2">
                DRIVE WITH US
              </span>
              <h1 className="text-3xl font-extrabold text-[#0D1624] dark:text-white mb-3">
                CDL-A Career Opportunities — Orland Park, IL &amp; Houston, TX
              </h1>
              <p className="text-slate-600 dark:text-slate-300">
                Join a 0% FMCSA crash-rated fleet with dedicated lane stability, modern Class 8
                sleepers, and transparent driver pay.
              </p>
            </div>

            <CareersOpportunities />
          </div>
        </section>
      </main>
      <TermsAndFooter />
    </>
  )
}
