'use client'

import React from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export interface ClientItem {
  id: string
  name: string
  logoUrl?: string | null
  darkLogoUrl?: string | null
}

export function ClientsSection({ clients }: { clients: ClientItem[] }) {
  const carouselRef = React.useRef<HTMLDivElement>(null)
  const carouselTrackRef = React.useRef<HTMLDivElement>(null)
  const carouselTweenRef = React.useRef<gsap.core.Tween | null>(null)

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

  return (
    <section id="clients" className="py-16 overflow-x-clip bg-section-odd">
      <div className="w-[92%] max-w-[1240px] mx-auto">
        <div data-gsap="section-header" className="text-center max-w-[780px] mx-auto mb-10">
          <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-sky-600 dark:text-sky-400 mb-2">
            OUR CLIENTS &amp; NETWORK PARTNERS
          </span>
          <h2 className="text-3xl font-extrabold text-navy dark:text-white mb-3">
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
          className="w-screen relative left-1/2 -translate-x-1/2 py-6 bg-slate-100 border-y border-slate-200 dark:bg-section-odd dark:border-white/10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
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
                    className="font-extrabold text-base tracking-wide text-slate-700 px-9 py-5 bg-white rounded-xl border border-slate-200 dark:bg-card dark:text-slate-200 dark:border-white/10 inline-flex items-center justify-center whitespace-nowrap shrink-0"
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
  )
}
