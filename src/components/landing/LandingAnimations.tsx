'use client'

import React, { useCallback, useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { SplashScreen } from '@/components/landing/SplashScreen'

export function LandingAnimations({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [splashDone, setSplashDone] = useState(false)

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true)
  }, [])

  // Hero & Header entrance coordinated with splash curtain reveal
  useGSAP(
    () => {
      if (!splashDone) return

      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out', duration: 0.65 },
        })

        tl.from('[data-gsap="header-bar"]', {
          y: -14,
          opacity: 0,
          duration: 0.45,
          stagger: 0.08,
          clearProps: 'transform,opacity',
        })
          .from(
            '[data-gsap="hero-badge"]',
            {
              y: 16,
              scale: 0.92,
              opacity: 0,
              stagger: 0.07,
              duration: 0.45,
              ease: 'back.out(1.4)',
              clearProps: 'transform,opacity',
            },
            '-=0.25',
          )
          .from(
            '[data-gsap="hero-title"]',
            {
              y: 28,
              opacity: 0,
              duration: 0.7,
              clearProps: 'transform,opacity',
            },
            '-=0.3',
          )
          .from(
            '[data-gsap="hero-copy"]',
            {
              y: 20,
              opacity: 0,
              clearProps: 'transform,opacity',
            },
            '-=0.45',
          )
          .from(
            '[data-gsap="hero-cta"]',
            {
              y: 16,
              opacity: 0,
              stagger: 0.08,
              duration: 0.5,
              clearProps: 'transform,opacity',
            },
            '-=0.45',
          )
          .from(
            '[data-gsap="hero-metrics"]',
            {
              x: 32,
              opacity: 0,
              duration: 0.7,
              clearProps: 'transform,opacity',
            },
            0.15,
          )
          .from(
            '[data-gsap="hero-metric-card"]',
            {
              y: 18,
              scale: 0.94,
              opacity: 0,
              stagger: 0.08,
              duration: 0.45,
              clearProps: 'transform,opacity',
            },
            '-=0.45',
          )
          .from(
            '[data-gsap="hero-notice"]',
            {
              y: 14,
              opacity: 0,
              duration: 0.45,
              clearProps: 'transform,opacity',
            },
            '-=0.25',
          )

        // Animate hero metric counters
        gsap.utils.toArray<HTMLElement>('[data-gsap-count]').forEach((el) => {
          const target = Number(el.dataset.gsapCount || '0')
          const prefix = el.dataset.gsapPrefix || ''
          const suffix = el.dataset.gsapSuffix || ''
          const proxy = { val: 0 }

          gsap.to(proxy, {
            val: target,
            duration: 1.1,
            delay: 0.35,
            ease: 'power2.out',
            onUpdate: () => {
              el.textContent = `${prefix}${Math.round(proxy.val)}${suffix}`
            },
          })
        })
      })
    },
    { scope: containerRef, dependencies: [splashDone] },
  )

  // Scroll-triggered animations for all sections
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Subtle parallax on hero background image
        const heroBg = containerRef.current?.querySelector('[data-gsap="hero-bg"]')
        if (heroBg) {
          gsap.to(heroBg, {
            yPercent: 14,
            ease: 'none',
            scrollTrigger: {
              trigger: '#home',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          })
        }

        // Floating 4 mode cards
        gsap.from('[data-gsap="mode-card"]', {
          y: 32,
          scale: 0.96,
          opacity: 0,
          duration: 0.6,
          stagger: { amount: 0.3, from: 'start' },
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '[data-gsap-group="mode-cards"]',
            start: 'top 90%',
            once: true,
          },
        })

        // Section headers across all sections
        gsap.utils.toArray<HTMLElement>('[data-gsap="section-header"]').forEach((header) => {
          gsap.from(header.children, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: header,
              start: 'top 88%',
              once: true,
            },
          })
        })

        // Staggered card & column groups across all sections
        gsap.utils.toArray<HTMLElement>('[data-gsap-group="stagger"]').forEach((group) => {
          const items = group.querySelectorAll('[data-gsap="stagger-item"]')
          if (!items.length) return

          gsap.from(items, {
            y: 30,
            scale: 0.97,
            opacity: 0,
            duration: 0.65,
            stagger: { amount: 0.32, from: 'start' },
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          })
        })

        // Opposing horizontal reveals for 2-column feature pairs
        gsap.utils.toArray<HTMLElement>('[data-gsap-group="split"]').forEach((group) => {
          const left = group.querySelector('[data-gsap="slide-left"]')
          const right = group.querySelector('[data-gsap="slide-right"]')

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: group,
              start: 'top 85%',
              once: true,
            },
          })

          if (left) {
            tl.from(left, {
              x: -32,
              opacity: 0,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            })
          }
          if (right) {
            tl.from(
              right,
              {
                x: 32,
                opacity: 0,
                duration: 0.65,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              },
              left ? '-=0.5' : 0,
            )
          }

          const tableRows = group.querySelectorAll('[data-gsap="table-row"]')
          if (tableRows.length) {
            tl.from(
              tableRows,
              {
                x: 12,
                opacity: 0,
                duration: 0.35,
                stagger: 0.04,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              },
              '-=0.4',
            )
          }
        })

        // Pop-in stagger for client ecosystem chips
        gsap.utils.toArray<HTMLElement>('[data-gsap-group="pop"]').forEach((group) => {
          const items = group.querySelectorAll('[data-gsap="pop-item"]')
          if (!items.length) return

          gsap.from(items, {
            scale: 0.88,
            y: 12,
            opacity: 0,
            duration: 0.4,
            stagger: 0.05,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 88%',
              once: true,
            },
          })
        })

        // Single reveal blocks (banners, terms card)
        gsap.utils.toArray<HTMLElement>('[data-gsap="reveal"]').forEach((el) => {
          gsap.from(el, {
            y: 26,
            opacity: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          })
        })
      })
    },
    { scope: containerRef },
  )

  return (
    <div ref={containerRef}>
      <SplashScreen onComplete={handleSplashComplete} />
      {children}
    </div>
  )
}
