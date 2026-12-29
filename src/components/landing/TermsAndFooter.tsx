import React from 'react'
import Link from 'next/link'
import packageJson from '../../../package.json'

export function TermsAndFooter() {
  return (
    <footer className="mt-auto bg-navy text-slate-300 py-12 text-sm border-t-4 border-primary">
      <div className="container mx-auto px-4 sm:px-6 flex flex-col sm:flex-row gap-8">
        <div className="flex flex-col items-center w-full sm:flex-1 sm:basis-0 min-w-0">
          <div className="space-y-2 text-left">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-dark.png"
              alt="ASHDEL LLC"
              className="h-10 w-auto object-contain mb-3"
            />
            <h4 className="text-white font-bold text-base">Moving Forward Together®</h4>
            <p className="flex flex-col gap-1">
              {/* <span>Transportation and logistics solutions</span> */}
              <span>Orland Park, IL. and Houston, TX.</span>
              <span>Global Standards, Local Execution.</span>
            </p>

            <p>
              <a
                href="mailto:operations@ashdelfleet.com"
                className="hover:text-sky-300 transition-colors"
              >
                support@ashdelfleet.com
              </a>
            </p>

            <p className="text-xs text-slate-500 pt-2">
              &copy; {new Date().getFullYear()} ASHDEL LLC. All Rights Reserved. &bull; v
              {packageJson.version}
            </p>
          </div>
        </div>

        <div className="flex flex-col items-center w-full sm:flex-1 sm:basis-0 min-w-0">
          <div className="space-y-3 text-left">
            <h4 className="text-white font-bold text-base">Services</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/request-lane-quote" className="hover:text-sky-300 transition-colors">
                  Get a Quote
                </Link>
              </li>
              <li>
                <Link href="/drive-with-us" className="hover:text-sky-300 transition-colors">
                  Drive with Us
                </Link>
              </li>
              <li>
                <Link href="/invest" className="hover:text-sky-300 transition-colors">
                  Investor Relations
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center w-full sm:flex-1 sm:basis-0 min-w-0">
          <div className="space-y-3 text-left">
            <h4 className="text-white font-bold text-base">Legal</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/privacy-notice" className="hover:text-yellow-300 transition-colors">
                  Privacy Notice
                </Link>
              </li>
              <li>
                <Link href="/terms-of-use" className="hover:text-yellow-300 transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/code-of-conduct" className="hover:text-yellow-300 transition-colors">
                  Code of Conduct
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
