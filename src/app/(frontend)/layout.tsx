import React from 'react'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './styles.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

export const metadata = {
  title: 'ASHDEL LLC | ASHDELFLEET.COM — Asset-Based 48-State Truckload & Intermodal Carrier',
  description:
    'ASHDEL LLC (USDOT #3628487 | MC #1242182 | SCAC: AKNN) — 48-state asset-based 53\' Dry Van FTL, Intermodal Rail Drayage & Dedicated Fleet Solutions from Orland Park, IL & Houston, TX.',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
