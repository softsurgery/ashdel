import React from 'react'

export function TermsAndFooter() {
  return (
    <>
      <section id="terms" className="py-16 bg-slate-100 dark:bg-[#0d1522]">
        <div className="w-[92%] max-w-[1240px] mx-auto">
          <div
            data-gsap="section-header"
            className="text-center max-w-[780px] mx-auto mb-10"
          >
            <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-[#0D1624] dark:text-sky-400 mb-2">
              LEGAL &amp; COMMERCIAL GOVERNANCE
            </span>
            <h2 className="text-3xl font-extrabold text-[#0D1624] dark:text-white">
              Terms &amp; Conditions of Carriage and Website Use
            </h2>
          </div>

          <div
            data-gsap="reveal"
            className="rounded-xl bg-white border border-slate-200 dark:bg-[#0f1a2b] dark:border-white/10 p-7 shadow-xs space-y-3.5 text-sm text-slate-600 dark:text-slate-300"
          >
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

      <footer className="bg-[#0D1624] text-slate-300 py-12 text-sm border-t-4 border-sky-600">
        <div
          data-gsap-group="stagger"
          className="w-[92%] max-w-[1240px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div data-gsap="stagger-item" className="space-y-2">
            <h4 className="text-white font-bold text-base">
              ASHDEL LLC &bull; ASHDELFLEET.COM
            </h4>
            <p>
              USDOT #3628487 &bull; MC #1242182 &bull; SCAC: AKNN &bull; EIN: 83-1389984
            </p>
            <p>
              HQ: 7229 W 153rd, Orland Park, IL 60462
              <br />
              Terminal: 2507 Galveston Rd, Houston, TX 77017
            </p>
          </div>

          <div data-gsap="stagger-item" className="space-y-2">
            <h4 className="text-white font-bold text-base">Direct Department Lines</h4>
            <p>
              Business Operations: <strong className="text-white">(708) 949-1026</strong>
              <br />
              Business Development: <strong className="text-white">(708) 439-8493</strong>
              <br />
              24/7 Dispatch Desk: <strong className="text-white">(708) 949-1320</strong>
              <br />
              Email: <strong className="text-white">Ashdeltruckingllc@gmail.com</strong>
            </p>
          </div>

          <div data-gsap="stagger-item" className="space-y-2">
            <h4 className="text-white font-bold text-base">Quick Navigation</h4>
            <p className="leading-relaxed">
              <a href="#about" className="text-sky-300 hover:underline">
                About Company
              </a>{' '}
              &bull;{' '}
              <a href="#services" className="text-sky-300 hover:underline">
                Services
              </a>{' '}
              &bull;{' '}
              <a href="#clients" className="text-sky-300 hover:underline">
                Our Clients
              </a>
              <br />
              <a href="#testimonials" className="text-sky-300 hover:underline">
                Testimonials
              </a>{' '}
              &bull;{' '}
              <a href="#quote-track" className="text-sky-300 hover:underline">
                Quote &amp; Track
              </a>{' '}
              &bull;{' '}
              <a href="#careers" className="text-sky-300 hover:underline">
                Drive With Us
              </a>{' '}
              &bull;{' '}
              <a href="#terms" className="text-sky-300 hover:underline">
                Terms &amp; Conditions
              </a>
            </p>
            <p className="text-xs text-slate-500 pt-2">
              &copy; 2026 ASHDEL LLC. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
