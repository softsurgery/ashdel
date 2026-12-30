'use client'

import React from 'react'
import { FormBuilder, FormStructure } from '@/components/shared/form-builder'
import { SubmissionConfirmation } from '@/components/shared/SubmissionConfirmation'
import { VerticalStepper, VerticalStepperStep } from '@/components/shared/VerticalStepper'
import { Button } from '@/components/ui/button'
import { useInvestorInquiryFormStructure } from '@/hooks/forms/useInvestorInquiryFormStructure'
import { useInvestorInquiryStore } from '@/hooks/stores/useInvestorInquiryStore'
import type { InvestorInquiryDtoErrors } from '@/types/investor-inquiry'

interface SubmittedInvestorInquiry {
  fullName: string
  email: string
  truckCount: number
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Fleet Partner & Investor Inquiry Form using Zustand + Payload CMS types + VerticalStepper.
 */
export function InvestorOpportunities() {
  const investorInquiryStore = useInvestorInquiryStore()
  const { createDto, createDtoErrors, setErrors, setNested, reset } = investorInquiryStore
  const [hasHomeBase, setHasHomeBase] = React.useState(Boolean(createDto.cityState))

  const handleHasHomeBaseChange = React.useCallback(
    (checked: boolean) => {
      setHasHomeBase(checked)
      setNested('createDto.hasFleet', checked ? 'yes' : 'no')
      if (!checked) {
        setNested('createDto.cityState', '')
        setNested('createDtoErrors.cityState', [])
      }
    },
    [setNested],
  )

  const { investorInquiryFormStructure } = useInvestorInquiryFormStructure({
    investorInquiryStore,
    hasHomeBase,
    onHasHomeBaseChange: handleHasHomeBaseChange,
  })

  const [activeStep, setActiveStep] = React.useState(0)
  const [submitting, setSubmitting] = React.useState(false)
  const [submitError, setSubmitError] = React.useState<string | null>(null)
  const [submittedInquiry, setSubmittedInquiry] = React.useState<SubmittedInvestorInquiry | null>(
    null,
  )

  const withoutFieldsetHeaders = (structure: FormStructure): FormStructure => ({
    ...structure,
    fieldsets: structure.fieldsets.map((fieldset) => ({
      ...fieldset,
      includeHeader: false,
    })),
  })

  const getStepErrors = (stepIndex: number): InvestorInquiryDtoErrors => {
    const errors: InvestorInquiryDtoErrors = {}

    if (stepIndex === 0) {
      if (!createDto.fullName.trim()) errors.fullName = ['Full name is required.']

      const emailValue = createDto.email.trim()
      if (!emailValue) {
        errors.email = ['Email address is required.']
      } else if (!EMAIL_REGEX.test(emailValue)) {
        errors.email = ['Please enter a valid email address.']
      }

      if (!createDto.phone.trim()) errors.phone = ['Phone number is required.']
      if (hasHomeBase && !(createDto.cityState ?? '').trim()) {
        errors.cityState = ['Please select a fleet home base state.']
      }
    } else if (!hasHomeBase && stepIndex === 1) {
      if (!createDto.investmentAmount) {
        errors.investmentAmount = ['Please select an estimated investment amount.']
      }
      if (!createDto.investmentStructure) {
        errors.investmentStructure = ['Please select a preferred investment structure.']
      }
      if (!createDto.investmentHorizon) {
        errors.investmentHorizon = ['Please select a target investment horizon.']
      }
      if (!createDto.fundingTimeline) {
        errors.fundingTimeline = ['Please select a target funding timeline.']
      }
    } else if (hasHomeBase && stepIndex === 1) {
      if (!createDto.truckCount || createDto.truckCount < 1) {
        errors.truckCount = ['Please enter at least 1 truck.']
      }
      if (!createDto.equipmentType) {
        errors.equipmentType = ['Primary equipment type is required.']
      }
      if (!createDto.fleetAge) {
        errors.fleetAge = ['Fleet model year range is required.']
      }
      if (!createDto.trailerOwnership) {
        errors.trailerOwnership = ['Trailer ownership status is required.']
      }
      if (!createDto.authorityStatus) {
        errors.authorityStatus = ['Operating authority & driver status is required.']
      }
    } else if (stepIndex === 2) {
      if (!createDto.partnershipModel) {
        errors.partnershipModel = ['Preferred partnership model is required.']
      }
      if (!createDto.preferredDivision) {
        errors.preferredDivision = ['Preferred freight division is required.']
      }
      if (!createDto.preferredRegion) {
        errors.preferredRegion = ['Preferred operating region is required.']
      }
      if (!createDto.availabilityTimeline) {
        errors.availabilityTimeline = ['Deployment timeline is required.']
      }
    }

    return errors
  }

  const handleStepNext = (stepIndex: number): boolean => {
    const stepErrors = getStepErrors(stepIndex)
    if (Object.keys(stepErrors).length > 0) {
      setErrors({ ...createDtoErrors, ...stepErrors })
      return false
    }
    return true
  }

  const validateAll = (): boolean => {
    const step0Errors = getStepErrors(0)
    const step1Errors = getStepErrors(1)
    const step2Errors = hasHomeBase ? getStepErrors(2) : {}
    const allErrors: InvestorInquiryDtoErrors = {
      ...step0Errors,
      ...step1Errors,
      ...step2Errors,
    }

    setErrors(allErrors)

    if (Object.keys(step0Errors).length > 0) {
      setActiveStep(0)
      return false
    }
    if (Object.keys(step1Errors).length > 0) {
      setActiveStep(1)
      return false
    }
    if (hasHomeBase && Object.keys(step2Errors).length > 0) {
      setActiveStep(2)
      return false
    }

    return true
  }

  const handleInvestorSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    if (!validateAll()) return

    const payload = {
      ...createDto,
      hasFleet: hasHomeBase ? 'yes' : 'no',
      fullName: createDto.fullName.trim(),
      companyName: createDto.companyName?.trim() || '',
      email: createDto.email.trim(),
      phone: createDto.phone.trim(),
      cityState: (createDto.cityState ?? '').trim(),
      truckCount: hasHomeBase ? Number(createDto.truckCount) : 0,
      trailerCount:
        hasHomeBase && createDto.trailerCount !== undefined && createDto.trailerCount !== null
          ? Number(createDto.trailerCount)
          : 0,
      targetWeeklyGross: createDto.targetWeeklyGross?.trim() || '',
      additionalNotes: createDto.additionalNotes?.trim() || '',
    }

    setSubmitting(true)
    try {
      const response = await fetch('/api/investor-inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('Failed to submit fleet investor inquiry.')
      }

      setSubmittedInquiry({
        fullName: payload.fullName,
        email: payload.email,
        truckCount: payload.truckCount,
      })
      reset()
      setActiveStep(0)
    } catch {
      setSubmitError(
        'Unable to submit your inquiry right now. Please try again or email invest@ashdelfleet.com.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  const hasContactErrors = Boolean(
    createDtoErrors.fullName?.length ||
    createDtoErrors.email?.length ||
    createDtoErrors.phone?.length ||
    createDtoErrors.cityState?.length,
  )

  const hasFleetErrors = Boolean(
    createDtoErrors.truckCount?.length ||
    createDtoErrors.equipmentType?.length ||
    createDtoErrors.fleetAge?.length ||
    createDtoErrors.trailerOwnership?.length ||
    createDtoErrors.authorityStatus?.length,
  )

  const hasOpportunityErrors = Boolean(
    createDtoErrors.partnershipModel?.length ||
    createDtoErrors.preferredDivision?.length ||
    createDtoErrors.preferredRegion?.length ||
    createDtoErrors.availabilityTimeline?.length,
  )

  const hasCapitalErrors = Boolean(
    createDtoErrors.investmentAmount?.length ||
    createDtoErrors.investmentStructure?.length ||
    createDtoErrors.investmentHorizon?.length ||
    createDtoErrors.fundingTimeline?.length,
  )

  const stepperSteps: VerticalStepperStep[] = hasHomeBase
    ? [
        {
          id: 'contact-entity',
          title: '1. Contact & Entity Information',
          description: 'Provide your contact details and fleet home base',
          hasError: hasContactErrors,
          content: (
            <FormBuilder
              structure={withoutFieldsetHeaders({
                ...investorInquiryFormStructure,
                fieldsets: [investorInquiryFormStructure.fieldsets[0]],
              })}
            />
          ),
        },
        {
          id: 'fleet-assets',
          title: '2. Fleet & Equipment Assets',
          description: 'Tell us about the trucks and trailers you currently own or are deploying',
          hasError: hasFleetErrors,
          content: (
            <FormBuilder
              structure={withoutFieldsetHeaders({
                ...investorInquiryFormStructure,
                fieldsets: [investorInquiryFormStructure.fieldsets[1]],
              })}
            />
          ),
        },
        {
          id: 'opportunity-preferences',
          title: '3. Opportunity & Operations Preferences',
          description:
            'Select how you want ASHDEL LLC to place and manage your equipment for consistent freight',
          hasError: hasOpportunityErrors,
          content: (
            <FormBuilder
              structure={withoutFieldsetHeaders({
                ...investorInquiryFormStructure,
                fieldsets: [investorInquiryFormStructure.fieldsets[2]],
              })}
            />
          ),
        },
      ]
    : [
        {
          id: 'contact-entity',
          title: '1. Contact & Entity Information',
          description: 'Provide your contact details',
          hasError: hasContactErrors,
          content: (
            <FormBuilder
              structure={withoutFieldsetHeaders({
                ...investorInquiryFormStructure,
                fieldsets: [investorInquiryFormStructure.fieldsets[0]],
              })}
            />
          ),
        },
        {
          id: 'capital-investment',
          title: '2. Capital Investment Details',
          description: 'Tell us about your investment goals for ASHDEL LLC fleet operations',
          hasError: hasCapitalErrors,
          content: (
            <FormBuilder
              structure={withoutFieldsetHeaders({
                ...investorInquiryFormStructure,
                fieldsets: [investorInquiryFormStructure.fieldsets[3]],
              })}
            />
          ),
        },
      ]

  if (submittedInquiry) {
    return (
      <SubmissionConfirmation
        title="Fleet Partnership Inquiry Received"
        message={
          <>
            Thank you,{' '}
            <strong className="font-semibold text-navy dark:text-white">
              {submittedInquiry.fullName}
            </strong>
            . A summary of your{' '}
            <strong className="font-semibold text-navy dark:text-white">
              {submittedInquiry.truckCount}-truck
            </strong>{' '}
            fleet profile has been sent to{' '}
            <strong className="font-semibold text-navy dark:text-white">
              {submittedInquiry.email}
            </strong>
            . Our fleet partnerships team will review your equipment and reach out with matching
            dedicated lane and dispatch opportunities.
          </>
        }
      />
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center max-w-[780px] mx-auto mb-10">
        <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-sky-600 dark:text-sky-400 mb-2">
          FLEET PARTNERSHIPS &amp; INVESTORS
        </span>
        <h1 className="text-3xl font-extrabold text-navy dark:text-white mb-3">
          Deploy Your Trucks on Dedicated Freight Opportunities
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Already own Class 8 tractors or considering owning class 8 tractors, trailers, or an
          active fleet?
          <br />
          Partner with <strong>ASHDEL LLC</strong> for dedicated contract lanes, drop-and-hook
          trailer pools, intermodal rail drayage, or turnkey fleet dispatch &amp; management.
        </p>
      </div>

      <form onSubmit={handleInvestorSubmit} noValidate className="space-y-6">
        <VerticalStepper
          steps={stepperSteps}
          activeStep={activeStep}
          onStepChange={setActiveStep}
          onNext={handleStepNext}
          submitButton={
            <Button
              type="submit"
              size="lg"
              className="w-full sm:w-auto bg-sky-600 text-white hover:bg-sky-700"
              disabled={submitting}
            >
              {submitting ? 'Submitting Inquiry...' : 'Submit Fleet Partnership Inquiry'}
            </Button>
          }
        />

        {submitError && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {submitError}
          </p>
        )}
      </form>
    </div>
  )
}
