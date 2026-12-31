import React from 'react'

const METRICS: Array<{
  count: string
  prefix?: string
  suffix?: string
  display: string
  label: string
}> = [
  {
    count: '14',
    display: '14',
    label: 'Class 8 Sleepers',
  },
  {
    count: '23',
    display: '23',
    label: 'Active CDL-A Drivers',
  },
  {
    count: '10',
    prefix: '+',
    display: '+10',
    label: '90-Day Surge Units',
  },
]

export function CarrierMetrics() {
  return (
    <section id="metrics" className="py-14 bg-section-even">
      <div className="w-[92%] max-w-[1240px] mx-auto">
        <div data-gsap="section-header" className="text-center max-w-[780px] mx-auto mb-10">
          <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-sky-600 dark:text-sky-400 mb-2">
            VERIFIED CARRIER METRICS
          </span>
          <h2 className="text-3xl font-extrabold text-navy dark:text-white mb-3">
            Asset-Backed Capacity &amp; Compliance
          </h2>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Supported by a robust fleet of owned, leased, and strategic partner Class 8 sleeper
            trucks, operated by TWIC- and endorsement-qualified CDL-A drivers. Scalable capacity
            enables rapid 30- and 90-day deployment across the Midwest, Gulf Coast, and throughout
            the Continental United States.
          </p>
        </div>

        <div
          data-gsap-group="stagger"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {METRICS.map(({ count, prefix, suffix, display, label }) => (
            <div
              key={label}
              data-gsap="stagger-item"
              className="h-full rounded-xl bg-white text-navy border border-slate-200 dark:bg-secondary/70 dark:text-white dark:border-white/10 px-5 py-7 shadow-sm flex flex-col items-center justify-center text-center"
            >
              <span
                data-gsap-count={count}
                data-gsap-prefix={prefix}
                data-gsap-suffix={suffix}
                className="block text-4xl font-extrabold text-navy dark:text-white leading-none tracking-tight"
              >
                {display}
              </span>
              <span className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mt-2">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
