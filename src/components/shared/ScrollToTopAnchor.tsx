'use client'

import React, { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { scrollToTop } from '@/lib/scroll'
import { cn } from '@/lib/utils'

interface ScrollToTopAnchorProps {
  threshold?: number
}

/**
 * Floating anchor that appears after scrolling down and smoothly scrolls back to top.
 */
export function ScrollToTopAnchor({ threshold = 320 }: ScrollToTopAnchorProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > threshold)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return (
    <a
      href="#top"
      aria-label="Scroll to top"
      onClick={(e) => {
        e.preventDefault()
        scrollToTop()
      }}
      className={cn(
        'fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-sky-500/30 bg-sky-600 text-white shadow-lg transition-all duration-300 hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 dark:bg-sky-500 dark:hover:bg-sky-400',
        visible
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-4 opacity-0 pointer-events-none',
      )}
    >
      <ArrowUp className="h-5 w-5" />
    </a>
  )
}
