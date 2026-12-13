import React from 'react'

export function TermsAndFooter() {
  return (
    <>
      <section id="terms" className="section bg-slate">
        <div className="container">
          <div className="section-header">
            <span className="kicker kicker-navy">LEGAL &amp; COMMERCIAL GOVERNANCE</span>
            <h2>Terms &amp; Conditions of Carriage and Website Use</h2>
          </div>

          <div className="terms-box">
            <p>
              <strong>1. Scope of Authority &amp; Service Exclusions:</strong> ASHDEL LLC
              (USDOT #3628487, MC #1242182, SCAC: AKNN, EIN: 83-1389984) operates as an
              interstate for-hire motor carrier across all 48 contiguous U.S. states and
              D.C. ASHDEL LLC does not transport refrigerated/temperature-controlled
              cargo. Overflow brokerage and 3PL dispatch are fulfilled via vetted partner
              companies until ASHDEL LLC&apos;s in-house brokerage division launches in
              Q3/Q4 2027.
            </p>
            <p>
              <strong>2. Cargo Liability &amp; Claims (49 U.S.C. &sect; 14706):</strong>{' '}
              Standard Motor Truck Cargo Liability is $100,000 per occurrence (expandable
              to $200,000+ upon prior written endorsement through Great West Casualty
              Company). Shippers must declare high-value freight exceeding $100,000 in
              writing at least 24 hours prior to dispatch. All cargo claims must be filed
              in writing within nine (9) months of delivery pursuant to 49 CFR Part 370.
            </p>
            <p>
              <strong>3. Rates, Accessorials &amp; Payment Terms:</strong> Unless
              superseded by a bilateral contract, Detention accrues at $85.00/hour after
              2 hours free time; Layover is $400.00 per 24-hour period; Truck Order Not
              Used (TONU) is $250.00 flat; deadhead exceeding 50 miles requires empty-mile
              compensation. Invoices are payable Net 30 Days (QuickPay &amp; factoring
              supported).
            </p>
            <p>
              <strong>4. Website &amp; Intellectual Property:</strong> All trademarks, the
              ASHDEL LLC shield emblem, &ldquo;MOVING FORWARD TOGETHER&rdquo; tagline,
              lane calculators, and tracking portals at ASHDELFLEET.COM are the exclusive
              property of ASHDEL LLC.
            </p>
          </div>
        </div>
      </section>

      <footer className="main-footer">
        <div className="container footer-grid">
          <div>
            <h4>ASHDEL LLC &bull; ASHDELFLEET.COM</h4>
            <p>
              USDOT #3628487 &bull; MC #1242182 &bull; SCAC: AKNN &bull; EIN: 83-1389984
            </p>
            <p>
              HQ: 7229 W 153rd, Orland Park, IL 60462
              <br />
              Terminal: 2507 Galveston Rd, Houston, TX 77017
            </p>
          </div>

          <div>
            <h4>Direct Department Lines</h4>
            <p>
              Business Operations: <strong>(708) 949-1026</strong>
              <br />
              Business Development: <strong>(708) 439-8493</strong>
              <br />
              24/7 Dispatch Desk: <strong>(708) 949-1320</strong>
              <br />
              Email: <strong>Ashdeltruckingllc@gmail.com</strong>
            </p>
          </div>

          <div>
            <h4>Quick Navigation</h4>
            <p>
              <a href="#about">About Company</a> &bull; <a href="#services">Services</a>{' '}
              &bull; <a href="#clients">Our Clients</a>
              <br />
              <a href="#testimonials">Testimonials</a> &bull;{' '}
              <a href="#quote-track">Quote &amp; Track</a> &bull;{' '}
              <a href="#careers">Drive With Us</a> &bull;{' '}
              <a href="#terms">Terms &amp; Conditions</a>
            </p>
            <p className="copyright">&copy; 2026 ASHDEL LLC. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
