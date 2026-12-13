'use client'

import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function TopHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const navLinkClass =
    'text-sm font-semibold text-slate-800 hover:text-sky-600 transition-colors whitespace-nowrap'

  return (
    <>
      <div className="bg-[#0D1624] text-slate-200 text-xs py-2 border-b border-white/10">
        <div className="w-[92%] max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="navy">USDOT #3628487</Badge>
            <Badge variant="default">MC #1242182</Badge>
            <Badge variant="emerald">SCAC: AKNN</Badge>
            <Badge variant="steel">ASHDELFLEET.COM</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-slate-100">
            <a href="tel:7089491026" className="hover:text-sky-300 transition-colors">
              <strong>Business Ops:</strong> (708) 949-1026
            </a>
            <span className="mx-1.5 text-slate-500">|</span>
            <a
              href="tel:7084398493"
              className="text-amber-300 hover:text-amber-200 transition-colors"
            >
              <strong>Business Dev:</strong> (708) 439-8493
            </a>
            <span className="mx-1.5 text-slate-500">|</span>
            <a href="tel:7089491320" className="hover:text-sky-300 transition-colors">
              <strong>24/7 Dispatch:</strong> (708) 949-1320
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200">
        <div className="w-[92%] max-w-[1240px] mx-auto flex items-center justify-between py-2.5 relative">
          <a
            href="#home"
            className="flex items-center gap-3 no-underline"
            onClick={closeMenu}
          >
            <svg
              className="w-10 h-10 shrink-0"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M24 3L6 10V23C6 34.5 13.7 43.2 24 46C34.3 43.2 42 34.5 42 23V10L24 3Z"
                fill="#0D1624"
                stroke="#0284C7"
                strokeWidth="2.5"
              />
              <path
                d="M24 8L11 13.2V23C11 31.4 16.5 38.1 24 40.5C31.5 38.1 37 31.4 37 23V13.2L24 8Z"
                fill="#1B4965"
              />
              <path d="M16 28L24 14L32 28H27.8L24 21L20.2 28H16Z" fill="#7DD3FC" />
              <rect x="19" y="29.5" width="10" height="2.5" rx="1" fill="#FBBF24" />
            </svg>
            <div>
              <div className="flex items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo.png"
                  alt="ASHDEL LLC"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <span className="block text-[10px] font-extrabold text-sky-600 tracking-widest mt-0.5">
                MOVING FORWARD TOGETHER
              </span>
            </div>
          </a>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-md border border-slate-300 p-2 text-[#0D1624] cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <nav
            className={cn(
              'lg:flex lg:items-center lg:gap-5',
              menuOpen
                ? 'flex flex-col items-start gap-4 absolute top-full left-0 right-0 bg-white p-5 shadow-xl border-t border-slate-200'
                : 'hidden',
            )}
          >
            <a href="#about" className={navLinkClass} onClick={closeMenu}>
              About Company
            </a>
            <a href="#services" className={navLinkClass} onClick={closeMenu}>
              Services &amp; Fleet
            </a>
            <a href="#clients" className={navLinkClass} onClick={closeMenu}>
              Our Clients
            </a>
            <a href="#testimonials" className={navLinkClass} onClick={closeMenu}>
              Testimonials
            </a>
            <a href="#quote-track" className={navLinkClass} onClick={closeMenu}>
              Quote &amp; Track
            </a>
            <a href="#careers" className={navLinkClass} onClick={closeMenu}>
              Drive With Us
            </a>
            <a href="#terms" className={navLinkClass} onClick={closeMenu}>
              Terms &amp; Conditions
            </a>
            <a
              href="#quote-track"
              className={buttonVariants({ variant: 'default', size: 'sm' })}
              onClick={closeMenu}
            >
              Request Rate Quote
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}
