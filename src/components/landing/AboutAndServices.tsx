import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableRow } from '@/components/ui/table'

export function AboutAndServices() {
  return (
    <>
      <section id="about" className="py-16">
        <div className="w-[92%] max-w-[1240px] mx-auto">
          <div data-gsap="section-header" className="text-center max-w-[780px] mx-auto mb-10">
            <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-sky-600 dark:text-sky-400 mb-2">
              ABOUT ASHDEL LLC
            </span>
            <h2 className="text-3xl font-extrabold text-[#0D1624] dark:text-white mb-3">
              Dual-Hub Asset Strength &amp; Uncompromising Safety
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Formed in Illinois on June 22, 2021 (EIN: 83-1389984), ASHDEL LLC bridges Midwest
              manufacturing corridors and Gulf Coast intermodal terminals with verified FMCSA
              compliance.
            </p>
          </div>

          <div data-gsap-group="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card data-gsap="slide-right">
              <CardHeader>
                <CardTitle>Midwest Headquarters</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                <p className="font-semibold text-[#0D1624] dark:text-white">
                  7229 W 153rd, Orland Park, IL 60462
                </p>
                <p>
                  Central command for corporate administration, safety &amp; compliance, Chicagoland
                  rail ramp drayage, and Midwest distribution center linehaul.
                </p>
              </CardContent>
            </Card>

            <Card data-gsap="slide-right">
              <CardHeader>
                <CardTitle>Gulf Coast Terminal &amp; Yard</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                <p className="font-semibold text-[#0D1624] dark:text-white">
                  2507 Galveston Rd, Houston, TX 77017
                </p>
                <p>
                  Full-service tractor/trailer staging yard serving Port Houston corridors, Texas
                  industrial shippers, and Gulf-to-Midwest dedicated lanes.
                </p>
              </CardContent>
            </Card>

            <Card data-gsap="slide-right">
              <CardHeader>
                <CardTitle>Business Support</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                <ul className="space-y-4">
                  <li>
                    <strong className="font-semibold text-[#0D1624] dark:text-white">
                      Operations Support:
                    </strong>
                    <p>(708) 949-1320</p>
                    <p>operations@ashdelfleet.com</p>
                  </li>
                  <li>
                    <strong className="font-semibold text-[#0D1624] dark:text-white">
                      Sales Support:
                    </strong>
                    <p>(708) 439-8493</p>
                    <p>sales@ashdelfleet.com</p>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div
            data-gsap-group="split"
            className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-6 mt-7 items-stretch"
          >
            <div
              data-gsap="slide-left"
              className="relative rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 bg-[#0D1624] min-h-[280px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/trucks.png"
                alt="ASHDEL LLC modern Class 8 fleet staged at distribution center"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0D1624]/95 via-[#0D1624]/70 to-transparent text-white">
                <strong className="block text-sm">
                  Modern Class 8 Sleeper Fleet &amp; 53&apos; Dry Vans
                </strong>
                <span className="text-xs text-sky-300">
                  14 active tractors (4 Owned, 8 Leased, 2 Partner) &bull; +10 (30-day) &amp; +15
                  (90-day) surge capacity
                </span>
              </div>
            </div>

            <Card data-gsap="slide-right">
              <CardHeader className="pb-2">
                <CardTitle>Compliance, Insurance &amp; Fleet Profile</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableBody className="text-xs sm:text-sm">
                    {[
                      ['Operating Authority', 'USDOT #3628487 | MC #1242182'],
                      ['SCAC / NAICS Codes', 'AKNN | 484110, 484121, 484122'],
                      ['FMCSA Safety Record', '0% Crash Rating (Verified)'],
                      ['Primary Insurance Carrier', 'Great West Casualty Company'],
                      ['Auto & General Liability', '$1,000,000 Auto / $2,000,000 Aggregate'],
                      ['Motor Truck Cargo', '$100,000 Standard ($200K+ Endorsable)'],
                      ['Trailer Interchange', '$50,000 Active Coverage'],
                      ['Driver Credentials', '23 CDL-A (12 TWIC, 6 H/X, 6 N/T)'],
                    ].map(([label, val]) => (
                      <TableRow key={label} data-gsap="table-row">
                        <TableCell className="text-slate-600 dark:text-slate-400">
                          {label}
                        </TableCell>
                        <TableCell className="text-right font-bold text-[#0D1624] dark:text-white">
                          {val}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="services" className="py-16 bg-slate-100 dark:bg-[#0d1522]">
        <div className="w-[92%] max-w-[1240px] mx-auto">
          <div data-gsap="section-header" className="text-center max-w-[780px] mx-auto mb-10">
            <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-amber-600 dark:text-amber-400 mb-2">
              CORE FREIGHT SOLUTIONS
            </span>
            <h2 className="text-3xl font-extrabold text-[#0D1624] dark:text-white mb-3">
              Engineered for Predictable, On-Time Supply Chains
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              Four asset-backed transportation pillars designed for enterprise retail, packaging,
              intermodal rail, and municipal supply chains.
            </p>
          </div>

          <div
            data-gsap-group="stagger"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {[
              {
                tag: 'MODE 01',
                title: "53' Dry Van Full Truckload",
                desc: '48-state enclosed FTL for Retail, CPG, Big-Box Distribution Centers, Paper Rolls, Corrugated Packaging, and Forestry Products.',
                tagColor: 'text-sky-600',
              },
              {
                tag: 'MODE 02',
                title: 'Drop-and-Hook Trailer Pools',
                desc: "Pre-staged 53' dry van pools, power-only trailer repositioning, and rapid dock turns backed by $50,000 Trailer Interchange coverage.",
                tagColor: 'text-indigo-700',
              },
              {
                tag: 'MODE 03',
                title: 'Intermodal & Rail Drayage',
                desc: "53' domestic container drayage across Chicago and Houston rail ramps with active UIIA interchange credentials and 12 TWIC drivers.",
                tagColor: 'text-emerald-600',
              },
              {
                tag: 'MODE 04',
                title: 'Dedicated & Partner 3PL',
                desc: 'Dedicated contract fleets (2,500+ mi/wk floor), JIT milk runs, and liftgate delivery—plus partner 3PL dispatch (in-house Q3/Q4 2027).',
                tagColor: 'text-amber-600',
              },
            ].map((service) => (
              <Card key={service.tag} data-gsap="stagger-item">
                <CardHeader className="pb-2">
                  <span
                    className={`text-[11px] font-extrabold tracking-widest ${service.tagColor}`}
                  >
                    {service.tag}
                  </span>
                  <CardTitle className="mt-1">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600 dark:text-slate-300">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div
            data-gsap="reveal"
            className="mt-7 rounded-xl bg-white border border-slate-200 dark:bg-[#0f1a2b] dark:border-white/10 p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs"
          >
            <div className="max-w-3xl">
              <strong className="text-[#0D1624] dark:text-white block mb-1">
                Transparent Scope &amp; Brokerage Roadmap:
              </strong>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                ASHDEL LLC specializes strictly in enclosed dry van, intermodal container drayage,
                and liftgate freight (no refrigerated/cold-chain transport). Supplemental brokerage
                &amp; 3PL overflow is executed via vetted partners today ahead of our full in-house
                brokerage launch.
              </p>
            </div>
            <span className="rounded-full bg-amber-500/15 text-amber-700 font-extrabold text-xs px-3.5 py-1.5 whitespace-nowrap">
              In-House Brokerage: Q3 / Q4 2027
            </span>
          </div>
        </div>
      </section>
    </>
  )
}
