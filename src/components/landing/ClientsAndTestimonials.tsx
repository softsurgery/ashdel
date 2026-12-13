'use client'

import React, { useState } from 'react'

type TestimonialCategory = 'retail' | 'rail' | 'gov'

interface Testimonial {
  id: string
  category: TestimonialCategory
  tag: string
  quote: string
  role: string
  org: string
}

const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    category: 'retail',
    tag: "53' Dry Van & Drop-and-Hook",
    quote:
      'ASHDEL LLC has been one of our most dependable asset carriers moving high-velocity retail freight between Chicagoland and Houston. Their 0% crash record, real-time ELD tracking links, and 2-hour ePOD turnaround keep our distribution centers running without a single missed JIT window.',
    role: 'Director of Regional Linehaul',
    org: 'National Retail & E-Commerce Fulfillment Partner (Midwest–Gulf Corridor)',
  },
  {
    id: 't2',
    category: 'rail',
    tag: 'Intermodal & UIIA Drayage',
    quote:
      "Finding a drayage partner with active UIIA credentials, clean equipment, and 12 TWIC-cleared drivers ready on short notice is rare. ASHDEL LLC consistently clears our 53' domestic containers off the Houston and Illinois rail ramps ahead of demurrage deadlines.",
    role: 'Intermodal Ramp Operations Manager',
    org: 'Houston & Chicago Rail Drayage Network',
  },
  {
    id: 't3',
    category: 'retail',
    tag: 'Dedicated Contract Carriage',
    quote:
      "We transitioned three high-volume plant-to-plant lanes to ASHDEL LLC's dedicated fleet, and on-time delivery immediately jumped above 99%. Their Orland Park operations desk communicates proactively and treats our freight like their own.",
    role: 'Senior Supply Chain Manager',
    org: 'Corrugated Packaging & Forestry Products Manufacturer',
  },
  {
    id: 't4',
    category: 'gov',
    tag: 'TX & IL Municipal Supply',
    quote:
      'During urgent municipal supply and public-works staging runs across Harris County, TX and Cook County, IL, ASHDEL LLC delivered liftgate and dry-van loads on exact schedule with full COI documentation and zero safety incidents.',
    role: 'Procurement & Logistics Coordinator',
    org: 'Municipal Public Works & Infrastructure Contractor (TX / IL)',
  },
  {
    id: 't5',
    category: 'rail',
    tag: '48-State Surge Capacity',
    quote:
      'From rapid COI issuance through Great West Casualty to transparent communication from their Business Development ((708) 439-8493) and Operations teams, ASHDEL LLC is our first call whenever we need verified Class 8 sleeper capacity.',
    role: 'Carrier Relations Lead',
    org: 'National Tier-1 Freight Brokerage Partner',
  },
]

