import React from 'react'
import { DM_Sans, Space_Grotesk } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { ScrollProgressBar } from '@/components/shared/ScrollProgressBar'
import './styles.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans-body',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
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
    <html
      lang="en"
      className={`${dmSans.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          <ScrollProgressBar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
