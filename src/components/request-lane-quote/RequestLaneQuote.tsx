'use client'

import React, { useEffect, useState } from 'react'
import { Bookmark, CheckCircle2 } from 'lucide-react'
import { FormBuilder, FormStructure } from '@/components/shared/form-builder'
import { VerticalStepper, VerticalStepperStep } from '@/components/shared/VerticalStepper'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useDedicatedEquipmentFormStructure } from '@/hooks/forms/useDedicatedEquipmentFormStructure'
import { useDrayageEquipmentFormStructure } from '@/hooks/forms/useDrayageEquipmentFormStructure'
import { useDryVanEquipmentFormStructure } from '@/hooks/forms/useDryVanEquipmentFormStructure'
import { useLaneQuoteRequesterFormStructure } from '@/hooks/forms/useLaneQuoteRequesterFormStructure'
import { useLaneQuoteShipmentFormStructure } from '@/hooks/forms/useLaneQuoteShipmentFormStructure'
import { usePartner3plEquipmentFormStructure } from '@/hooks/forms/usePartner3plEquipmentFormStructure'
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
  const { createDto, setErrors } = laneQuoteStore

  const { laneQuoteRequesterFormStructure } = useLaneQuoteRequesterFormStructure({
    laneQuoteStore,
  })
  const { laneQuoteShipmentFormStructure } = useLaneQuoteShipmentFormStructure({ laneQuoteStore })
  const { dryVanEquipmentFormStructure } = useDryVanEquipmentFormStructure({ laneQuoteStore })
  const { drayageEquipmentFormStructure } = useDrayageEquipmentFormStructure({ laneQuoteStore })
  const { dedicatedEquipmentFormStructure } = useDedicatedEquipmentFormStructure({ laneQuoteStore })
  const { partner3plEquipmentFormStructure } = usePartner3plEquipmentFormStructure({
    laneQuoteStore,
  })

  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuoteResult | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [savingDraft, setSavingDraft] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [draftNotice, setDraftNotice] = useState<string | null>(null)
  const [draftToken, setDraftToken] = useState<string | null>(null)
  const [loadingDraft, setLoadingDraft] = useState(false)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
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
          setDraftNotice('Resumed your saved draft. Continue where you left off or save again anytime.')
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

  const activeEquipmentFormStructure = (() => {
    switch (createDto.serviceType) {
      case 'dryvan':
        return dryVanEquipmentFormStructure
      case 'drayage':
        return drayageEquipmentFormStructure
      case 'dedicated':
        return dedicatedEquipmentFormStructure
      case 'partner3pl':
        return partner3plEquipmentFormStructure
    }
  })()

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
    const parsedStops = Math.max(1, Math.round(shipment.stops ?? 1))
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
    {
      id: 'equipment-specs',
      title: '4. Equipment Specifications',
      description: `Configure ${SERVICE_TYPE_LABELS[createDto.serviceType]} details`,
      content: <FormBuilder structure={withoutFieldsetHeaders(activeEquipmentFormStructure)} />,
    },
  ]

  return (
    <div className="space-y-8">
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

        {submitError && (
          <p role="alert" className="text-sm font-medium text-destructive">
            {submitError}
          </p>
        )}
      </form>

      {submittedQuote && (
        <Card className="border-sky-600/40 bg-sky-50/70 dark:bg-sky-950/30" aria-live="polite">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-xl flex items-center gap-2 text-[#0D1624] dark:text-white">
                <CheckCircle2 className="h-5 w-5 text-sky-600 dark:text-sky-400" />
                Quote Request Submitted
              </CardTitle>
              <Badge>{SERVICE_TYPE_LABELS[submittedQuote.serviceType]}</Badge>
            </div>
            <CardDescription>
              Requested by{' '}
              <strong className="text-[#0D1624] dark:text-white">
                {submittedQuote.requesterDisplayName}
              </strong>{' '}
              ({submittedQuote.requesterType === 'company' ? 'Company' : 'Person'}) &bull;{' '}
              {submittedQuote.requesterEmail} &bull; {submittedQuote.requesterPhone}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-slate-700 dark:text-slate-300">
            <p className="font-medium text-[#0D1624] dark:text-white">
              Your lane and equipment details have been sent to the ASHDEL admin team. We will
              review your request and follow up via {submittedQuote.preferredContactMethod} with your
              custom rate.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-lg bg-white/80 dark:bg-[#0D1624]/60 p-3.5 border border-slate-200 dark:border-white/10">
              <div>
                <span className="block text-xs text-slate-500">Customer &amp; Route</span>
                <strong className="text-[#0D1624] dark:text-white">
                  {submittedQuote.customer}
                </strong>
                <span className="block text-xs text-slate-500">
                  {submittedQuote.pickupLocation} &rarr; {submittedQuote.deliveryLocation} (
                  {submittedQuote.pickupDate} to {submittedQuote.deliveryDate})
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500">Total Route Miles</span>
                <strong className="text-[#0D1624] dark:text-white">
                  {submittedQuote.totalRouteMiles.toLocaleString()} mi
                </strong>
                <span className="block text-xs text-slate-500">
                  ({submittedQuote.loadedMiles} loaded + {submittedQuote.deadheadMiles} DH)
                </span>
              </div>
              <div>
                <span className="block text-xs text-slate-500">Stops &amp; Weight</span>
                <strong className="text-[#0D1624] dark:text-white">
                  {submittedQuote.stops} stop{submittedQuote.stops > 1 ? 's' : ''} &bull;{' '}
                  {submittedQuote.weightLbs.toLocaleString()} lbs
                </strong>
              </div>
              <div>
                <span className="block text-xs text-slate-500">Commodity &amp; Handling</span>
                <strong className="text-[#0D1624] dark:text-white">
                  {submittedQuote.commodity}
                </strong>
                <span className="block text-xs text-slate-500">
                  {submittedQuote.specialHandling}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              {submittedQuote.equipmentSummary.map((item) => (
                <div
                  key={item.label}
                  className="rounded-md bg-white/60 dark:bg-white/5 px-3 py-2 border border-slate-200/80 dark:border-white/10"
                >
                  <span className="block text-slate-500">{item.label}</span>
                  <strong className="text-[#0D1624] dark:text-white">{item.value}</strong>
                </div>
              ))}
            </div>

            <p>{submittedQuote.note}</p>
            <p>
              Need immediate assistance? Business Development: <strong>(708) 439-8493</strong> or
              Operations: <strong>(708) 949-1026</strong>.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
