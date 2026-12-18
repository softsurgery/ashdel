import React from 'react'

const METRICS = [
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
    count: '25',
    prefix: '+',
    display: '+25',
    label: '90-Day Surge Units',
  },
  {
    count: '2',
    prefix: '$',
    suffix: 'M',
    display: '$2M',
    label: 'Insurance Coverage',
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
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            Backed by owned, leased, and partner Class 8 sleepers, TWIC- and endorsement-cleared
            CDL-A drivers, rapid 30- and 90-day surge capacity, and $2M institutional auto and
            cargo liability coverage across our Midwest and Gulf Coast corridors.
          </p>
        </div>

        <div
          data-gsap-group="stagger"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {METRICS.map(({ count, prefix, suffix, display, label }) => (
            <div
              key={label}
              data-gsap="stagger-item"
              className="h-full rounded-xl bg-white text-[#0D1624] border border-slate-200 dark:bg-[#132033]/70 dark:text-white dark:border-white/10 px-5 py-7 shadow-sm flex flex-col items-center justify-center text-center"
            >
              <span
                data-gsap-count={count}
                data-gsap-prefix={prefix}
                data-gsap-suffix={suffix}
                className="block text-4xl font-extrabold text-[#0D1624] dark:text-white leading-none tracking-tight"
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
