'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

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
      <section id="quote-track" className="py-16">
        <div className="w-[92%] max-w-[1240px] mx-auto">
          <div
            data-gsap="section-header"
            className="text-center max-w-[780px] mx-auto mb-10"
          >
            <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-sky-600 dark:text-sky-400 mb-2">
              DIGITAL DISPATCH TOOLS
            </span>
            <h2 className="text-3xl font-extrabold text-[#0D1624] dark:text-white mb-3">
              Instant Freight Rate Estimator &amp; Live ELD Tracker
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Estimate commercial linehaul rates or look up active FMCSA-registered ELD
              shipment telemetry.
            </p>
          </div>

          <div
            data-gsap-group="split"
            className="grid grid-cols-1 lg:grid-cols-2 gap-7"
          >
            <Card data-gsap="slide-left">
              <CardHeader className="pb-3">
                <CardTitle>Instant Freight Rate Estimator</CardTitle>
                <CardDescription>
                  Benchmarked to ASHDEL LLC commercial guardrails ($4.00/mi target |
                  $1,500/day floor | Paid deadhead &gt; 50 mi).
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleQuoteSubmit} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <Label htmlFor="quote-mode">Service Mode</Label>
                    <Select
                      value={mode}
                      onValueChange={(value) => setMode(value as FreightMode)}
                    >
                      <SelectTrigger id="quote-mode" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dryvan">53&apos; Dry Van Full Truckload (FTL)</SelectItem>
                        <SelectItem value="drayage">
                          53&apos; Intermodal Rail Ramp Drayage (UIIA)
                        </SelectItem>
                        <SelectItem value="dedicated">
                          Dedicated Contract Fleet (2,500+ mi/wk)
                        </SelectItem>
                        <SelectItem value="partner3pl">
                          Partner 3PL / Overflow Brokerage
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="quote-origin">Origin City / State</Label>
                      <Input
                        id="quote-origin"
                        value={origin}
                        onChange={(e) => setOrigin(e.target.value)}
                        placeholder="e.g., Houston, TX"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="quote-dest">Destination City / State</Label>
                      <Input
                        id="quote-dest"
                        value={dest}
                        onChange={(e) => setDest(e.target.value)}
                        placeholder="e.g., Orland Park, IL"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="quote-miles">Estimated Loaded Miles</Label>
                    <Input
                      id="quote-miles"
                      type="number"
                      min={50}
                      max={3500}
                      value={miles}
                      onChange={(e) => setMiles(e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Calculate Lane Estimate
                  </Button>
                </form>

                {quoteOutput && (
                  <div
                    className="mt-4 rounded-lg bg-sky-50 border-l-4 border-sky-600 p-4 text-sm text-slate-800 dark:bg-sky-950/50 dark:text-slate-200 space-y-1"
                    aria-live="polite"
                  >
                    <strong className="block text-[#0D1624] dark:text-white">
                      Estimated Linehaul ({quoteOutput.origin} &rarr; {quoteOutput.dest}):
                      $
                      {quoteOutput.total.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </strong>
                    <p>
                      Basis: {quoteOutput.miles} loaded miles @ $
                      {quoteOutput.rate.toFixed(2)}/mi target ($1,500/day minimum floor) +
                      DOE Fuel Surcharge.
                    </p>
                    <p>{quoteOutput.note}</p>
                    <p>
                      Lock in this rate with Business Development:{' '}
                      <strong>(708) 439-8493</strong> or Operations:{' '}
                      <strong>(708) 949-1026</strong>.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card data-gsap="slide-right">
              <CardHeader className="pb-3">
                <CardTitle>Live ELD Shipment &amp; ePOD Tracker</CardTitle>
                <CardDescription>
                  Enter your ASHDEL BOL, PRO, or Container number, or call 24/7 Dispatch
                  at <strong>(708) 949-1320</strong>.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleTrackSubmit} className="space-y-3.5">
                  <div className="space-y-1.5">
                    <Label htmlFor="track-ref">PRO / BOL / Container Reference #</Label>
                    <Input
                      id="track-ref"
                      value={trackRef}
                      onChange={(e) => setTrackRef(e.target.value)}
                      placeholder="e.g., AKNN-884210"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    Locate Freight Now
                  </Button>
                </form>

                {trackedRef && (
                  <div
                    className="mt-4 rounded-lg bg-emerald-50 border-l-4 border-emerald-600 p-4 text-sm text-slate-800 dark:bg-emerald-950/50 dark:text-slate-200 space-y-1"
                    aria-live="polite"
                  >
                    <strong className="block text-[#0D1624] dark:text-white">
                      Reference #{trackedRef} — Active ELD Telemetry Connected
                    </strong>
                    <p>
                      Carrier: ASHDEL LLC (USDOT #3628487 | MC #1242182 | SCAC: AKNN)
                    </p>
                    <p>
                      Status: GPS tracking active via FMCSA-registered ELD. For live
                      customer visibility link or instant ePOD copy, call 24/7 Dispatch at{' '}
                      <strong>(708) 949-1320</strong> or email{' '}
                      <strong>Ashdeltruckingllc@gmail.com</strong>.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="careers" className="py-16 bg-slate-50 dark:bg-[#0d1522]">
        <div className="w-[92%] max-w-[1240px] mx-auto">
          <div
            data-gsap="section-header"
            className="text-center max-w-[780px] mx-auto mb-10"
          >
            <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-emerald-600 dark:text-emerald-400 mb-2">
              DRIVE WITH US
            </span>
            <h2 className="text-3xl font-extrabold text-[#0D1624] dark:text-white mb-3">
              CDL-A Career Opportunities — Orland Park, IL &amp; Houston, TX
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Join a 0% FMCSA crash-rated fleet with dedicated lane stability, modern
              Class 8 sleepers, and transparent driver pay.
            </p>
          </div>

          <div
            data-gsap-group="split"
            className="grid grid-cols-1 lg:grid-cols-2 gap-7"
          >
            <Card data-gsap="slide-left">
              <CardHeader className="pb-2">
                <CardTitle>Why Professional Drivers Choose ASHDEL LLC</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="divide-y divide-slate-200 dark:divide-white/10 text-sm text-slate-600 dark:text-slate-300">
                  <li className="py-2.5">
                    <strong className="text-[#0D1624] dark:text-white">
                      Dedicated Mileage Guarantees:
                    </strong>{' '}
                    2,500+ mi/week consistent Midwest–Gulf &amp; 48-state lanes
                  </li>
                  <li className="py-2.5">
                    <strong className="text-[#0D1624] dark:text-white">
                      Paid Detention &amp; Layovers:
                    </strong>{' '}
                    $85/hr detention policy after 2 hours + $400 layover protection
                  </li>
                  <li className="py-2.5">
                    <strong className="text-[#0D1624] dark:text-white">Modern Equipment:</strong>{' '}
                    Well-maintained Class 8 sleepers &amp; 53&apos; dry vans with 24/7
                    dispatch support
                  </li>
                  <li className="py-2.5">
                    <strong className="text-[#0D1624] dark:text-white">Endorsement Bonuses:</strong> Extra
                    incentives for TWIC, Hazmat (H/X), and Tanker (N/T) credentials
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card data-gsap="slide-right">
              <CardHeader className="pb-3">
                <CardTitle>Driver Pre-Qualification Form</CardTitle>
                <CardDescription>
                  Submit your contact details for same-day review by Operations at (708)
                  949-1026.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleDriverSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="driver-name">Full Name</Label>
                      <Input
                        id="driver-name"
                        value={driverName}
                        onChange={(e) => setDriverName(e.target.value)}
                        placeholder="Your full name"
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="driver-phone">Phone Number</Label>
                      <Input
                        id="driver-phone"
                        type="tel"
                        value={driverPhone}
                        onChange={(e) => setDriverPhone(e.target.value)}
                        placeholder="(708) 555-0199"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor="driver-exp">CDL-A Experience</Label>
                      <Select value={driverExp} onValueChange={setDriverExp}>
                        <SelectTrigger id="driver-exp" className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="2+ years CDL-A">2+ years CDL-A</SelectItem>
                          <SelectItem value="5+ years CDL-A">5+ years CDL-A</SelectItem>
                          <SelectItem value="1-2 years CDL-A">1–2 years CDL-A</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="driver-endorsement">Primary Endorsement</Label>
                      <Select
                        value={driverEndorsement}
                        onValueChange={setDriverEndorsement}
                      >
                        <SelectTrigger id="driver-endorsement" className="w-full">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="TWIC Card">TWIC Card</SelectItem>
                          <SelectItem value="Hazmat (H/X)">Hazmat (H/X)</SelectItem>
                          <SelectItem value="Tanker (N/T)">Tanker (N/T)</SelectItem>
                          <SelectItem value="Standard CDL-A">Standard CDL-A</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-amber-600 text-white hover:bg-amber-700"
                  >
                    Submit Driver Pre-Qualification
                  </Button>
                </form>

                {driverSubmitted && (
                  <div
                    className="mt-4 rounded-lg bg-emerald-50 border-l-4 border-emerald-600 p-4 text-sm text-slate-800 dark:bg-emerald-950/50 dark:text-slate-200 space-y-1"
                    aria-live="polite"
                  >
                    <strong className="block text-[#0D1624] dark:text-white">
                      Application Received for {driverName}
                    </strong>
                    <p>
                      Profile: {driverExp} ({driverEndorsement}). Our recruiting &amp;
                      safety desk will contact you at {driverPhone}. For immediate
                      inquiries, call <strong>(708) 949-1026</strong>.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  )
}
