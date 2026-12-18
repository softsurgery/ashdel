import React from 'react'

const METRICS = [
  {
    count: '14',
    display: '14',
    label: 'Class 8 Sleepers',
    sub: '4 Owned \u2022 8 Leased \u2022 2 Partner',
    iconSrc: '/images/metrics/sleepers.png',
    iconAlt: 'Class 8 Sleeper Tractor icon',
  },
  {
    count: '23',
    display: '23',
    label: 'Active CDL-A Drivers',
    sub: '12 TWIC \u2022 6 H/X \u2022 6 N/T',
    iconSrc: '/images/metrics/drivers.png',
    iconAlt: 'Active CDL-A Drivers icon',
  },
  {
    count: '25',
    prefix: '+',
    display: '+25',
    label: '90-Day Surge Units',
    sub: '+10 in 30d / +15 in 90d',
    iconSrc: '/images/metrics/surge.png',
    iconAlt: '90-Day Surge Units icon',
  },
  {
    count: '2',
    prefix: '$',
    suffix: 'M',
    display: '$2M',
    label: 'Insurance',
    sub: '$1M Auto \u2022 $100K+ Cargo',
    iconSrc: '/images/metrics/insurance.png',
    iconAlt: 'Insurance coverage icon',
  },
]

export function CarrierMetrics() {
  return (
    <section id="metrics" className="py-14 bg-slate-50 dark:bg-[#0d1522]">
      <div className="w-[92%] max-w-[1240px] mx-auto">
        <div data-gsap="section-header" className="text-center max-w-[780px] mx-auto mb-10">
          <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-sky-600 dark:text-sky-400 mb-2">
            VERIFIED CARRIER METRICS
          </span>
          <h2 className="text-3xl font-extrabold text-[#0D1624] dark:text-white mb-3">
            Asset-Backed Capacity &amp; Compliance
          </h2>
          <p className="text-slate-600 dark:text-slate-300">
            Verified fleet capacity, credentialed CDL-A drivers, and institutional coverage
            supporting our Midwest and Gulf Coast corridors.
          </p>
        </div>

        <div
          data-gsap-group="stagger"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {METRICS.map(({ count, prefix, suffix, display, label, sub, iconSrc, iconAlt }) => (
            <div
              key={label}
              data-gsap="stagger-item"
              className="h-full min-h-[140px] rounded-xl bg-white text-[#0D1624] border border-slate-200 dark:bg-[#132033]/50 dark:text-white dark:border-white/10 p-5 shadow-sm flex items-center gap-4"
            >
              <span className="inline-flex h-[72px] w-[72px] items-center justify-center rounded-xl overflow-hidden border border-slate-200/80 dark:border-white/15 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={iconSrc}
                  alt={iconAlt}
                  className="h-full w-full object-contain dark:invert dark:hue-rotate-180"
                />
              </span>
              <div className="min-w-0">
                <span
                  data-gsap-count={count}
                  data-gsap-prefix={prefix}
                  data-gsap-suffix={suffix}
                  className="block text-2xl font-extrabold text-[#0D1624] dark:text-white leading-tight"
                >
                  {display}
                </span>
                <span className="block text-xs font-bold text-sky-600 dark:text-sky-300 mt-0.5">
                  {label}
                </span>
                <span className="block text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                  {sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
