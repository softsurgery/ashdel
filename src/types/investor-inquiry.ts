import type { InvestorInquiry } from '@/payload-types'

export type InvestorEquipmentType = InvestorInquiry['equipmentType']
export type InvestorFleetAge = InvestorInquiry['fleetAge']
export type InvestorTrailerOwnership = InvestorInquiry['trailerOwnership']
export type InvestorAuthorityStatus = InvestorInquiry['authorityStatus']
export type InvestorPartnershipModel = InvestorInquiry['partnershipModel']
export type InvestorPreferredDivision = InvestorInquiry['preferredDivision']
export type InvestorPreferredRegion = InvestorInquiry['preferredRegion']
export type InvestorAvailabilityTimeline = InvestorInquiry['availabilityTimeline']

export type InvestorInquiryDto = Omit<InvestorInquiry, 'id' | 'createdAt' | 'updatedAt'>
export type InvestorInquiryDtoErrors = Record<string, string[] | undefined>

export const EQUIPMENT_TYPE_OPTIONS: ReadonlyArray<{
  label: string
  value: InvestorEquipmentType
}> = [
  { label: 'Class 8 Sleeper Tractor', value: 'Class 8 Sleeper Tractor' },
  { label: 'Day Cab Tractor', value: 'Day Cab Tractor' },
  { label: 'Box Truck / Straight Truck', value: 'Box Truck / Straight Truck' },
  { label: 'Mixed Fleet (Sleeper + Day Cab)', value: 'Mixed Fleet (Sleeper + Day Cab)' },
]

export const FLEET_AGE_OPTIONS: ReadonlyArray<{
  label: string
  value: InvestorFleetAge
}> = [
  { label: '2023 or Newer', value: '2023 or Newer' },
  { label: '2020 - 2022', value: '2020 - 2022' },
  { label: '2017 - 2019', value: '2017 - 2019' },
  { label: 'Mixed Model Years', value: 'Mixed Model Years' },
]

export const TRAILER_OWNERSHIP_OPTIONS: ReadonlyArray<{
  label: string
  value: InvestorTrailerOwnership
}> = [
  { label: 'Power-Only (No Trailers)', value: 'Power-Only (No Trailers)' },
  { label: '53ft Dry Van Trailers', value: '53ft Dry Van Trailers' },
  { label: 'Reefer Trailers', value: 'Reefer Trailers' },
  { label: 'Flatbed / Step-Deck', value: 'Flatbed / Step-Deck' },
  { label: 'Intermodal Chassis', value: 'Intermodal Chassis' },
]

export const AUTHORITY_STATUS_OPTIONS: ReadonlyArray<{
  label: string
  value: InvestorAuthorityStatus
}> = [
  { label: 'Own MC/DOT Authority + Drivers', value: 'Own MC/DOT Authority + Drivers' },
  {
    label: 'Own Trucks Only — Need ASHDEL Drivers & Authority',
    value: 'Own Trucks Only — Need ASHDEL Drivers & Authority',
  },
  {
    label: 'Lease-On Under ASHDEL Authority (With Drivers)',
    value: 'Lease-On Under ASHDEL Authority (With Drivers)',
  },
  {
    label: 'Passive Fleet Investor — Turnkey Management',
    value: 'Passive Fleet Investor — Turnkey Management',
  },
]

export const PARTNERSHIP_MODEL_OPTIONS: ReadonlyArray<{
  label: string
  value: InvestorPartnershipModel
}> = [
  { label: 'Dedicated Lane Placement', value: 'Dedicated Lane Placement' },
  { label: 'Full Fleet Dispatch & Management', value: 'Full Fleet Dispatch & Management' },
  {
    label: 'Drop-and-Hook / Trailer Pool Program',
    value: 'Drop-and-Hook / Trailer Pool Program',
  },
  { label: 'Intermodal Rail Ramp Drayage', value: 'Intermodal Rail Ramp Drayage' },
  { label: 'Revenue-Share / Turnkey Lease-On', value: 'Revenue-Share / Turnkey Lease-On' },
]

export const INVESTOR_DIVISION_OPTIONS: ReadonlyArray<{
  label: string
  value: InvestorPreferredDivision
}> = [
  { label: "53' Dry Van FTL", value: "53' Dry Van FTL" },
  { label: 'Intermodal Rail Drayage', value: 'Intermodal Rail Drayage' },
  { label: 'Dedicated Contract Fleet', value: 'Dedicated Contract Fleet' },
  { label: 'Flexible / Highest Yield', value: 'Flexible / Highest Yield' },
]

export const OPERATING_REGION_OPTIONS: ReadonlyArray<{
  label: string
  value: InvestorPreferredRegion
}> = [
  {
    label: 'Midwest (Chicago / Orland Park, IL)',
    value: 'Midwest (Chicago / Orland Park, IL)',
  },
  { label: 'Gulf Coast (Houston, TX)', value: 'Gulf Coast (Houston, TX)' },
  { label: 'Midwest <-> Texas Corridor', value: 'Midwest <-> Texas Corridor' },
  { label: '48-State OTR', value: '48-State OTR' },
]

export const AVAILABILITY_TIMELINE_OPTIONS: ReadonlyArray<{
  label: string
  value: InvestorAvailabilityTimeline
}> = [
  { label: 'Immediate (Ready Now)', value: 'Immediate (Ready Now)' },
  { label: 'Within 30 Days', value: 'Within 30 Days' },
  { label: '1-3 Months', value: '1-3 Months' },
  { label: '3+ Months / Planning Phase', value: '3+ Months / Planning Phase' },
]
