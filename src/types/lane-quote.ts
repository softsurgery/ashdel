import type { LaneQuote } from '@/payload-types'

export type LaneQuoteServiceType = LaneQuote['serviceType']
export type LaneQuoteRequesterType = LaneQuote['requesterInfo']['requesterType']
export type LaneQuoteDto = Omit<
  LaneQuote,
  'id' | 'createdAt' | 'updatedAt' | 'status' | 'draftToken' | 'lastSavedStep'
>
export type LaneQuoteDtoErrors = Record<string, string[] | undefined>

export const SERVICE_TYPE_LABELS: Record<LaneQuoteServiceType, string> = {
  dryvan: "53' Dry Van Full Truckload (FTL)",
  drayage: "53' Intermodal Rail Ramp Drayage (UIIA)",
  dedicated: 'Dedicated Contract Fleet (2,500+ mi/wk)',
  partner3pl: 'Partner 3PL / Overflow Brokerage',
}

export const COMMODITY_PRESETS: ReadonlyArray<
  NonNullable<NonNullable<LaneQuote['shipmentDetails']>['commodityPreset']>
> = [
  'Retail & Consumer Goods',
  'Palletized General Freight',
  'Corrugated Packaging & Paper',
  'Intermodal Containerized Freight',
  'Industrial & Construction Materials',
  'Municipal / Public Works Supply',
  'Other',
]

export const SPECIAL_HANDLING_OPTIONS: ReadonlyArray<
  NonNullable<NonNullable<LaneQuote['shipmentDetails']>['specialHandling']>
> = [
  'None (Standard Dry Van)',
  'Drop-and-Hook Pool',
  'Liftgate Required',
  'TWIC Escort / Port Access',
  'JIT / Strict Appointment Window',
  'Hazmat / Placarded',
  'Team / Expedited',
]
