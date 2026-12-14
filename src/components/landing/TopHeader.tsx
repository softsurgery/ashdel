'use client'

import React, { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { ModeToggle } from '@/components/mode-toggle'
import { cn } from '@/lib/utils'

export function TopHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  const navLinkClass =
    'text-sm font-semibold text-slate-800 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400 transition-colors whitespace-nowrap'

  return (
    <>
      <div
        data-gsap="header-bar"
        className="bg-[#0D1624] text-slate-200 text-xs py-2 border-b border-white/10"
      >
        <div className="w-[92%] max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-slate-700 bg-slate-800 text-slate-50">
              USDOT #3628487
            </Badge>
            <Badge className="bg-sky-600 text-white">MC #1242182</Badge>
            <Badge className="bg-emerald-600 text-white">SCAC: AKNN</Badge>
            <Badge className="bg-[#1B4965] text-sky-200">ASHDELFLEET.COM</Badge>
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

      <header
        data-gsap="header-bar"
        className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200 dark:bg-[#0D1624]/95 dark:border-white/10"
      >
        <div className="w-[92%] max-w-[1240px] mx-auto flex items-center justify-between py-2.5 relative">
          <a
            href="/#home"
            className="flex items-center no-underline"
            onClick={closeMenu}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.png?v=2"
              alt="ASHDEL LLC"
              className="h-10 sm:h-11 w-auto object-contain dark:hidden"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-dark.png"
              alt="ASHDEL LLC"
              className="hidden dark:block h-10 sm:h-11 w-auto object-contain"
            />
          </a>

          <div className="flex items-center gap-2 lg:hidden">
            <ModeToggle />
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-md border border-slate-300 p-2 text-[#0D1624] dark:border-white/15 dark:text-white cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <nav
            className={cn(
              'lg:flex lg:items-center lg:gap-5',
              menuOpen
                ? 'flex flex-col items-start gap-4 absolute top-full left-0 right-0 bg-white p-5 shadow-xl border-t border-slate-200 dark:bg-[#0D1624] dark:border-white/10'
                : 'hidden',
            )}
          >
            <a href="/#about" className={navLinkClass} onClick={closeMenu}>
              About Company
            </a>
            <a href="/#services" className={navLinkClass} onClick={closeMenu}>
              Services &amp; Fleet
            </a>
            <a href="/#clients" className={navLinkClass} onClick={closeMenu}>
              Our Clients
            </a>
            <a href="/#testimonials" className={navLinkClass} onClick={closeMenu}>
              Testimonials
            </a>
            <a href="/#quote-track" className={navLinkClass} onClick={closeMenu}>
              Quote &amp; Track
            </a>
            <a href="/#careers" className={navLinkClass} onClick={closeMenu}>
              Drive With Us
            </a>
            <a href="/terms-of-use" className={navLinkClass} onClick={closeMenu}>
              Terms &amp; Conditions
            </a>
            <a
              href="/#quote-track"
              className={buttonVariants({ variant: 'default', size: 'sm' })}
              onClick={closeMenu}
            >
              Request Rate Quote
            </a>
            <div className="hidden lg:block">
              <ModeToggle />
            </div>
          </nav>
        </div>
      </header>
    </>
  )
}
