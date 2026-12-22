'use client'

import React from 'react'
import { FormBuilder } from '@/components/shared/form-builder'
import { SubmissionConfirmation } from '@/components/shared/SubmissionConfirmation'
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

  const [submitting, setSubmitting] = React.useState(false)
  const [submitError, setSubmitError] = React.useState<string | null>(null)
  const [submittedApplication, setSubmittedApplication] =
    React.useState<SubmittedDriverApplication | null>(null)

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

  if (submittedApplication) {
    return (
      <SubmissionConfirmation
        title="Application Submitted"
        message={
          <>
            Thank you,{' '}
            <strong className="font-semibold text-[#0D1624] dark:text-white">
              {submittedApplication.fullName}
            </strong>
            . A summary of your CDL-A driver application has been sent to{' '}
            <strong className="font-semibold text-[#0D1624] dark:text-white">
              {submittedApplication.email}
            </strong>
            . Our recruiting &amp; safety desk will review your details and reach out shortly.
          </>
        }
      />
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center max-w-[780px] mx-auto mb-10">
        <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-emerald-600 dark:text-emerald-400 mb-2">
          DRIVE WITH US
        </span>
        <h1 className="text-3xl font-extrabold text-[#0D1624] dark:text-white mb-3">
          CDL-A Career Opportunities — Orland Park, IL &amp; Houston, TX
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Join a 0% FMCSA crash-rated fleet with dedicated lane stability, modern Class 8 sleepers,
          and transparent driver pay.
        </p>
      </div>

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
    </div>
  )
}
