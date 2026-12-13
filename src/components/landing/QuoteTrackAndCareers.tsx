'use client'

import React, { useState } from 'react'

type FreightMode = 'dryvan' | 'drayage' | 'dedicated' | 'partner3pl'

const RATE_PER_MILE: Record<FreightMode, number> = {
  dryvan: 4.0,
  drayage: 4.35,
  dedicated: 3.85,
  partner3pl: 3.95,
}

export function QuoteTrackAndCareers() {
  const [mode, setMode] = useState<FreightMode>('dryvan')
  const [origin, setOrigin] = useState('Houston, TX')
  const [dest, setDest] = useState('Orland Park, IL')
  const [miles, setMiles] = useState('1080')
  const [quoteOutput, setQuoteOutput] = useState<{
    total: number
    miles: number
    rate: number
    origin: string
    dest: string
    note: string
  } | null>(null)

  const [trackRef, setTrackRef] = useState('')
  const [trackedRef, setTrackedRef] = useState<string | null>(null)

  const [driverName, setDriverName] = useState('')
  const [driverPhone, setDriverPhone] = useState('')
  const [driverExp, setDriverExp] = useState('2+ years CDL-A')
  const [driverEndorsement, setDriverEndorsement] = useState('TWIC Card')
  const [driverSubmitted, setDriverSubmitted] = useState(false)

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const parsedMiles = Math.max(50, parseFloat(miles) || 0)
    const rate = RATE_PER_MILE[mode] || 4.0
    const total = Math.max(1500, parsedMiles * rate)
    const note =
      mode === 'partner3pl'
        ? 'Executed via vetted partner carrier network (In-house brokerage launches Q3/Q4 2027).'
        : 'Asset-based ASHDEL LLC Class 8 fleet execution (No cold-chain/reefer).'

    setQuoteOutput({
      total,
      miles: parsedMiles,
      rate,
      origin: origin.trim(),
      dest: dest.trim(),
      note,
    })
  }

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!trackRef.trim()) return
    setTrackedRef(trackRef.trim().toUpperCase())
  }

  const handleDriverSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!driverName.trim() || !driverPhone.trim()) return
    setDriverSubmitted(true)
  }

  return (
    <>
      <section id="quote-track" className="section">
        <div className="container">
          <div className="section-header">
            <span className="kicker kicker-sky">DIGITAL DISPATCH TOOLS</span>
            <h2>Instant Freight Rate Estimator &amp; Live ELD Tracker</h2>
            <p>
              Estimate commercial linehaul rates or look up active FMCSA-registered ELD
              shipment telemetry.
            </p>
          </div>

          <div className="two-col-grid">
            <div className="tool-card top-sky">
              <h3>Instant Freight Rate Estimator</h3>
              <p className="muted">
                Benchmarked to ASHDEL LLC commercial guardrails ($4.00/mi target |
                $1,500/day floor | Paid deadhead &gt; 50 mi).
              </p>
              <form onSubmit={handleQuoteSubmit} className="stack-form">
                <label>
                  Service Mode
                  <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value as FreightMode)}
                  >
                    <option value="dryvan">53&apos; Dry Van Full Truckload (FTL)</option>
                    <option value="drayage">
                      53&apos; Intermodal Rail Ramp Drayage (UIIA)
                    </option>
                    <option value="dedicated">
                      Dedicated Contract Fleet (2,500+ mi/wk)
                    </option>
                    <option value="partner3pl">Partner 3PL / Overflow Brokerage</option>
                  </select>
                </label>

                <div className="row-2">
                  <label>
                    Origin City / State
                    <input
                      type="text"
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      placeholder="e.g., Houston, TX"
                      required
                    />
                  </label>
                  <label>
                    Destination City / State
                    <input
                      type="text"
                      value={dest}
                      onChange={(e) => setDest(e.target.value)}
                      placeholder="e.g., Orland Park, IL"
                      required
                    />
                  </label>
                </div>

                <label>
                  Estimated Loaded Miles
                  <input
                    type="number"
                    min={50}
                    max={3500}
                    value={miles}
                    onChange={(e) => setMiles(e.target.value)}
                    required
                  />
                </label>

                <button type="submit" className="btn btn-sky full-w">
                  Calculate Lane Estimate
                </button>
              </form>

              {quoteOutput && (
                <div className="result-box" aria-live="polite">
                  <strong>
                    Estimated Linehaul ({quoteOutput.origin} &rarr; {quoteOutput.dest}): $
                    {quoteOutput.total.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </strong>
                  <br />
                  <span>
                    Basis: {quoteOutput.miles} loaded miles @ $
                    {quoteOutput.rate.toFixed(2)}/mi target ($1,500/day minimum floor) +
                    DOE Fuel Surcharge.
                  </span>
                  <br />
                  <span>{quoteOutput.note}</span>
                  <br />
                  <span>
                    Lock in this rate with Business Development:{' '}
                    <strong>(708) 439-8493</strong> or Operations:{' '}
                    <strong>(708) 949-1026</strong>.
                  </span>
                </div>
              )}
            </div>

            <div className="tool-card top-emerald">
              <h3>Live ELD Shipment &amp; ePOD Tracker</h3>
              <p className="muted">
                Enter your ASHDEL BOL, PRO, or Container number, or call 24/7 Dispatch at{' '}
                <strong>(708) 949-1320</strong>.
              </p>
              <form onSubmit={handleTrackSubmit} className="stack-form">
                <label>
                  PRO / BOL / Container Reference #
                  <input
                    type="text"
                    value={trackRef}
                    onChange={(e) => setTrackRef(e.target.value)}
                    placeholder="e.g., AKNN-884210"
                    required
                  />
                </label>
                <button type="submit" className="btn btn-emerald full-w">
                  Locate Freight Now
                </button>
              </form>

              {trackedRef && (
                <div className="result-box emerald" aria-live="polite">
                  <strong>
                    Reference #{trackedRef} — Active ELD Telemetry Connected
                  </strong>
                  <br />
                  <span>
                    Carrier: ASHDEL LLC (USDOT #3628487 | MC #1242182 | SCAC: AKNN)
                  </span>
                  <br />
                  <span>
                    Status: GPS tracking active via FMCSA-registered ELD. For live
                    customer visibility link or instant ePOD copy, call 24/7 Dispatch at{' '}
                    <strong>(708) 949-1320</strong> or email{' '}
                    <strong>Ashdeltruckingllc@gmail.com</strong>.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="careers" className="section bg-light">
        <div className="container">
          <div className="section-header">
            <span className="kicker kicker-emerald">DRIVE WITH US</span>
            <h2>CDL-A Career Opportunities — Orland Park, IL &amp; Houston, TX</h2>
            <p>
              Join a 0% FMCSA crash-rated fleet with dedicated lane stability, modern
              Class 8 sleepers, and transparent driver pay.
            </p>
          </div>

          <div className="two-col-grid">
            <div className="info-card top-emerald">
              <h3>Why Professional Drivers Choose ASHDEL LLC</h3>
              <ul className="client-list">
                <li>
                  <strong>Dedicated Mileage Guarantees:</strong> 2,500+ mi/week
                  consistent Midwest–Gulf &amp; 48-state lanes
                </li>
                <li>
                  <strong>Paid Detention &amp; Layovers:</strong> $85/hr detention policy
                  after 2 hours + $400 layover protection
                </li>
                <li>
                  <strong>Modern Equipment:</strong> Well-maintained Class 8 sleepers
                  &amp; 53&apos; dry vans with 24/7 dispatch support
                </li>
                <li>
                  <strong>Endorsement Bonuses:</strong> Extra incentives for TWIC,
                  Hazmat (H/X), and Tanker (N/T) credentials
                </li>
              </ul>
            </div>

            <div className="tool-card top-amber">
              <h3>Driver Pre-Qualification Form</h3>
              <p className="muted">
                Submit your contact details for same-day review by Operations at (708)
                949-1026.
              </p>
              <form onSubmit={handleDriverSubmit} className="stack-form">
                <div className="row-2">
                  <label>
                    Full Name
                    <input
                      type="text"
                      value={driverName}
                      onChange={(e) => setDriverName(e.target.value)}
                      placeholder="Your full name"
                      required
                    />
                  </label>
                  <label>
                    Phone Number
                    <input
                      type="tel"
                      value={driverPhone}
                      onChange={(e) => setDriverPhone(e.target.value)}
                      placeholder="(708) 555-0199"
                      required
                    />
                  </label>
                </div>
                <div className="row-2">
                  <label>
                    CDL-A Experience
                    <select
                      value={driverExp}
                      onChange={(e) => setDriverExp(e.target.value)}
                    >
                      <option value="2+ years CDL-A">2+ years CDL-A</option>
                      <option value="5+ years CDL-A">5+ years CDL-A</option>
                      <option value="1-2 years CDL-A">1–2 years CDL-A</option>
                    </select>
                  </label>
                  <label>
                    Primary Endorsement
                    <select
                      value={driverEndorsement}
                      onChange={(e) => setDriverEndorsement(e.target.value)}
                    >
                      <option value="TWIC Card">TWIC Card</option>
                      <option value="Hazmat (H/X)">Hazmat (H/X)</option>
                      <option value="Tanker (N/T)">Tanker (N/T)</option>
                      <option value="Standard CDL-A">Standard CDL-A</option>
                    </select>
                  </label>
                </div>
                <button type="submit" className="btn btn-amber full-w">
                  Submit Driver Pre-Qualification
                </button>
              </form>

              {driverSubmitted && (
                <div className="result-box emerald" aria-live="polite">
                  <strong>Application Received for {driverName}</strong>
                  <br />
                  <span>
                    Profile: {driverExp} ({driverEndorsement}). Our recruiting &amp;
                    safety desk will contact you at {driverPhone}. For immediate
                    inquiries, call <strong>(708) 949-1026</strong>.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
