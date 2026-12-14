'use client'

import React, { useRef, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

export interface ClientItem {
  id: string
  name: string
  logoUrl?: string | null
  darkLogoUrl?: string | null
}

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

export function ClientsAndTestimonials({ clients }: { clients: ClientItem[] }) {
  const [filter, setFilter] = useState<'all' | TestimonialCategory>('all')
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS)
  const [modalOpen, setModalOpen] = useState(false)
  const [newRole, setNewRole] = useState('')
  const [newOrg, setNewOrg] = useState('')
  const [newCategory, setNewCategory] = useState<TestimonialCategory>('retail')
  const [newQuote, setNewQuote] = useState('')
  const testimonialsGridRef = useRef<HTMLDivElement>(null)
  const prevTestimonialsFilterRef = useRef({
    filter,
    count: testimonials.length,
  })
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
      const prev = prevTestimonialsFilterRef.current
      if (prev.filter === filter && prev.count === testimonials.length) {
        return
      }
      prevTestimonialsFilterRef.current = { filter, count: testimonials.length }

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
    { scope: testimonialsGridRef, dependencies: [filter, testimonials.length] },
  )

  const visibleTestimonials =
    filter === 'all' ? testimonials : testimonials.filter((item) => item.category === filter)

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

          <div data-gsap-group="stagger" className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card data-gsap="stagger-item">
              <CardHeader className="pb-2">
                <Badge className="w-fit mb-2">ENTERPRISE RETAIL &amp; CARRIERS</Badge>
                <CardTitle>National Shippers &amp; Prime Partners</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="divide-y divide-slate-200 dark:divide-white/10 text-sm text-slate-600 dark:text-slate-300">
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">Amazon</strong> — Middle-Mile
                    Fulfillment &amp; Peak Linehaul
                  </li>
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">FedEx</strong> — Ground &amp;
                    Freight Linehaul Surge Support
                  </li>
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">J.B. Hunt</strong> —
                    Power-Only &amp; Intermodal Partner Network
                  </li>
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">
                      Fortune 500 CPG &amp; Packaging
                    </strong>{' '}
                    — Big-Box DC &amp; Paper Roll Lanes
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card data-gsap="stagger-item">
              <CardHeader className="pb-2">
                <Badge className="w-fit mb-2 bg-amber-600 text-white">
                  CLASS I RAILROADS &amp; INTERMODAL
                </Badge>
                <CardTitle>Rail Ramp &amp; UIIA Terminal Corridors</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="divide-y divide-slate-200 dark:divide-white/10 text-sm text-slate-600 dark:text-slate-300">
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">BNSF Railway</strong> —
                    Chicagoland &amp; Houston Intermodal Ramps
                  </li>
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">
                      Union Pacific Railroad
                    </strong>{' '}
                    — Gulf Coast &amp; Midwest Container Hubs
                  </li>
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">
                      Norfolk Southern &amp; CSX
                    </strong>{' '}
                    — Eastern &amp; Midwest Rail Interchange
                  </li>
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">
                      UIIA Domestic Chassis &amp; Container Pools
                    </strong>{' '}
                    — Port &amp; Rail Drayage
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card data-gsap="stagger-item">
              <CardHeader className="pb-2">
                <Badge className="w-fit mb-2 bg-emerald-600 text-white">
                  TEXAS &amp; ILLINOIS GOVERNMENT
                </Badge>
                <CardTitle>Local Municipal &amp; Public Sector Agencies</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="divide-y divide-slate-200 dark:divide-white/10 text-sm text-slate-600 dark:text-slate-300">
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">City of Houston (TX)</strong>{' '}
                    — Strategic Procurement &amp; Municipal Supply
                  </li>
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">Harris County (TX)</strong> —
                    Public Infrastructure &amp; Logistics Contractors
                  </li>
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">
                      Port Houston Industrial Contractors (TX)
                    </strong>{' '}
                    — TWIC Freight
                  </li>
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">
                      Village of Orland Park (IL)
                    </strong>{' '}
                    — Public Works &amp; Municipal Support
                  </li>
                  <li className="py-2">
                    <strong className="text-[#0D1624] dark:text-white">
                      Cook County &amp; Illinois CMS / IDOT Vendors (IL)
                    </strong>{' '}
                    — State Supply
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {clients.length > 0 && (
          <div
            ref={carouselRef}
            data-gsap="reveal"
            className="mt-9 w-screen relative left-1/2 -translate-x-1/2 py-6 bg-slate-100 border-y border-slate-200 dark:bg-[#0d1522] dark:border-white/10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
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
                      className="font-extrabold text-base tracking-wide text-slate-700 px-7 py-3.5 bg-white rounded-xl border border-slate-200 dark:bg-[#0f1a2b] dark:text-slate-200 dark:border-white/10 inline-flex items-center justify-center whitespace-nowrap shrink-0"
                    >
                      {client.logoUrl || client.darkLogoUrl ? (
                        <>
                          {client.logoUrl && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={client.logoUrl}
                              alt={dupIndex === 0 ? client.name : ''}
                              className={cn(
                                'h-12 sm:h-14 w-auto object-contain',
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
                                'h-12 sm:h-14 w-auto object-contain',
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

          {/* <div className="text-center mt-8">
            <Button
              variant="outline"
              className="border-sky-300/60 bg-[#0D1624]/45 text-white backdrop-blur-sm hover:bg-white/15 hover:text-white"
              onClick={() => setModalOpen(true)}
            >
              + Submit Client Review
            </Button>
          </div> */}
        </div>

        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Submit Client Endorsement</DialogTitle>
              <DialogDescription>
                Share your experience shipping with ASHDEL LLC (SCAC: AKNN).
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleReviewSubmit} className="space-y-3.5">
              <div className="space-y-1.5">
                <Label htmlFor="review-role">Your Role / Title</Label>
                <Input
                  id="review-role"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  placeholder="e.g., Logistics Manager"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="review-org">Company or Agency</Label>
                <Input
                  id="review-org"
                  value={newOrg}
                  onChange={(e) => setNewOrg(e.target.value)}
                  placeholder="e.g., Midwest Retail Distribution"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="review-sector">Freight Sector</Label>
                <Select
                  value={newCategory}
                  onValueChange={(value) => setNewCategory(value as TestimonialCategory)}
                >
                  <SelectTrigger id="review-sector" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="retail">Enterprise Retail &amp; Dedicated</SelectItem>
                    <SelectItem value="rail">Rail &amp; Intermodal Drayage</SelectItem>
                    <SelectItem value="gov">TX &amp; IL Government / Municipal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="review-quote">Testimonial</Label>
                <Textarea
                  id="review-quote"
                  rows={3}
                  value={newQuote}
                  onChange={(e) => setNewQuote(e.target.value)}
                  placeholder="Describe on-time performance, ELD tracking, or dispatch communication..."
                  required
                />
              </div>
              <Button type="submit" className="w-full">
                Publish Endorsement
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </section>
    </>
  )
}
