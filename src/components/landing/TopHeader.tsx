'use client'

import React, { useState } from 'react'

export function TopHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="top-ribbon">
        <div className="container ribbon-flex">
          <div className="authority-pills">
            <span className="pill pill-navy">USDOT #3628487</span>
            <span className="pill pill-sky">MC #1242182</span>
            <span className="pill pill-emerald">SCAC: AKNN</span>
            <span className="pill pill-slate">ASHDELFLEET.COM</span>
          </div>
          <div className="dept-phones">
            <a href="tel:7089491026">
              <strong>Business Ops:</strong> (708) 949-1026
            </a>
            <span className="sep">|</span>
            <a href="tel:7084398493" className="amber-link">
              <strong>Business Dev:</strong> (708) 439-8493
            </a>
            <span className="sep">|</span>
            <a href="tel:7089491320">
              <strong>24/7 Dispatch:</strong> (708) 949-1320
            </a>
          </div>
        </div>
      </div>

      <header className="main-header">
        <div className="container nav-flex">
          <a href="#home" className="brand-lockup" onClick={closeMenu}>
            <svg
              className="brand-shield"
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
              <path
                d="M16 28L24 14L32 28H27.8L24 21L20.2 28H16Z"
                fill="#7DD3FC"
              />
              <rect x="19" y="29.5" width="10" height="2.5" rx="1" fill="#FBBF24" />
            </svg>
            <div>
              <div className="brand-logo-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo.png"
                  alt="ASHDEL LLC"
                  className="brand-wordmark"
                />
              </div>
              <span className="brand-motto">MOVING FORWARD TOGETHER</span>
            </div>
          </a>

          <button
            type="button"
            className="mobile-toggle"
            aria-label="Toggle Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '\u2715' : '\u2630'}
          </button>

          <nav className={`nav-links${menuOpen ? ' open' : ''}`}>
            <a href="#about" onClick={closeMenu}>
              About Company
            </a>
            <a href="#services" onClick={closeMenu}>
              Services &amp; Fleet
            </a>
            <a href="#clients" onClick={closeMenu}>
              Our Clients
            </a>
            <a href="#testimonials" onClick={closeMenu}>
              Testimonials
            </a>
            <a href="#quote-track" onClick={closeMenu}>
              Quote &amp; Track
            </a>
            <a href="#careers" onClick={closeMenu}>
              Drive With Us
            </a>
            <a href="#terms" onClick={closeMenu}>
              Terms &amp; Conditions
            </a>
            <a href="#quote-track" className="btn btn-sky btn-sm" onClick={closeMenu}>
              Request Rate Quote
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}
