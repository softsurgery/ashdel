'use client'

import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { FormBuilder } from '@/components/shared/form-builder'
import { Button } from '@/components/ui/button'
import { useDriverApplicationFormStructure } from '@/hooks/forms/useDriverApplicationFormStructure'
import { useDriverApplicationStore } from '@/hooks/stores/useDriverApplicationStore'
import type {
  DriverApplicationDtoErrors,
  DriverCdlExperience,
  DriverPreferredDivision,
  DriverPreferredTerminal,
  DriverPrimaryEndorsement,
} from '@/types/driver-application'

interface SubmittedDriverApplication {
  fullName: string
  email: string
  phone: string
  preferredTerminal: DriverPreferredTerminal
  cdlExperience: DriverCdlExperience
  primaryEndorsement: DriverPrimaryEndorsement
  preferredDivision: DriverPreferredDivision
  hasCv: boolean
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * CDL-A Driver Application Form using Zustand + Payload CMS types + FormBuilder.
 */
export function CareersOpportunities() {
  const driverApplicationStore = useDriverApplicationStore()
  const { createDto, setErrors, reset } = driverApplicationStore
  const { driverApplicationFormStructure } = useDriverApplicationFormStructure({
    driverApplicationStore,
  })

  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submittedApplication, setSubmittedApplication] =
    useState<SubmittedDriverApplication | null>(null)

  const validate = (): boolean => {
    const nextErrors: DriverApplicationDtoErrors = {}

    if (!createDto.fullName.trim()) nextErrors.fullName = ['Full name is required.']

    const emailValue = createDto.email.trim()
    if (!emailValue) {
      nextErrors.email = ['Email address is required.']
    } else if (!EMAIL_REGEX.test(emailValue)) {
      nextErrors.email = ['Please enter a valid email address.']
    }

    if (!createDto.phone.trim()) nextErrors.phone = ['Phone number is required.']
    if (!createDto.cityState.trim()) nextErrors.cityState = ['Home city and state are required.']
    if (!createDto.preferredTerminal) {
      nextErrors.preferredTerminal = ['Preferred dispatch terminal is required.']
    }
    if (!createDto.cdlNumber.trim()) nextErrors.cdlNumber = ['CDL-A license number is required.']
    if (!createDto.cdlState.trim()) nextErrors.cdlState = ['Issuing state is required.']
    if (!createDto.cdlExperience) nextErrors.cdlExperience = ['CDL-A experience is required.']
    if (!createDto.primaryEndorsement) {
      nextErrors.primaryEndorsement = ['Primary endorsement is required.']
    }
    if (!createDto.cleanMvrLast3Years) {
      nextErrors.cleanMvrLast3Years = ['Please indicate your MVR status.']
    }
    if (!createDto.preferredDivision) {
      nextErrors.preferredDivision = ['Preferred fleet division is required.']
    }
    if (!createDto.employmentType) nextErrors.employmentType = ['Position type is required.']
    if (!createDto.availableStartDate) {
      nextErrors.availableStartDate = ['Earliest available start date is required.']
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleDriverSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    if (!validate()) return

    const payload = {
      ...createDto,
      fullName: createDto.fullName.trim(),
      email: createDto.email.trim(),
      phone: createDto.phone.trim(),
      cityState: createDto.cityState.trim(),
      cdlNumber: createDto.cdlNumber.trim(),
      cdlState: createDto.cdlState.trim(),
      coverNotes: createDto.coverNotes?.trim() || '',
    }

    setSubmitting(true)
    try {
      const response = await fetch('/api/driver-applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('Failed to submit driver application.')
      }

      setSubmittedApplication({
        fullName: payload.fullName,
        email: payload.email,
        phone: payload.phone,
        preferredTerminal: payload.preferredTerminal,
        cdlExperience: payload.cdlExperience,
        primaryEndorsement: payload.primaryEndorsement,
        preferredDivision: payload.preferredDivision,
        hasCv: Boolean(payload.cv),
      })
      reset()
    } catch {
      setSubmitError(
        'Unable to submit your application right now. Please try again or call (708) 949-1026.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleDriverSubmit} className="space-y-6">
        <FormBuilder structure={driverApplicationFormStructure} />

        {submitError && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {submitError}
          </p>
        )}

        <Button
          type="submit"
          size="lg"
          className="w-full sm:w-auto bg-amber-600 text-white hover:bg-amber-700"
          disabled={submitting}
        >
          {submitting ? 'Submitting Application...' : 'Submit Driver Application'}
        </Button>
      </form>

      {submittedApplication && (
        <div
          className="rounded-lg bg-emerald-50 border-l-4 border-emerald-600 p-5 text-sm text-slate-800 dark:bg-emerald-950/50 dark:text-slate-200 space-y-1.5"
          aria-live="polite"
        >
          <div className="flex items-center gap-2 font-bold text-base text-[#0D1624] dark:text-white">
            <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            Driver Application Received for {submittedApplication.fullName}
          </div>
          <p>
            Division: <strong>{submittedApplication.preferredDivision}</strong> &bull; Terminal:{' '}
            <strong>{submittedApplication.preferredTerminal}</strong> &bull; Experience:{' '}
            <strong>{submittedApplication.cdlExperience}</strong> (
            {submittedApplication.primaryEndorsement})
            {submittedApplication.hasCv ? ' • CV attached' : ''}.
          </p>
          <p>
            Our recruiting &amp; safety desk will review your application and contact you at{' '}
            <strong>{submittedApplication.phone}</strong> or{' '}
            <strong>{submittedApplication.email}</strong>. For immediate inquiries, call{' '}
            <strong>(708) 949-1026</strong>.
          </p>
        </div>
      )}
    </div>
  )
}
