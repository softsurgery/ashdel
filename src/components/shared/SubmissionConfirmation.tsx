'use client'

import React, { useEffect } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { AnimatedTruck } from '@/components/shared/AnimatedTruck'
import { buttonVariants } from '@/components/ui/button'
import { scrollToTop } from '@/lib/scroll'

interface SubmissionConfirmationProps {
  title: string
  message: React.ReactNode
}

/**
 * Simple confirmation screen displayed in place of a form after successful submission.
 */
export function SubmissionConfirmation({ title, message }: SubmissionConfirmationProps) {
  useEffect(() => {
    scrollToTop()
  }, [])
  return (
    <div className="mx-auto max-w-xl py-14 text-center space-y-6" aria-live="polite">
      <div className="mx-auto flex items-center justify-center">
        <AnimatedTruck />
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-[#0D1624] dark:text-white">{title}</h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">{message}</p>
      </div>

      <div className="pt-2">
        <Link href="/" className={buttonVariants({ size: 'lg', className: 'gap-2' })}>
          <ArrowLeft className="h-4 w-4" />
          Return to Main Page
        </Link>
      </div>
    </div>
  )
}
