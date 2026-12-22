import React from 'react'
import Link from 'next/link'

export function TermsAndFooter() {
  return (
    <footer className="bg-[#0D1624] text-slate-300 py-12 text-sm border-t-4 border-sky-600">
      <div
        data-gsap-group="stagger"
        className="w-[92%] max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        <div data-gsap="stagger-item" className="space-y-2">
          <h4 className="text-white font-bold text-base">ASHDEL LLC &bull; ASHDELFLEET.COM</h4>
          <p>USDOT #3628487 &bull; MC #1242182 &bull; SCAC: AKNN &bull; EIN: 83-1389984</p>
          <p>
            HQ: 7229 W 153rd, Orland Park, IL 60462
            <br />
            Terminal: 2507 Galveston Rd, Houston, TX 77017
          </p>
        </div>

        <div data-gsap="stagger-item" className="space-y-2">
          <h4 className="text-white font-bold text-base">Direct Department Lines</h4>
          <p>
            Operations: <strong className="text-white">(708) 949-1320</strong>
            <br />
            Sales: <strong className="text-white">(708) 439-8493</strong>
            <br />
          </p>
        </div>

        <div data-gsap="stagger-item" className="space-y-3">
          <h4 className="text-white font-bold text-base">Investor Relations</h4>
          <ul className="space-y-2">
            <li>
              <a
                href="mailto:invest@ashdelfleet.com?subject=Investor%20Relations"
                className="text-sky-300 hover:underline"
              >
                Investor Relations
              </a>
            </li>
            <li>
              Contact us at{' '}
              <a
                href="mailto:invest@ashdelfleet.com"
                className="text-sky-300 hover:underline font-medium"
              >
                invest@ashdelfleet.com
              </a>
            </li>
          </ul>
          <p className="text-xs text-slate-500 pt-2">
            &copy; {new Date().getFullYear()} ASHDEL LLC. All Rights Reserved.
          </p>
        </div>

        <div data-gsap="stagger-item" className="space-y-3">
          <h4 className="text-white font-bold text-base">Legal</h4>
          <ul className="space-y-2.5">
            <li>
              <Link
                href="/privacy-notice"
                className="text-slate-200 hover:text-white transition-colors"
              >
                Privacy Notice
              </Link>
            </li>
            <li>
              <Link
                href="/terms-of-use"
                className="text-slate-200 hover:text-white transition-colors"
              >
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link
                href="/code-of-conduct"
                className="text-slate-200 hover:text-white transition-colors"
              >
                Code of Conduct
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
