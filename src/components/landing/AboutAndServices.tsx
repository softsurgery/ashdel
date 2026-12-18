import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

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
                title: "53' Dry Van Full Truckload",
                desc: '48-state enclosed FTL for Retail, CPG, Big-Box Distribution Centers, Paper Rolls, Corrugated Packaging, and Forestry Products.',
              },
              {
                title: 'Drop-and-Hook Trailer Pools',
                desc: "Pre-staged 53' dry van pools, power-only trailer repositioning, and rapid dock turns backed by $50,000 Trailer Interchange coverage.",
              },
              {
                title: 'Intermodal & Rail Drayage',
                desc: "53' domestic container drayage across Chicago and Houston rail ramps with active UIIA interchange credentials and 12 TWIC drivers.",
              },
              {
                title: 'Dedicated & Partner 3PL',
                desc: 'Dedicated contract fleets (2,500+ mi/wk floor), JIT milk runs, and liftgate delivery—plus partner 3PL dispatch (in-house Q3/Q4 2027).',
              },
            ].map((service) => (
              <Card key={service.title} data-gsap="stagger-item">
                <CardHeader className="pb-2">
                  <CardTitle>{service.title}</CardTitle>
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
