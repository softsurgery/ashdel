import React from 'react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function HeroAndModes() {
  return (
    <>
      <section id="home" className="relative bg-[#0D1624] text-white pt-16 pb-24 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-gsap="hero-bg"
          src="/images/trucks-branded.jpg"
          alt="ASHDEL LLC Class 8 sleeper tractors and 53-foot dry van trailers"
          className="absolute inset-y-0 right-0 w-full lg:w-[68%] h-full object-cover object-[center_55%] opacity-40 lg:opacity-95 pointer-events-none"
        />
        <div
          className="absolute inset-0 pointer-events-none lg:hidden"
          style={{
            background: 'linear-gradient(180deg, rgba(13,22,36,0.92) 0%, rgba(13,22,36,0.82) 100%)',
          }}
        />
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, #0D1624 0%, #0D1624 34%, rgba(13,22,36,0.72) 48%, rgba(13,22,36,0.10) 68%, rgba(13,22,36,0.18) 100%)',
          }}
        />

        <div className="relative z-10 w-[92%] max-w-[1240px] mx-auto">
          <div className="max-w-[540px]">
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
              Anchored by hubs in <strong className="text-white">Orland Park, IL</strong> and{' '}
              <strong className="text-white">Houston, TX</strong>, ASHDEL LLC delivers high-velocity{' '}
              <strong className="text-white">53&apos; Dry Van Full Truckload</strong>,{' '}
              <strong className="text-white">Drop-and-Hook Trailer Pools</strong>,{' '}
              <strong className="text-white">Domestic Intermodal Rail Drayage</strong>, and{' '}
              <strong className="text-white">Dedicated Contract Carriage</strong> backed by 14 Class
              8 sleepers and 23 vetted CDL-A drivers.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <a
                data-gsap="hero-cta"
                href="/rate-estimator"
                className={buttonVariants({ variant: 'default', size: 'lg' })}
              >
                Request a Lane Quote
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
        </div>
      </section>

      <div className="relative z-20 -mt-11 mb-4">
        <div
          data-gsap-group="mode-cards"
          className="w-[92%] max-w-[1240px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {[
            {
              title: "53' Dry Van FTL",
              desc: '48-state enclosed truckload for retail, CPG & packaging lanes.',
              iconSrc: '/images/modes/dry-van.png',
              iconAlt: "53' Dry Van FTL icon",
            },
            {
              title: 'Drop-and-Hook Pools',
              desc: 'Pre-staged trailer pools & power-only rapid dock turns.',
              iconSrc: '/images/modes/drop-hook.png',
              iconAlt: 'Drop-and-Hook Pools icon',
            },
            {
              title: 'Intermodal Rail Drayage',
              desc: 'UIIA Chicago & Houston ramp drayage with 12 TWIC drivers.',
              iconSrc: '/images/modes/intermodal.png',
              iconAlt: 'Intermodal Rail Drayage icon',
            },
            {
              title: 'Dedicated Contract Carriage',
              desc: '2,500+ mi/wk dedicated fleets & partner 3PL surge.',
              iconSrc: '/images/modes/dedicated.png',
              iconAlt: 'Dedicated Contract Carriage icon',
            },
          ].map(({ title, desc, iconSrc, iconAlt }) => (
            <a
              key={title}
              data-gsap="mode-card"
              href="#services"
              className="h-full min-h-[160px] rounded-xl bg-white text-[#0D1624] border border-slate-200 dark:bg-[#132033]/50 dark:text-white dark:border-white/10 p-4.5 shadow-xl transition-transform hover:-translate-y-1 flex flex-col gap-2.5"
            >
              <span className="inline-flex h-[72px] w-[72px] items-center justify-center rounded-xl overflow-hidden border border-slate-200/80 dark:border-white/15 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={iconSrc}
                  alt={iconAlt}
                  className="h-full w-full object-contain dark:invert dark:hue-rotate-180"
                />
              </span>
              <h4 className="text-sm font-extrabold uppercase tracking-wide text-[#0D1624] dark:text-white">
                {title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">{desc}</p>
            </a>
          ))}
        </div>
      </div>
    </>
  )
}
