'use client'

import React from 'react'
import { Bookmark } from 'lucide-react'
import { RouteSummary } from './RouteSummary'
import { FormBuilder, FormStructure } from '@/components/shared/form-builder'
import { SubmissionConfirmation } from '@/components/shared/SubmissionConfirmation'
import { VerticalStepper, VerticalStepperStep } from '@/components/shared/VerticalStepper'
import { Button } from '@/components/ui/button'
import { useLaneQuoteRequesterFormStructure } from '@/hooks/forms/useLaneQuoteRequesterFormStructure'
import { useLaneQuoteShipmentFormStructure } from '@/hooks/forms/useLaneQuoteShipmentFormStructure'
import { useLaneQuoteStore } from '@/hooks/stores/useLaneQuoteStore'
import {
  LaneQuoteDtoErrors,
  LaneQuoteRequesterType,
  LaneQuoteServiceType,
  SERVICE_TYPE_LABELS,
} from '@/types/lane-quote'

interface SubmittedQuoteResult {
  requesterType: LaneQuoteRequesterType
  requesterDisplayName: string
  requesterEmail: string
  requesterPhone: string
  preferredContactMethod: string
  customer: string
  pickupLocation: string
  deliveryLocation: string
  pickupDate: string
  deliveryDate: string
  loadedMiles: number
  deadheadMiles: number
  totalRouteMiles: number
  stops: number
  commodity: string
  weightLbs: number
  specialHandling: string
  serviceType: LaneQuoteServiceType
  equipmentSummary: Array<{ label: string; value: string }>
  note: string
}

/**
 * Freight Quote Request form using Zustand + Payload CMS types + FormBuilder hooks.
 */
