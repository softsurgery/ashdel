import React from 'react'

export function HeroAndModes() {
  return (
    <>
      <section id="home" className="hero-section">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/trucks.png"
          alt="ASHDEL LLC Class 8 sleeper tractors and 53-foot dry van trailers"
          className="hero-bg-image"
        />
        <div className="hero-bg-overlay" />

        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-badge-row">
              <span className="badge-emerald">0% FMCSA Crash Rating</span>
              <span className="badge-amber">48 Contiguous States + D.C.</span>
              <span className="badge-sky">SCAC: AKNN</span>
            </div>
            <h1>
              Asset-Based Freight Execution.{' '}
              <span className="text-sky">Moving Forward Together.</span>
            </h1>
            <p className="hero-sub">
              Anchored by hubs in <strong>Orland Park, IL</strong> and{' '}
              <strong>Houston, TX</strong>, ASHDEL LLC delivers high-velocity{' '}
              <strong>53&apos; Dry Van Full Truckload</strong>,{' '}
              <strong>Drop-and-Hook Trailer Pools</strong>,{' '}
              <strong>Domestic Intermodal Rail Drayage</strong>, and{' '}
              <strong>Dedicated Contract Carriage</strong> backed by 14 Class 8 sleepers
              and 23 vetted CDL-A drivers.
            </p>
            <div className="hero-cta-group">
              <a href="#quote-track" className="btn btn-sky">
                Get Instant Lane Quote
              </a>
              <a href="#quote-track" className="btn btn-outline-light">
                Track Shipment
              </a>
              <a href="#clients" className="btn btn-outline-light">
                Explore Our Clients
              </a>
            </div>
          </div>

          <div className="hero-kpi-panel">
            <h3>
              <span>Verified Carrier Metrics</span>
              <span className="kpi-live-dot">ELD ACTIVE</span>
            </h3>
            <div className="kpi-grid">
              <div className="kpi-box">
                <span className="kpi-num">14</span>
                <span className="kpi-lbl">Class 8 Sleepers</span>
                <span className="kpi-sub">4 Owned &bull; 8 Leased &bull; 2 Partner</span>
              </div>
              <div className="kpi-box border-emerald">
                <span className="kpi-num">23</span>
                <span className="kpi-lbl">Active CDL-A Drivers</span>
                <span className="kpi-sub">12 TWIC &bull; 6 H/X &bull; 6 N/T</span>
              </div>
              <div className="kpi-box border-amber">
                <span className="kpi-num">+25</span>
                <span className="kpi-lbl">90-Day Surge Units</span>
                <span className="kpi-sub">+10 in 30d / +15 in 90d</span>
              </div>
              <div className="kpi-box border-indigo">
                <span className="kpi-num">$2M</span>
                <span className="kpi-lbl">Great West Insurance</span>
                <span className="kpi-sub">$1M Auto &bull; $100K+ Cargo</span>
              </div>
            </div>
            <div className="scope-banner">
              <strong>Service Scope Notice:</strong> Dry Van, Intermodal &amp; Dedicated
              Asset Carrier (No Refrigerated / Cold-Chain). Freight Brokerage &amp; 3PL
              Dispatch supported via vetted partners today; launching in-house{' '}
              <strong>Q3/Q4 2027</strong>.
            </div>
          </div>
        </div>
      </section>

      <div className="mode-strip-wrap">
        <div className="container mode-strip-grid">
          <a href="#services" className="mode-strip-card">
            <div className="mode-strip-top">
              <span className="mode-icon-box" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="1" y="3" width="15" height="13" rx="1" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
              </span>
              <span className="mode-tag-pill">MODE 01</span>
            </div>
            <h4>53&apos; Dry Van FTL</h4>
            <p>48-state enclosed truckload for retail, CPG &amp; packaging lanes.</p>
          </a>

          <a href="#services" className="mode-strip-card mode-indigo">
            <div className="mode-strip-top">
              <span className="mode-icon-box" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 17h16M4 17V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10M8 21h8" />
                </svg>
              </span>
              <span className="mode-tag-pill">MODE 02</span>
            </div>
            <h4>Drop-and-Hook Pools</h4>
            <p>Pre-staged trailer pools &amp; power-only rapid dock turns.</p>
          </a>

          <a href="#services" className="mode-strip-card mode-emerald">
            <div className="mode-strip-top">
              <span className="mode-icon-box" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="4" y="3" width="16" height="14" rx="2" />
                  <path d="M4 11h16M8 17l-2 4M16 17l2 4" />
                </svg>
              </span>
              <span className="mode-tag-pill">MODE 03</span>
            </div>
            <h4>Intermodal Rail Drayage</h4>
            <p>UIIA Chicago &amp; Houston ramp drayage with 12 TWIC drivers.</p>
          </a>

          <a href="#services" className="mode-strip-card mode-amber">
            <div className="mode-strip-top">
              <span className="mode-icon-box" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </span>
              <span className="mode-tag-pill">MODE 04</span>
            </div>
            <h4>Dedicated Contract Carriage</h4>
            <p>2,500+ mi/wk dedicated fleets &amp; partner 3PL surge.</p>
          </a>
        </div>
      </div>
    </>
  )
}