export function ClientsAndTestimonials() {
  const [filter, setFilter] = useState<'all' | TestimonialCategory>('all')
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS)
  const [modalOpen, setModalOpen] = useState(false)
  const [newRole, setNewRole] = useState('')
  const [newOrg, setNewOrg] = useState('')
  const [newCategory, setNewCategory] = useState<TestimonialCategory>('retail')
  const [newQuote, setNewQuote] = useState('')

  const visibleTestimonials =
    filter === 'all'
      ? testimonials
      : testimonials.filter((item) => item.category === filter)

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newRole.trim() || !newOrg.trim() || !newQuote.trim()) return

    const tagMap: Record<TestimonialCategory, string> = {
      retail: "53' Dry Van & Dedicated",
      rail: 'Intermodal & UIIA Drayage',
      gov: 'TX & IL Municipal Supply',
    }

    setTestimonials((prev) => [
      {
        id: `custom-${Date.now()}`,
        category: newCategory,
        tag: tagMap[newCategory],
        quote: newQuote.trim(),
        role: newRole.trim(),
        org: newOrg.trim(),
      },
      ...prev,
    ])
    setNewRole('')
    setNewOrg('')
    setNewQuote('')
    setModalOpen(false)
    setFilter('all')
  }

  return (
    <>
      <section id="clients" className="section">
        <div className="container">
          <div className="section-header">
            <span className="kicker kicker-sky">OUR CLIENTS &amp; NETWORK PARTNERS</span>
            <h2>Trusted by National Leaders, Class I Railroads &amp; Public Agencies</h2>
            <p>
              ASHDEL LLC supports enterprise retail, parcel, intermodal rail networks,
              and municipal procurement offices across Texas and Illinois.
            </p>
          </div>

          <div className="three-col-grid">
            <div className="client-tier-card top-sky">
              <span className="tier-pill bg-sky">ENTERPRISE RETAIL &amp; CARRIERS</span>
              <h3>National Shippers &amp; Prime Partners</h3>
              <ul className="client-list">
                <li>
                  <strong>Amazon</strong> — Middle-Mile Fulfillment &amp; Peak Linehaul
                </li>
                <li>
                  <strong>FedEx</strong> — Ground &amp; Freight Linehaul Surge Support
                </li>
                <li>
                  <strong>J.B. Hunt</strong> — Power-Only &amp; Intermodal Partner Network
                </li>
                <li>
                  <strong>Fortune 500 CPG &amp; Packaging</strong> — Big-Box DC &amp;
                  Paper Roll Lanes
                </li>
              </ul>
            </div>

            <div className="client-tier-card top-amber">
              <span className="tier-pill bg-amber">CLASS I RAILROADS &amp; INTERMODAL</span>
              <h3>Rail Ramp &amp; UIIA Terminal Corridors</h3>
              <ul className="client-list">
                <li>
                  <strong>BNSF Railway</strong> — Chicagoland &amp; Houston Intermodal Ramps
                </li>
                <li>
                  <strong>Union Pacific Railroad</strong> — Gulf Coast &amp; Midwest
                  Container Hubs
                </li>
                <li>
                  <strong>Norfolk Southern &amp; CSX</strong> — Eastern &amp; Midwest Rail
                  Interchange
                </li>
                <li>
                  <strong>UIIA Domestic Chassis &amp; Container Pools</strong> — Port &amp;
                  Rail Drayage
                </li>
              </ul>
            </div>

            <div className="client-tier-card top-emerald">
              <span className="tier-pill bg-emerald">TEXAS &amp; ILLINOIS GOVERNMENT</span>
              <h3>Local Municipal &amp; Public Sector Agencies</h3>
              <ul className="client-list">
                <li>
                  <strong>City of Houston (TX)</strong> — Strategic Procurement &amp;
                  Municipal Supply
                </li>
                <li>
                  <strong>Harris County (TX)</strong> — Public Infrastructure &amp;
                  Logistics Contractors
                </li>
                <li>
                  <strong>Port Houston Industrial Contractors (TX)</strong> — TWIC Freight
                </li>
                <li>
                  <strong>Village of Orland Park (IL)</strong> — Public Works &amp;
                  Municipal Support
                </li>
                <li>
                  <strong>Cook County &amp; Illinois CMS / IDOT Vendors (IL)</strong> —
                  State Supply
                </li>
              </ul>
            </div>
          </div>

          <div className="client-badges-bar" aria-label="Featured Client Ecosystem">
            <span className="partner-wordmark">AMAZON</span>
            <span className="partner-wordmark">FEDEX</span>
            <span className="partner-wordmark">J.B. HUNT</span>
            <span className="partner-wordmark">BNSF RAILWAY</span>
            <span className="partner-wordmark">UNION PACIFIC</span>
            <span className="partner-wordmark">CITY OF HOUSTON</span>
            <span className="partner-wordmark">COOK COUNTY / IDOT</span>
          </div>
        </div>
      </section>

      <section id="testimonials" className="section bg-navy text-light">
        <div className="container">
          <div className="section-header light">
            <span className="kicker text-amber">CLIENT TESTIMONIALS</span>
            <h2>What Shippers, Rail Managers &amp; Public Agencies Say</h2>
            <p>
              Verified performance across Midwest–Gulf Coast retail, intermodal ramp
              drayage, dedicated fleets, and public-sector logistics.
            </p>
            <div className="filter-bar">
              <button
                type="button"
                className={`filter-btn${filter === 'all' ? ' active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All Reviews ({testimonials.length})
              </button>
              <button
                type="button"
                className={`filter-btn${filter === 'retail' ? ' active' : ''}`}
                onClick={() => setFilter('retail')}
              >
                Enterprise Retail
              </button>
              <button
                type="button"
                className={`filter-btn${filter === 'rail' ? ' active' : ''}`}
                onClick={() => setFilter('rail')}
              >
                Rail &amp; Intermodal
              </button>
              <button
                type="button"
                className={`filter-btn${filter === 'gov' ? ' active' : ''}`}
                onClick={() => setFilter('gov')}
              >
                TX &amp; IL Government
              </button>
            </div>
          </div>

          <div className="testimonials-grid">
            {visibleTestimonials.map((item) => (
              <article key={item.id} className="testi-card">
                <div>
                  <div className="stars">
                    &#9733;&#9733;&#9733;&#9733;&#9733; <span>{item.tag}</span>
                  </div>
                  <p>&ldquo;{item.quote}&rdquo;</p>
                </div>
                <div className="testi-author">
                  <strong>{item.role}</strong>
                  <span>{item.org}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="testi-actions-row">
            <button
              type="button"
              className="btn btn-outline-light"
              onClick={() => setModalOpen(true)}
            >
              + Submit Client Review
            </button>
          </div>
        </div>

        {modalOpen && (
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reviewModalTitle"
          >
            <div className="modal-card">
              <button
                type="button"
                className="modal-close"
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
              >
                &times;
              </button>
              <h3 id="reviewModalTitle">Submit Client Endorsement</h3>
              <p className="muted">
                Share your experience shipping with ASHDEL LLC (SCAC: AKNN).
              </p>
              <form onSubmit={handleReviewSubmit} className="stack-form">
                <label>
                  Your Role / Title
                  <input
                    type="text"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                    placeholder="e.g., Logistics Manager"
                    required
                  />
                </label>
                <label>
                  Company or Agency
                  <input
                    type="text"
                    value={newOrg}
                    onChange={(e) => setNewOrg(e.target.value)}
                    placeholder="e.g., Midwest Retail Distribution"
                    required
                  />
                </label>
                <label>
                  Freight Sector
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as TestimonialCategory)}
                  >
                    <option value="retail">Enterprise Retail &amp; Dedicated</option>
                    <option value="rail">Rail &amp; Intermodal Drayage</option>
                    <option value="gov">TX &amp; IL Government / Municipal</option>
                  </select>
                </label>
                <label>
                  Testimonial
                  <textarea
                    rows={3}
                    value={newQuote}
                    onChange={(e) => setNewQuote(e.target.value)}
                    placeholder="Describe on-time performance, ELD tracking, or dispatch communication..."
                    required
                  />
                </label>
                <button type="submit" className="btn btn-sky full-w">
                  Publish Endorsement
                </button>
              </form>
            </div>
          </div>
        )}
      </section>
    </>
  )
}