export function RequestLaneQuote() {
  const laneQuoteStore = useLaneQuoteStore()
  const { createDto, setErrors, setNested } = laneQuoteStore

  const [calculatingRoute, setCalculatingRoute] = React.useState(false)
  const [nearestTerminal, setNearestTerminal] = React.useState<'OP, IL' | 'HOU, TX' | null>(null)

  const [hasStops, setHasStops] = React.useState(false)
  const [stopLocations, setStopLocations] = React.useState<string[]>([])

  const handleHasStopsChange = React.useCallback(
    (checked: boolean) => {
      setHasStops(checked)
      if (checked) {
        if (!createDto.shipmentDetails?.stops || createDto.shipmentDetails.stops < 1) {
          setNested('createDto.shipmentDetails.stops', 1)
        }
      } else {
        setNested('createDto.shipmentDetails.stops', 0)
        setNested('createDtoErrors.stops', [])
        setStopLocations([])
      }
    },
    [createDto.shipmentDetails?.stops, setNested],
  )

  const handleStopLocationChange = React.useCallback((index: number, value: string) => {
    setStopLocations((prev) => {
      const next = [...prev]
      next[index] = value
      return next
    })
  }, [])

  const { laneQuoteRequesterFormStructure } = useLaneQuoteRequesterFormStructure({
    laneQuoteStore,
  })
  const { laneQuoteShipmentFormStructure } = useLaneQuoteShipmentFormStructure({
    laneQuoteStore,
    hasStops,
    onHasStopsChange: handleHasStopsChange,
    stopLocations,
    onStopLocationChange: handleStopLocationChange,
  })

  const [submittedQuote, setSubmittedQuote] = React.useState<SubmittedQuoteResult | null>(null)
  const [submitting, setSubmitting] = React.useState(false)
  const [savingDraft, setSavingDraft] = React.useState(false)
  const [submitError, setSubmitError] = React.useState<string | null>(null)
  const [draftNotice, setDraftNotice] = React.useState<string | null>(null)
  const [draftToken, setDraftToken] = React.useState<string | null>(null)
  const [loadingDraft, setLoadingDraft] = React.useState(false)
  const [activeStep, setActiveStep] = React.useState(0)

  const pickupLocation = createDto.shipmentDetails?.pickupLocation?.trim() ?? ''
  const deliveryLocation = createDto.shipmentDetails?.deliveryLocation?.trim() ?? ''
  const stopsCount = hasStops
    ? Math.max(0, Math.min(25, Math.round(createDto.shipmentDetails?.stops ?? 0)))
    : 0

  React.useEffect(() => {
    if ((createDto.shipmentDetails?.stops ?? 0) > 0) {
      setHasStops(true)
    }
  }, [createDto.shipmentDetails?.stops])

  React.useEffect(() => {
    setStopLocations((prev) => {
      if (prev.length === stopsCount) return prev
      if (prev.length > stopsCount) return prev.slice(0, stopsCount)
      return [...prev, ...Array(stopsCount - prev.length).fill('')]
    })
  }, [stopsCount])

  const activeStopsKey = stopLocations
    .slice(0, stopsCount)
    .map((s) => s.trim())
    .join('|')

  React.useEffect(() => {
    if (pickupLocation.length < 3) {
      setNearestTerminal(null)
      return
    }

    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setCalculatingRoute(true)
      try {
        const params = new URLSearchParams({ from: pickupLocation })
        if (deliveryLocation.length >= 3) {
          params.set('to', deliveryLocation)
        }
        const validStops = activeStopsKey
          ? activeStopsKey.split('|').filter((s) => s.length >= 3)
          : []
        if (validStops.length > 0) {
          params.set('stops', JSON.stringify(validStops))
        }
        const res = await fetch(`/api/locations/distance?${params.toString()}`, {
          signal: controller.signal,
        })
        if (!res.ok) return
        const data = (await res.json()) as {
          miles?: number | null
          deadheadMiles?: number | null
          nearestTerminal?: 'OP, IL' | 'HOU, TX' | null
        }
        if (typeof data.miles === 'number' && data.miles > 0) {
          setNested('createDto.shipmentDetails.loadedMiles', data.miles)
          setNested('createDtoErrors.loadedMiles', [])
        }
        if (typeof data.deadheadMiles === 'number' && data.deadheadMiles >= 0) {
          setNested('createDto.shipmentDetails.deadheadMiles', data.deadheadMiles)
          setNested('createDtoErrors.deadheadMiles', [])
        }
        if (data.nearestTerminal === 'OP, IL' || data.nearestTerminal === 'HOU, TX') {
          setNearestTerminal(data.nearestTerminal)
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          // Leave current values intact if distance lookup fails
        }
      } finally {
        if (!controller.signal.aborted) {
          setCalculatingRoute(false)
        }
      }
    }, 500)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [pickupLocation, deliveryLocation, activeStopsKey, setNested])

  React.useEffect(() => {
    const token = new URLSearchParams(window.location.search).get('draft')?.trim()
    if (!token) return

    let cancelled = false
    setLoadingDraft(true)

    fetch(`/api/lane-quotes/draft?token=${encodeURIComponent(token)}`)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error('Draft not found or has already been submitted.')
        }
        return res.json()
      })
      .then((result) => {
        if (cancelled) return
        if (result?.data) {
          laneQuoteStore.set('createDto', result.data)
          setDraftToken(result.draftToken ?? token)
          if (typeof result.lastSavedStep === 'number') {
            setActiveStep(result.lastSavedStep)
          }
          setDraftNotice(
            'Resumed your saved draft. Continue where you left off or save again anytime.',
          )
        }
      })
      .catch((err: Error) => {
        if (!cancelled) {
          setSubmitError(err.message || 'Unable to load saved draft.')
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingDraft(false)
      })

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const withoutFieldsetHeaders = (structure: FormStructure): FormStructure => ({
    ...structure,
    fieldsets: structure.fieldsets.map((fieldset) => ({
      ...fieldset,
      includeHeader: false,
    })),
  })

  const buildEquipmentSummary = (): Array<{ label: string; value: string }> => {
    switch (createDto.serviceType) {
      case 'dryvan': {
        const dv = createDto.dryVan ?? {}
        return [
          { label: 'Truck Unit', value: dv.truckUnitNumber ?? '' },
          { label: 'Tractor', value: dv.tractorMakeModelYear ?? '' },
          { label: 'Trailer', value: `${dv.trailerNumber ?? ''} (${dv.trailerLength ?? ''})` },
          { label: 'Max Payload', value: `${dv.maxPayloadCapacity ?? 0} lbs` },
          { label: 'Fuel Efficiency', value: `${dv.fuelEfficiencyMpg ?? 0} MPG` },
          { label: 'Assigned Driver', value: dv.assignedDriver ?? '' },
        ]
      }
      case 'drayage': {
        const dr = createDto.drayage ?? {}
        return [
          { label: 'Truck Unit', value: dr.truckUnitNumber ?? '' },
          { label: 'Container', value: `${dr.containerSize ?? ''} ${dr.containerType ?? ''}` },
          { label: 'Chassis', value: `${dr.chassisNumber ?? ''} (${dr.chassisType ?? ''})` },
          { label: 'Axle Config', value: dr.axleConfiguration ?? '' },
          { label: 'UIIA Compliance', value: dr.uiiaCompliance ?? '' },
          { label: 'Assigned Driver', value: dr.assignedDriver ?? '' },
        ]
      }
      case 'dedicated': {
        const ded = createDto.dedicated ?? {}
        return [
          {
            label: 'Truck Unit',
            value: `${ded.truckUnitNumber ?? ''} (${ded.ownershipStatus ?? 'Owned'})`,
          },
          { label: 'Trailer', value: `${ded.trailerNumber ?? ''} (${ded.trailerLength ?? ''})` },
          { label: 'Weekly Capacity', value: `${ded.weeklyMileageCapacity ?? 0} mi/wk` },
          { label: 'Fleet Status', value: ded.fleetAvailability ?? '' },
          { label: 'Max Payload', value: `${ded.maxPayloadCapacity ?? 0} lbs` },
          { label: 'Assigned Driver', value: ded.assignedDriver ?? '' },
        ]
      }
      case 'partner3pl': {
        const p3 = createDto.partner3pl ?? {}
        return [
          { label: 'Carrier', value: p3.carrierCompanyName ?? '' },
          { label: 'MC / DOT', value: p3.carrierMcDotNumber ?? '' },
          {
            label: 'Truck / Trailer',
            value: `${p3.truckUnitNumber ?? ''} / ${p3.trailerLength ?? ''} ${p3.trailerType ?? ''}`,
          },
          { label: 'Insurance', value: p3.carrierInsuranceStatus ?? '' },
          { label: 'Driver Status', value: p3.driverAvailability ?? '' },
          { label: 'Truck Status', value: p3.truckAvailability ?? '' },
        ]
      }
    }
  }

  const getRequesterErrors = (): LaneQuoteDtoErrors => {
    const requester = createDto.requesterInfo
    const nextErrors: LaneQuoteDtoErrors = {}

    if (requester.requesterType === 'company') {
      if (!requester.companyName?.trim()) {
        nextErrors.companyName = ['Company name is required.']
      }
      if (!requester.contactName?.trim()) {
        nextErrors.contactName = ['Contact person name is required.']
      }
    } else if (!requester.fullName?.trim()) {
      nextErrors.fullName = ['Full name is required.']
    }

    const emailValue = requester.email.trim()
    if (!emailValue) {
      nextErrors.email = ['Email address is required.']
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      nextErrors.email = ['Please enter a valid email address.']
    }

    if (!requester.phone?.trim()) {
      nextErrors.phone = ['Phone number is required.']
    }

    return nextErrors
  }

  const getShipmentErrors = (): LaneQuoteDtoErrors => {
    const shipment = createDto.shipmentDetails ?? {}
    const nextErrors: LaneQuoteDtoErrors = {}

    if (!shipment.customer?.trim()) nextErrors.customer = ['Customer / Shipper is required.']
    if (!shipment.pickupLocation?.trim())
      nextErrors.pickupLocation = ['Pickup location is required.']
    if (!shipment.deliveryLocation?.trim())
      nextErrors.deliveryLocation = ['Delivery location is required.']
    if (!shipment.pickupDate) nextErrors.pickupDate = ['Pickup date is required.']
    if (!shipment.deliveryDate) nextErrors.deliveryDate = ['Delivery date is required.']
    if (
      shipment.pickupDate &&
      shipment.deliveryDate &&
      shipment.deliveryDate < shipment.pickupDate
    ) {
      nextErrors.deliveryDate = ['Delivery date cannot be earlier than pickup date.']
    }
    if (!shipment.loadedMiles || shipment.loadedMiles < 1) {
      nextErrors.loadedMiles = ['Loaded miles must be at least 1.']
    }
    if (!shipment.commodityPreset) {
      nextErrors.commodityPreset = ['Commodity is required.']
    } else if (shipment.commodityPreset === 'Other' && !shipment.customCommodity?.trim()) {
      nextErrors.customCommodity = ['Please specify the commodity.']
    }
    if (!shipment.weightLbs || shipment.weightLbs < 100) {
      nextErrors.weightLbs = ['Weight must be at least 100 lbs.']
    }

    return nextErrors
  }

  const validate = (): boolean => {
    const requesterErrors = getRequesterErrors()
    const shipmentErrors = getShipmentErrors()
    const nextErrors: LaneQuoteDtoErrors = { ...requesterErrors, ...shipmentErrors }

    setErrors(nextErrors)

    if (Object.keys(requesterErrors).length > 0) {
      setActiveStep(0)
      return false
    }
    if (Object.keys(shipmentErrors).length > 0) {
      setActiveStep(1)
      return false
    }
    return true
  }

  const handleStepNext = (currentStep: number): boolean => {
    if (currentStep === 0) {
      const requesterErrors = getRequesterErrors()
      if (Object.keys(requesterErrors).length > 0) {
        setErrors({ ...laneQuoteStore.createDtoErrors, ...requesterErrors })
        return false
      }
    }
    if (currentStep === 1) {
      const shipmentErrors = getShipmentErrors()
      if (Object.keys(shipmentErrors).length > 0) {
        setErrors({ ...laneQuoteStore.createDtoErrors, ...shipmentErrors })
        return false
      }
    }
    return true
  }

  const handleSaveDraft = async () => {
    setSubmitError(null)
    setDraftNotice(null)

    const emailValue = createDto.requesterInfo.email.trim()
    if (!emailValue || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setErrors({
        ...laneQuoteStore.createDtoErrors,
        email: ['Please enter a valid email address so we can send your resume link.'],
      })
      setActiveStep(0)
      return
    }

    setSavingDraft(true)
    try {
      const response = await fetch('/api/lane-quotes/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          draftToken,
          lastSavedStep: activeStep,
          data: createDto,
        }),
      })

      const result = await response.json()
      if (!response.ok) {
        throw new Error(result?.error || 'Failed to save draft.')
      }

      const nextToken = result.draftToken as string
      setDraftToken(nextToken)

      const url = new URL(window.location.href)
      url.searchParams.set('draft', nextToken)
      window.history.replaceState({}, '', url.toString())

      setDraftNotice(
        result.emailSent
          ? `Draft saved! A resume link has been sent to ${emailValue}.`
          : `Draft saved! Your resume link is ready (${result.resumeUrl}).`,
      )
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to save draft right now. Please try again.',
      )
    } finally {
      setSavingDraft(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    setDraftNotice(null)
    const requester = createDto.requesterInfo
    const shipment = createDto.shipmentDetails ?? {}
    const resolvedCommodity =
      shipment.commodityPreset === 'Other'
        ? (shipment.customCommodity ?? '').trim()
        : (shipment.commodityPreset ?? 'Retail & Consumer Goods')

    if (!validate() || !resolvedCommodity) return

    const parsedLoadedMiles = Math.max(0, shipment.loadedMiles ?? 0)
    const parsedDeadheadMiles = Math.max(0, shipment.deadheadMiles ?? 0)
    const totalRouteMiles = parsedLoadedMiles + parsedDeadheadMiles
    const parsedStops = Math.max(0, Math.round(shipment.stops ?? 0))
    const parsedWeight = Math.max(0, shipment.weightLbs ?? 0)

    const note =
      createDto.serviceType === 'partner3pl'
        ? 'Executed via vetted partner carrier network (In-house brokerage launches Q3/Q4 2027).'
        : 'Asset-based ASHDEL LLC Class 8 fleet execution (No cold-chain/reefer).'

    const requesterDisplayName =
      requester.requesterType === 'company'
        ? `${(requester.companyName ?? '').trim()} (${(requester.contactName ?? '').trim()})`
        : (requester.fullName ?? '').trim()

    const payload = {
      ...createDto,
      requesterInfo: {
        ...requester,
        companyName: requester.companyName?.trim() || '',
        contactName: requester.contactName?.trim() || '',
        fullName: requester.fullName?.trim() || '',
        email: requester.email.trim(),
        phone: (requester.phone ?? '').trim(),
      },
      shipmentDetails: {
        ...shipment,
        customer: (shipment.customer ?? '').trim(),
        pickupLocation: (shipment.pickupLocation ?? '').trim(),
        deliveryLocation: (shipment.deliveryLocation ?? '').trim(),
        totalRouteMiles,
      },
    }

    setSubmitting(true)
    try {
      const response = draftToken
        ? await fetch('/api/lane-quotes/draft', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              draftToken,
              lastSavedStep: activeStep,
              submit: true,
              data: payload,
            }),
          })
        : await fetch('/api/lane-quotes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          })

      if (!response.ok) {
        throw new Error('Failed to submit quote request.')
      }

      if (draftToken) {
        setDraftToken(null)
        const url = new URL(window.location.href)
        url.searchParams.delete('draft')
        window.history.replaceState({}, '', url.toString())
      }

      setSubmittedQuote({
        requesterType: requester.requesterType,
        requesterDisplayName,
        requesterEmail: payload.requesterInfo.email,
        requesterPhone: payload.requesterInfo.phone,
        preferredContactMethod: requester.preferredContactMethod ?? 'Email',
        customer: payload.shipmentDetails.customer,
        pickupLocation: payload.shipmentDetails.pickupLocation,
        deliveryLocation: payload.shipmentDetails.deliveryLocation,
        pickupDate: shipment.pickupDate ?? '',
        deliveryDate: shipment.deliveryDate ?? '',
        loadedMiles: parsedLoadedMiles,
        deadheadMiles: parsedDeadheadMiles,
        totalRouteMiles,
        stops: parsedStops,
        commodity: resolvedCommodity,
        weightLbs: parsedWeight,
        specialHandling: shipment.specialHandling ?? 'None (Standard Dry Van)',
        serviceType: createDto.serviceType,
        equipmentSummary: buildEquipmentSummary(),
        note,
      })
    } catch {
      setSubmitError(
        'Unable to submit your quote request right now. Please try again or call our dispatch team directly.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  const { createDtoErrors } = laneQuoteStore
  const hasRequesterErrors = Boolean(
    createDtoErrors.companyName?.length ||
    createDtoErrors.contactName?.length ||
    createDtoErrors.fullName?.length ||
    createDtoErrors.email?.length ||
    createDtoErrors.phone?.length,
  )
  const hasShipmentErrors = Boolean(
    createDtoErrors.customer?.length ||
    createDtoErrors.pickupLocation?.length ||
    createDtoErrors.deliveryLocation?.length ||
    createDtoErrors.pickupDate?.length ||
    createDtoErrors.deliveryDate?.length ||
    createDtoErrors.stops?.length ||
    createDtoErrors.loadedMiles?.length ||
    createDtoErrors.deadheadMiles?.length ||
    createDtoErrors.commodityPreset?.length ||
    createDtoErrors.customCommodity?.length ||
    createDtoErrors.weightLbs?.length,
  )

  const stepperSteps: VerticalStepperStep[] = [
    {
      id: 'requester-info',
      title: '1. Requester Information',
      description: 'Choose Company or Person and provide your contact details',
      hasError: hasRequesterErrors,
      content: <FormBuilder structure={withoutFieldsetHeaders(laneQuoteRequesterFormStructure)} />,
    },
    {
      id: 'shipment-details',
      title: '2. Shipment & Route Details',
      description: 'Customer, pickup/delivery locations, dates, mileage, and commodity',
      hasError: hasShipmentErrors,
      content: (
        <FormBuilder
          structure={withoutFieldsetHeaders({
            ...laneQuoteShipmentFormStructure,
            fieldsets: [laneQuoteShipmentFormStructure.fieldsets[0]],
          })}
        />
      ),
    },
    {
      id: 'service-type',
      title: '3. Service Type',
      description: 'Select Dry Van FTL, Intermodal Drayage, Dedicated Fleet, or Partner 3PL',
      hasError: Boolean(createDtoErrors.serviceType?.length),
      content: (
        <FormBuilder
          structure={withoutFieldsetHeaders({
            ...laneQuoteShipmentFormStructure,
            fieldsets: [laneQuoteShipmentFormStructure.fieldsets[1]],
          })}
        />
      ),
    },
  ]

  if (submittedQuote) {
    return (
      <SubmissionConfirmation
        title="Quote Request Submitted"
        message={
          <>
            Thank you,{' '}
            <strong className="font-semibold text-navy dark:text-white">
              {submittedQuote.requesterDisplayName}
            </strong>
            . A summary of your freight quote request has been sent to{' '}
            <strong className="font-semibold text-navy dark:text-white">
              {submittedQuote.requesterEmail}
            </strong>
            . Our admin &amp; dispatch team will review your request and follow up via{' '}
            {submittedQuote.preferredContactMethod}.
          </>
        }
      />
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center max-w-[780px] mx-auto mb-10">
        <span className="block text-xs font-extrabold tracking-[0.14em] uppercase text-sky-600 dark:text-sky-400 mb-2">
          DIGITAL DISPATCH TOOLS
        </span>
        <h1 className="text-3xl font-extrabold text-navy dark:text-white mb-3">Get a Quote</h1>
        <p className="text-slate-600 dark:text-slate-300">
          Provide your contact details, lane parameters, and equipment specifications to submit a
          freight quote request. Our admin team will review and follow up with your custom rate.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {loadingDraft && (
          <p className="text-sm text-slate-600 dark:text-slate-300">Loading your saved draft...</p>
        )}

        {draftNotice && (
          <div
            role="status"
            className="rounded-md border border-sky-600/30 bg-sky-50 px-4 py-3 text-sm text-sky-900 dark:bg-sky-950/40 dark:text-sky-200"
          >
            {draftNotice}
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_320px] items-start">
          <div className="min-w-0">
            <VerticalStepper
              steps={stepperSteps}
              activeStep={activeStep}
              onStepChange={setActiveStep}
              onNext={handleStepNext}
              secondaryAction={
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSaveDraft}
                  disabled={savingDraft || submitting}
                  className="gap-1.5 cursor-pointer border-slate-300 bg-white text-slate-700 hover:border-sky-500 hover:bg-sky-50 hover:text-sky-700 dark:border-white/20 dark:bg-transparent dark:text-slate-200 dark:hover:border-sky-400 dark:hover:bg-sky-950/60 dark:hover:text-sky-300 transition-colors"
                >
                  <Bookmark className="h-4 w-4" />
                  {savingDraft ? 'Saving Draft...' : 'Save as Draft'}
                </Button>
              }
              submitButton={
                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={submitting}>
                  {submitting ? 'Submitting Request...' : 'Submit Freight Quote Request'}
                </Button>
              }
            />
          </div>

          <RouteSummary
            nearestTerminal={nearestTerminal}
            deadheadMiles={createDto.shipmentDetails?.deadheadMiles}
            loadedMiles={createDto.shipmentDetails?.loadedMiles}
            stopsCount={stopsCount}
            calculating={calculatingRoute}
            loadedMilesError={createDtoErrors.loadedMiles?.[0]}
            deadheadMilesError={createDtoErrors.deadheadMiles?.[0]}
          />
        </div>

        {submitError && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {submitError}
          </p>
        )}
      </form>
    </div>
  )
}
