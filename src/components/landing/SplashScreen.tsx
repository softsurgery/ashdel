'use client'

import React, { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [hidden, setHidden] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {
        setHidden(true)
        onComplete()
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          onComplete: () => {
            setHidden(true)
          },
        })

        tl.from('[data-splash="emblem"]', {
          scale: 0.65,
          opacity: 0,
          duration: 0.45,
          ease: 'back.out(1.7)',
        })
          .from(
            '[data-splash="title"]',
            {
              y: 18,
              opacity: 0,
              duration: 0.4,
              ease: 'power3.out',
            },
            '-=0.2',
          )
          .from(
            '[data-splash="pills"]',
            {
              y: 10,
              opacity: 0,
              duration: 0.35,
              ease: 'power2.out',
            },
            '-=0.2',
          )
          .fromTo(
            '[data-splash="progress"]',
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 0.55,
              ease: 'power2.inOut',
            },
            '-=0.25',
          )
          .to('[data-splash="content"]', {
            y: -16,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
          })
          .add(() => {
            onComplete()
          }, '-=0.1')
          .to(overlayRef.current, {
            yPercent: -100,
            duration: 0.6,
            ease: 'power4.inOut',
          })
      })
    },
    { scope: overlayRef },
  )

  if (hidden) return null

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1624] text-white overflow-hidden select-none"
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(2,132,199,0.28) 0%, rgba(13,22,36,0) 65%)',
        }}
      />

      <div
        data-splash="content"
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-md w-full"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-splash="emblem"
          src="/images/logo.png"
          alt="ASHDEL LLC"
          className="h-12 w-auto object-contain mb-3 drop-shadow-[0_0_24px_rgba(56,189,248,0.25)]"
        />

        <div data-splash="title" className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          ASHDEL <span className="text-sky-300">LLC</span>
        </div>

        <div
          data-splash="pills"
          className="flex flex-wrap items-center justify-center gap-2 mt-4 text-[11px] font-bold text-slate-300"
        >
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10">
            USDOT #3628487
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10">
            MC #1242182
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10">
            SCAC: AKNN
          </span>
        </div>

        <div className="w-48 h-1 rounded-full bg-white/10 overflow-hidden mt-6">
          <div
            data-splash="progress"
            className="h-full w-full origin-left bg-gradient-to-r from-sky-500 via-sky-300 to-amber-400"
          />
        </div>
      </div>
    </div>
  )
}
