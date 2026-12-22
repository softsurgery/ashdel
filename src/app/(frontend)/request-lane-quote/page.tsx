import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { TopHeader } from '@/components/landing/TopHeader'
import { TermsAndFooter } from '@/components/landing/TermsAndFooter'
import { RequestLaneQuote } from '@/components/request-lane-quote/RequestLaneQuote'

export const metadata: Metadata = {
  title: 'Request Rate Quote | ASHDEL LLC',
  description:
    'Submit commercial freight quote requests across 53ft Dry Van FTL, Intermodal Rail Ramp Drayage (UIIA), Dedicated Contract Fleet, and Partner 3PL capacity.',
}

/**
 * Isolated Request Rate Quote page.
 */
export default function RequestLaneQuotePage() {
  return (
    <>
      <TopHeader />
      <main>
        <section className="py-16 bg-slate-100 dark:bg-[#0d1522] min-h-[75vh]">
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
              <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-sky-600 dark:text-sky-400 mb-2">
                DIGITAL DISPATCH TOOLS
              </span>
              <h1 className="text-3xl font-extrabold text-[#0D1624] dark:text-white mb-3">
                Request Rate Quote
              </h1>
              <p className="text-slate-600 dark:text-slate-300">
                Provide your contact details, lane parameters, and equipment specifications to
                submit a freight quote request. Our admin team will review and follow up with your
                custom rate.
              </p>
            </div>

            <RequestLaneQuote />
          </div>
        </section>
      </main>
      <TermsAndFooter />
    </>
  )
}
