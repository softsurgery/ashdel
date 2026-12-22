import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'
import { TopHeader } from '@/components/landing/TopHeader'
import { HeroAndModes } from '@/components/landing/HeroAndModes'
import { CarrierMetrics } from '@/components/landing/CarrierMetrics'
import { AboutAndServices } from '@/components/landing/AboutAndServices'
import {
  ClientsSection,
  TestimonialsSection,
  type ClientItem,
  type TestimonialItem,
} from '@/components/landing/ClientsAndTestimonials'
import { TermsAndFooter } from '@/components/landing/TermsAndFooter'
import { LandingAnimations } from '@/components/landing/LandingAnimations'
import { ScrollToTopAnchor } from '@/components/shared/ScrollToTopAnchor'

export const dynamic = 'force-dynamic'

function resolveMediaUrl(media: number | Media | null | undefined): string | null {
  if (!media || typeof media === 'number') return null
  return media.url ?? null
}

async function getClients(): Promise<ClientItem[]> {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'clients',
    sort: 'order',
    limit: 50,
    depth: 1,
  })

  return result.docs.map((doc) => ({
    id: String(doc.id),
    name: doc.name,
    logoUrl: resolveMediaUrl(doc.logo),
    darkLogoUrl: resolveMediaUrl(doc.darkLogo),
  }))
}

async function getTestimonials(): Promise<TestimonialItem[]> {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'testimonials',
    sort: 'order',
    limit: 50,
  })

  return result.docs.map((doc) => ({
    id: String(doc.id),
    category: doc.category,
    tag: doc.tag,
    quote: doc.quote,
    role: doc.role,
    org: doc.org,
  }))
}

export default async function HomePage() {
  const [clients, testimonials] = await Promise.all([getClients(), getTestimonials()])

  return (
    <LandingAnimations>
      <TopHeader />
      <main>
        <HeroAndModes />
        <CarrierMetrics />
        <ClientsSection clients={clients} />
        <AboutAndServices />
        <TestimonialsSection testimonials={testimonials} />
        <TermsAndFooter />
      </main>
      <ScrollToTopAnchor />
    </LandingAnimations>
  )
}
