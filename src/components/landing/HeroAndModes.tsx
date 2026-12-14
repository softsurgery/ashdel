import React from 'react'
import { AlertTriangle, Container, ShieldCheck, TrainFront, Truck } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function HeroAndModes() {
  return (
    <>
      <section
        id="home"
        className="relative bg-[#0D1624] text-white pt-16 pb-24 overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-gsap="hero-bg"
          src="/images/trucks.png"
          alt="ASHDEL LLC Class 8 sleeper tractors and 53-foot dry van trailers"
          className="absolute inset-y-0 right-0 w-full lg:w-[68%] h-full object-cover object-[center_55%] opacity-40 lg:opacity-95 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none lg:hidden"
          style={{
            background:
              'linear-gradient(180deg, rgba(13,22,36,0.92) 0%, rgba(13,22,36,0.82) 100%)',
          }}
        />
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #0D1624 0%, #0D1624 34%, rgba(13,22,36,0.72) 48%, rgba(13,22,36,0.10) 68%, rgba(13,22,36,0.18) 100%)',
          }}
        />

        <div className="relative z-10 w-[92%] max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-9 items-center">
          <div className="max-w-[540px]">
            <div className="flex flex-wrap gap-2.5 mb-4">
              <Badge
                data-gsap="hero-badge"
                variant="outline"
                className="border-emerald-400/70 bg-emerald-500/20 text-emerald-300 rounded-full"
              >
                0% FMCSA Crash Rating
              </Badge>
              <Badge
                data-gsap="hero-badge"
                variant="outline"
                className="border-amber-400/70 bg-amber-500/20 text-amber-200 rounded-full"
              >
                48 Contiguous States + D.C.
              </Badge>
              <Badge
                data-gsap="hero-badge"
                variant="outline"
                className="border-sky-300/70 bg-sky-500/20 text-sky-200 rounded-full"
              >
                SCAC: AKNN
              </Badge>
            </div>
            <h1
              data-gsap="hero-title"
              className="text-3xl sm:text-4xl lg:text-[2.7rem] font-extrabold leading-[1.14] tracking-tight mb-4"
            >
              Asset-Based Freight Execution.
            </h1>
            <p
              data-gsap="hero-copy"
              className="text-base sm:text-[1.05rem] text-slate-300 mb-6 max-w-[620px] leading-relaxed"
            >
              Anchored by hubs in <strong className="text-white">Orland Park, IL</strong>{' '}
              and <strong className="text-white">Houston, TX</strong>, ASHDEL LLC delivers
              high-velocity <strong className="text-white">53&apos; Dry Van Full Truckload</strong>,{' '}
              <strong className="text-white">Drop-and-Hook Trailer Pools</strong>,{' '}
              <strong className="text-white">Domestic Intermodal Rail Drayage</strong>, and{' '}
              <strong className="text-white">Dedicated Contract Carriage</strong> backed
              by 14 Class 8 sleepers and 23 vetted CDL-A drivers.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <a
                data-gsap="hero-cta"
                href="#quote-track"
                className={buttonVariants({ variant: 'default', size: 'lg' })}
              >
                Get Instant Lane Quote
              </a>
              <a
                data-gsap="hero-cta"
                href="#quote-track"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'border-sky-300/60 bg-[#0D1624]/45 text-white backdrop-blur-sm hover:bg-white/15 hover:text-white',
                )}
              >
                Track Shipment
              </a>
              <a
                data-gsap="hero-cta"
                href="#clients"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'border-sky-300/60 bg-[#0D1624]/45 text-white backdrop-blur-sm hover:bg-white/15 hover:text-white',
                )}
              >
                Explore Our Clients
              </a>
            </div>
          </div>

          <div
            data-gsap="hero-metrics"
            className="w-full lg:max-w-[400px] lg:justify-self-end rounded-2xl bg-[#0D1624]/80 border border-white/15 p-5 backdrop-blur-md shadow-2xl"
          >
            <div className="flex items-center justify-between mb-3.5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-sky-300">
                Verified Carrier Metrics
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div
                data-gsap="hero-metric-card"
                className="rounded-xl bg-white/5 p-3.5 border border-white/10"
              >
                <span
                  data-gsap-count="14"
                  className="block text-2xl font-extrabold text-white leading-tight"
                >
                  14
                </span>
                <span className="block text-xs font-bold text-sky-300 mt-0.5">
                  Class 8 Sleepers
                </span>
                <span className="block text-[11px] text-slate-400 mt-0.5">
                  4 Owned &bull; 8 Leased &bull; 2 Partner
                </span>
              </div>

              <div
                data-gsap="hero-metric-card"
                className="rounded-xl bg-white/5 p-3.5 border border-white/10"
              >
                <span
                  data-gsap-count="23"
                  className="block text-2xl font-extrabold text-white leading-tight"
                >
                  23
                </span>
                <span className="block text-xs font-bold text-sky-300 mt-0.5">
                  Active CDL-A Drivers
                </span>
                <span className="block text-[11px] text-slate-400 mt-0.5">
                  12 TWIC &bull; 6 H/X &bull; 6 N/T
                </span>
              </div>

              <div
                data-gsap="hero-metric-card"
                className="rounded-xl bg-white/5 p-3.5 border border-white/10"
              >
                <span
                  data-gsap-count="25"
                  data-gsap-prefix="+"
                  className="block text-2xl font-extrabold text-white leading-tight"
                >
                  +25
                </span>
                <span className="block text-xs font-bold text-sky-300 mt-0.5">
                  90-Day Surge Units
                </span>
                <span className="block text-[11px] text-slate-400 mt-0.5">
                  +10 in 30d / +15 in 90d
                </span>
              </div>

              <div
                data-gsap="hero-metric-card"
                className="rounded-xl bg-white/5 p-3.5 border border-white/10"
              >
                <span
                  data-gsap-count="2"
                  data-gsap-prefix="$"
                  data-gsap-suffix="M"
                  className="block text-2xl font-extrabold text-white leading-tight"
                >
                  $2M
                </span>
                <span className="block text-xs font-bold text-sky-300 mt-0.5">
                  Great West Insurance
                </span>
                <span className="block text-[11px] text-slate-400 mt-0.5">
                  $1M Auto &bull; $100K+ Cargo
                </span>
              </div>
            </div>

            <div
              data-gsap="hero-notice"
              className="mt-3.5 rounded-lg bg-amber-500/15 px-3.5 py-2.5 text-xs text-amber-100 leading-relaxed flex items-start gap-2.5"
            >
              <AlertTriangle
                className="h-4 w-4 text-amber-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <strong>Service Scope Notice:</strong> Dry Van, Intermodal &amp; Dedicated
                Asset Carrier (No Refrigerated / Cold-Chain). Freight Brokerage &amp; 3PL
                Dispatch supported via vetted partners today; launching in-house{' '}
                <strong>Q3/Q4 2027</strong>.
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-20 -mt-11 mb-4">
        <div
          data-gsap-group="mode-cards"
          className="w-[92%] max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            {
              tag: 'MODE 01',
              title: "53' Dry Van FTL",
              desc: '48-state enclosed truckload for retail, CPG & packaging lanes.',
              iconBg: 'bg-sky-500/20 text-sky-300',
              Icon: Truck,
            },
            {
              tag: 'MODE 02',
              title: 'Drop-and-Hook Pools',
              desc: 'Pre-staged trailer pools & power-only rapid dock turns.',
              iconBg: 'bg-indigo-400/20 text-indigo-200',
              Icon: Container,
            },
            {
              tag: 'MODE 03',
              title: 'Intermodal Rail Drayage',
              desc: 'UIIA Chicago & Houston ramp drayage with 12 TWIC drivers.',
              iconBg: 'bg-emerald-500/20 text-emerald-300',
              Icon: TrainFront,
            },
            {
              tag: 'MODE 04',
              title: 'Dedicated Contract Carriage',
              desc: '2,500+ mi/wk dedicated fleets & partner 3PL surge.',
              iconBg: 'bg-amber-500/20 text-amber-200',
              Icon: ShieldCheck,
            },
          ].map(({ tag, title, desc, iconBg, Icon }) => (
            <a
              key={tag}
              data-gsap="mode-card"
              href="#services"
              className="rounded-xl bg-[#132033] text-white p-4.5 border border-white/10 shadow-xl transition-transform hover:-translate-y-1 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    'inline-flex h-8 w-8 items-center justify-center rounded-lg',
                    iconBg,
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-[11px] font-extrabold tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-slate-300">
                  {tag}
                </span>
              </div>
              <h4 className="text-sm font-extrabold uppercase tracking-wide text-white">
                {title}
              </h4>
              <p className="text-xs text-slate-400 leading-snug">{desc}</p>
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
