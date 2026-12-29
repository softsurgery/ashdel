import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { TopHeader } from '@/components/landing/TopHeader'
import { TermsAndFooter } from '@/components/landing/TermsAndFooter'
import { InvestorOpportunities } from '@/components/invest/InvestorOpportunities'

export const metadata: Metadata = {
  title: 'Fleet Partnerships & Investors | ASHDEL LLC',
  description:
    'Partner your trucks and fleet assets with ASHDEL LLC for dedicated contract lanes, intermodal rail drayage, drop-and-hook pools, and turnkey fleet management.',
}

/**
 * Isolated Fleet Partnerships & Investor Opportunities page.
 */
export default function InvestPage() {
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

            <InvestorOpportunities />
          </div>
        </section>
      </main>
      <TermsAndFooter />
    </>
  )
}
