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
            <Link href="/#about" className="text-sky-300 hover:underline">
              About Company
            </Link>{' '}
            &bull;{' '}
            <Link href="/#services" className="text-sky-300 hover:underline">
              Services
            </Link>{' '}
            &bull;{' '}
            <Link href="/#clients" className="text-sky-300 hover:underline">
              Our Clients
            </Link>
            <br />
            <Link href="/#testimonials" className="text-sky-300 hover:underline">
              Testimonials
            </Link>{' '}
            &bull;{' '}
            <Link href="/#quote-track" className="text-sky-300 hover:underline">
              Quote &amp; Track
            </Link>{' '}
            &bull;{' '}
            <Link href="/#careers" className="text-sky-300 hover:underline">
              Drive With Us
            </Link>{' '}
            &bull;{' '}
            <Link href="/terms-of-use" className="text-sky-300 hover:underline">
              Terms &amp; Conditions
            </Link>
          </p>
          <p className="text-xs text-slate-500 pt-2">
            &copy; 2026 ASHDEL LLC. All Rights Reserved.
          </p>
        </div>

        <div data-gsap="stagger-item" className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            LEGAL
          </h4>
          <ul className="space-y-2.5">
            <li>
              <Link
                href="/terms-of-use"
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
                Terms of Use
              </Link>
            </li>
            <li>
              <Link
                href="/terms-of-use"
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
