import React from 'react'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Media } from '@/payload-types'
import { TopHeader } from '@/components/landing/TopHeader'
import { HeroAndModes } from '@/components/landing/HeroAndModes'
import { AboutAndServices } from '@/components/landing/AboutAndServices'
import {
  ClientsAndTestimonials,
  type ClientItem,
} from '@/components/landing/ClientsAndTestimonials'
import { QuoteTrackAndCareers } from '@/components/landing/QuoteTrackAndCareers'
import { TermsAndFooter } from '@/components/landing/TermsAndFooter'
import { LandingAnimations } from '@/components/landing/LandingAnimations'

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

export default async function HomePage() {
  const clients = await getClients()

  return (
    <LandingAnimations>
      <TopHeader />
      <main>
        <HeroAndModes />
        <AboutAndServices />
        <ClientsAndTestimonials clients={clients} />
        <QuoteTrackAndCareers />
        <TermsAndFooter />
      </main>
    </LandingAnimations>
  )
}
