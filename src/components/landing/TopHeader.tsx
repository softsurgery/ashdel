'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button'
import { ModeToggle } from '@/components/ui/mode-toggle'
import { scrollToTop } from '@/lib/scroll'
import { cn } from '@/lib/utils'

export function TopHeader() {
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  const pathname = usePathname()

  const isHome = pathname === '/'
  const isTransparent = isHome && !scrolled && !menuOpen

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    closeMenu()
    if (pathname === '/') {
      e.preventDefault()
      scrollToTop()
    }
  }

  const navLinkClass = cn(
    'text-sm font-semibold transition-colors whitespace-nowrap',
    isTransparent
      ? 'text-white/95 hover:text-sky-300'
      : 'text-slate-800 hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400',
  )

  return (
    <div className={cn(isHome ? 'fixed top-0 left-0 right-0 z-40' : 'contents')}>
      <div
        data-gsap="header-bar"
        aria-hidden={isTransparent}
        className={cn(
          'text-slate-200 text-xs border-b bg-navy transition-all duration-300 overflow-hidden',
          isTransparent
            ? 'max-h-0 py-0 opacity-0 border-transparent pointer-events-none'
            : 'max-h-24 py-2 opacity-100 border-white/10',
        )}
      >
        <div className="w-[92%] max-w-[1240px] mx-auto flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="border-slate-700 bg-slate-800 text-slate-50">USDOT #3628487</Badge>
            <Badge className="bg-sky-600 text-white">MC #1242182</Badge>
            <Badge className="bg-emerald-600 text-white">SCAC: AKNN</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-slate-100">
            <a href="tel:7089491026" className="hover:text-sky-300 transition-colors">
              <strong>Operations Support:</strong> (708) 949-1320
            </a>
            <span className="mx-1.5 text-slate-500">|</span>
            <a
              href="tel:7084398493"
              className="text-amber-300 hover:text-amber-200 transition-colors"
            >
              <strong>Sales Support:</strong> (708) 439-8493
            </a>
          </div>
        </div>
      </div>

      <header
        data-gsap="header-bar"
        className={cn(
          'z-40 border-b transition-all duration-300',
          isHome ? '' : 'sticky top-0',
          isTransparent
            ? 'bg-transparent border-transparent shadow-none'
            : 'bg-white/95 backdrop-blur-md shadow-sm border-slate-200 dark:bg-navy/95 dark:border-white/10',
        )}
      >
        <div className="w-[92%] max-w-[1240px] mx-auto flex items-center justify-between py-2.5 relative">
          <Link href="/" className="flex items-center no-underline" onClick={handleLogoClick}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.png?v=2"
              alt="ASHDEL LLC"
              className={cn(
                'h-16 sm:h-12 w-auto object-contain',
                isTransparent ? 'hidden' : 'dark:hidden',
              )}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-dark.png"
              alt="ASHDEL LLC"
              className={cn(
                'h-16 sm:h-12 w-auto object-contain',
                isTransparent ? 'block' : 'hidden dark:block',
              )}
            />
          </Link>

          <div className="flex items-center gap-2 lg:hidden">
            <ModeToggle
              className={
                isTransparent
                  ? 'bg-transparent border-white/30 text-white hover:bg-white/15 hover:text-white'
                  : undefined
              }
            />
            <button
              type="button"
              className={cn(
                'inline-flex items-center justify-center rounded-md border p-2 cursor-pointer transition-colors',
                isTransparent
                  ? 'border-white/30 text-white'
                  : 'border-slate-300 text-navy dark:border-white/15 dark:text-white',
              )}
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
                ? 'flex flex-col items-start gap-4 absolute top-full left-0 right-0 bg-white p-5 shadow-xl border-t border-slate-200 dark:bg-navy dark:border-white/10'
                : 'hidden',
            )}
          >
            <a href="/#" className={navLinkClass} onClick={closeMenu}>
              Home
            </a>
            <a href="/#about" className={navLinkClass} onClick={closeMenu}>
              Our Company
            </a>
            <a href="/#clients" className={navLinkClass} onClick={closeMenu}>
              Our Clients
            </a>
            <a href="/#services" className={navLinkClass} onClick={closeMenu}>
              Services &amp; Fleet
            </a>
            <a href="/#testimonials" className={navLinkClass} onClick={closeMenu}>
              Testimonials
            </a>
            <a href="/careers" className={navLinkClass} onClick={closeMenu}>
              Drive With Us
            </a>
            <a href="/invest" className={navLinkClass} onClick={closeMenu}>
              Investor Relations
            </a>
            <a
              href="/request-lane-quote"
              className={buttonVariants({ variant: 'default', size: 'sm' })}
              onClick={closeMenu}
            >
              Get a Quote
            </a>
            <div className="hidden lg:block">
              <ModeToggle
                className={
                  isTransparent
                    ? 'bg-transparent border-white/30 text-white hover:bg-white/15 hover:text-white'
                    : undefined
                }
              />
            </div>
          </nav>
        </div>
      </header>
    </div>
  )
}
