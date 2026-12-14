import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { TopHeader } from '@/components/landing/TopHeader'
import { TermsAndFooter } from '@/components/landing/TermsAndFooter'

export const metadata = {
  title: 'Terms of Use | ASHDEL LLC',
  description:
    'Terms & Conditions of Carriage, Cargo Liability, Accessorials, and Website Use for ASHDEL LLC (USDOT #3628487 | MC #1242182 | SCAC: AKNN).',
}

export default function TermsOfUsePage() {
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
              <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-[#0D1624] dark:text-sky-400 mb-2">
                LEGAL &amp; COMMERCIAL GOVERNANCE
              </span>
              <h1 className="text-3xl font-extrabold text-[#0D1624] dark:text-white">
                Terms &amp; Conditions of Carriage and Website Use
              </h1>
            </div>

            <div className="max-w-3xl mx-auto space-y-5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                <strong className="text-[#0D1624] dark:text-white">
                  1. Scope of Authority &amp; Service Exclusions:
                </strong>{' '}
                ASHDEL LLC (USDOT #3628487, MC #1242182, SCAC: AKNN, EIN: 83-1389984)
                operates as an interstate for-hire motor carrier across all 48 contiguous
                U.S. states and D.C. ASHDEL LLC does not transport
                refrigerated/temperature-controlled cargo. Overflow brokerage and 3PL
                dispatch are fulfilled via vetted partner companies until ASHDEL LLC&apos;s
                in-house brokerage division launches in Q3/Q4 2027.
              </p>
              <p>
                <strong className="text-[#0D1624] dark:text-white">
                  2. Cargo Liability &amp; Claims (49 U.S.C. &sect; 14706):
                </strong>{' '}
                Standard Motor Truck Cargo Liability is $100,000 per occurrence (expandable
                to $200,000+ upon prior written endorsement through Great West Casualty
                Company). Shippers must declare high-value freight exceeding $100,000 in
                writing at least 24 hours prior to dispatch. All cargo claims must be filed
                in writing within nine (9) months of delivery pursuant to 49 CFR Part 370.
              </p>
              <p>
                <strong className="text-[#0D1624] dark:text-white">
                  3. Rates, Accessorials &amp; Payment Terms:
                </strong>{' '}
                Unless superseded by a bilateral contract, Detention accrues at $85.00/hour
                after 2 hours free time; Layover is $400.00 per 24-hour period; Truck Order
                Not Used (TONU) is $250.00 flat; deadhead exceeding 50 miles requires
                empty-mile compensation. Invoices are payable Net 30 Days (QuickPay &amp;
                factoring supported).
              </p>
              <p>
                <strong className="text-[#0D1624] dark:text-white">
                  4. Website &amp; Intellectual Property:
                </strong>{' '}
                All trademarks, the ASHDEL LLC shield emblem, &ldquo;MOVING FORWARD
                TOGETHER&rdquo; tagline, lane calculators, and tracking portals at
                ASHDELFLEET.COM are the exclusive property of ASHDEL LLC.
              </p>
            </div>
          </div>
        </section>
      </main>
      <TermsAndFooter />
    </>
  )
}
