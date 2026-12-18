'use client'

import React, { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export interface ClientItem {
  id: string
  name: string
  logoUrl?: string | null
  darkLogoUrl?: string | null
}

export type TestimonialCategory = 'retail' | 'rail' | 'gov'

export interface TestimonialItem {
  id: string
  category: TestimonialCategory
  tag: string
  quote: string
  role: string
  org: string
}

export function ClientsAndTestimonials({
  clients,
  testimonials,
}: {
  clients: ClientItem[]
  testimonials: TestimonialItem[]
}) {
  const [filter, setFilter] = useState<'all' | TestimonialCategory>('all')
  const testimonialsGridRef = useRef<HTMLDivElement>(null)
  const prevTestimonialsFilterRef = useRef(filter)
  const carouselRef = useRef<HTMLDivElement>(null)
  const carouselTrackRef = useRef<HTMLDivElement>(null)
  const carouselTweenRef = useRef<gsap.core.Tween | null>(null)

  useGSAP(
    () => {
      if (!carouselTrackRef.current || !clients.length) return
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        carouselTweenRef.current = gsap.to(carouselTrackRef.current, {
          xPercent: -50,
          duration: 24,
          ease: 'none',
          repeat: -1,
        })
      })
      return () => {
        carouselTweenRef.current?.kill()
        carouselTweenRef.current = null
      }
    },
    { scope: carouselRef, dependencies: [clients] },
  )

  useGSAP(
    () => {
      if (prevTestimonialsFilterRef.current === filter) {
        return
      }
      prevTestimonialsFilterRef.current = filter

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-gsap="stagger-item"]',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.07,
            ease: 'power2.out',
            overwrite: 'auto',
            clearProps: 'transform,opacity',
          },
        )
      })
    },
    { scope: testimonialsGridRef, dependencies: [filter] },
  )

  const visibleTestimonials =
    filter === 'all' ? testimonials : testimonials.filter((item) => item.category === filter)

  return (
    <>
      <section id="clients" className="py-16 overflow-x-clip">
        <div className="w-[92%] max-w-[1240px] mx-auto">
          <div data-gsap="section-header" className="text-center max-w-[780px] mx-auto mb-10">
            <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-sky-600 dark:text-sky-400 mb-2">
              OUR CLIENTS &amp; NETWORK PARTNERS
            </span>
            <h2 className="text-3xl font-extrabold text-[#0D1624] dark:text-white mb-3">
              Trusted by National Leaders, Class I Railroads &amp; Public Agencies
            </h2>
            <p className="text-slate-600 dark:text-slate-300">
              ASHDEL LLC supports enterprise retail, parcel, intermodal rail networks, and municipal
              procurement offices across Texas and Illinois.
            </p>
          </div>
        </div>

        {clients.length > 0 && (
          <div
            ref={carouselRef}
            data-gsap="reveal"
            className="w-screen relative left-1/2 -translate-x-1/2 py-6 bg-slate-100 border-y border-slate-200 dark:bg-[#0d1522] dark:border-white/10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
            aria-label="Featured Client Ecosystem"
            onMouseEnter={() => carouselTweenRef.current?.pause()}
            onMouseLeave={() => carouselTweenRef.current?.resume()}
          >
            <div ref={carouselTrackRef} className="flex w-max items-center">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex shrink-0 items-center gap-6 pr-6"
                >
                  {clients.map((client) => (
                    <span
                      key={`${dupIndex}-${client.id}`}
                      className="font-extrabold text-base tracking-wide text-slate-700 px-9 py-5 bg-white rounded-xl border border-slate-200 dark:bg-[#0f1a2b] dark:text-slate-200 dark:border-white/10 inline-flex items-center justify-center whitespace-nowrap shrink-0"
                    >
                      {client.logoUrl || client.darkLogoUrl ? (
                        <>
                          {client.logoUrl && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={client.logoUrl}
                              alt={dupIndex === 0 ? client.name : ''}
                              className={cn(
                                'h-20 sm:h-24 w-auto object-contain',
                                client.darkLogoUrl && 'dark:hidden',
                              )}
                            />
                          )}
                          {client.darkLogoUrl && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={client.darkLogoUrl}
                              alt={dupIndex === 0 ? client.name : ''}
                              className={cn(
                                'h-20 sm:h-24 w-auto object-contain',
                                client.logoUrl ? 'hidden dark:block' : 'block',
                              )}
                            />
                          )}
                        </>
                      ) : (
                        client.name
                      )}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section id="testimonials" className="py-16 bg-[#0D1624] text-white">
        <div className="w-[92%] max-w-[1240px] mx-auto">
          <div data-gsap="section-header" className="text-center max-w-[780px] mx-auto mb-10">
            <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-amber-400 mb-2">
              CLIENT TESTIMONIALS
            </span>
            <h2 className="text-3xl font-extrabold text-white mb-3">
              What Shippers, Rail Managers &amp; Public Agencies Say
            </h2>
            <p className="text-slate-300">
              Verified performance across Midwest–Gulf Coast retail, intermodal ramp drayage,
              dedicated fleets, and public-sector logistics.
            </p>

            <div className="flex flex-wrap justify-center gap-2.5 mt-5">
              {[
                { key: 'all', label: `All Reviews (${testimonials.length})` },
                { key: 'retail', label: 'Enterprise Retail' },
                { key: 'rail', label: 'Rail & Intermodal' },
                { key: 'gov', label: 'TX & IL Government' },
              ].map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setFilter(btn.key as 'all' | TestimonialCategory)}
                  className={cn(
                    'px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer',
                    filter === btn.key
                      ? 'bg-sky-600 border-sky-600 text-white'
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/20',
                  )}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={testimonialsGridRef}
            data-gsap-group="stagger"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {visibleTestimonials.map((item) => (
              <article
                key={item.id}
                data-gsap="stagger-item"
                className="rounded-xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-amber-400 font-bold text-sm mb-3">
                    <span>&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                    <span className="text-sky-300 text-xs bg-sky-500/20 px-2.5 py-0.5 rounded-full">
                      {item.tag}
                    </span>
                  </div>
                  <p className="italic text-slate-200 text-sm leading-relaxed mb-5">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>
                <div>
                  <strong className="block text-sm text-white">{item.role}</strong>
                  <span className="text-xs text-slate-400">{item.org}</span>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>
    </>
  )
}
