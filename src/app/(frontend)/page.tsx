import React from 'react'
import { TopHeader } from '@/components/landing/TopHeader'
import { HeroAndModes } from '@/components/landing/HeroAndModes'
import { AboutAndServices } from '@/components/landing/AboutAndServices'
import { ClientsAndTestimonials } from '@/components/landing/ClientsAndTestimonials'
import { QuoteTrackAndCareers } from '@/components/landing/QuoteTrackAndCareers'
import { TermsAndFooter } from '@/components/landing/TermsAndFooter'
import { LandingAnimations } from '@/components/landing/LandingAnimations'

export default function HomePage() {
  return (
    <LandingAnimations>
      <TopHeader />
      <main>
        <HeroAndModes />
        <AboutAndServices />
        <ClientsAndTestimonials />
        <QuoteTrackAndCareers />
        <TermsAndFooter />
      </main>
    </LandingAnimations>
  )
}
