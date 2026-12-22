import type { DriverApplication } from '@/payload-types'

export type DriverPreferredTerminal = DriverApplication['preferredTerminal']
export type DriverCdlExperience = DriverApplication['cdlExperience']
export type DriverPrimaryEndorsement = DriverApplication['primaryEndorsement']
export type DriverCleanMvr = DriverApplication['cleanMvrLast3Years']
export type DriverPreferredDivision = DriverApplication['preferredDivision']
export type DriverEmploymentType = DriverApplication['employmentType']

export type DriverApplicationDto = Omit<DriverApplication, 'id' | 'createdAt' | 'updatedAt'>
export type DriverApplicationDtoErrors = Record<string, string[] | undefined>

export const PREFERRED_TERMINAL_OPTIONS: ReadonlyArray<{
  label: string
  value: DriverPreferredTerminal
}> = [
  { label: 'Orland Park, IL', value: 'Orland Park, IL' },
  { label: 'Houston, TX', value: 'Houston, TX' },
  { label: 'OTR / Flexible', value: 'OTR / Flexible' },
]

export const CDL_EXPERIENCE_OPTIONS: ReadonlyArray<{
  label: string
  value: DriverCdlExperience
}> = [
  { label: '1–2 years CDL-A', value: '1-2 years CDL-A' },
  { label: '2+ years CDL-A', value: '2+ years CDL-A' },
  { label: '5+ years CDL-A', value: '5+ years CDL-A' },
  { label: '10+ years CDL-A', value: '10+ years CDL-A' },
]

export const PRIMARY_ENDORSEMENT_OPTIONS: ReadonlyArray<{
  label: string
  value: DriverPrimaryEndorsement
}> = [
  { label: 'Standard CDL-A', value: 'Standard CDL-A' },
  { label: 'TWIC Card', value: 'TWIC Card' },
  { label: 'Hazmat (H/X)', value: 'Hazmat (H/X)' },
  { label: 'Tanker (N/T)', value: 'Tanker (N/T)' },
  { label: 'Doubles/Triples (T)', value: 'Doubles/Triples (T)' },
]

export const CLEAN_MVR_OPTIONS: ReadonlyArray<{
  label: string
  value: DriverCleanMvr
}> = [
  { label: 'Yes — Clean MVR', value: 'Yes' },
  { label: 'No — Incidents in Last 3 Years', value: 'No' },
]

export const PREFERRED_DIVISION_OPTIONS: ReadonlyArray<{
  label: string
  value: DriverPreferredDivision
}> = [
  { label: "53' Dry Van FTL", value: "53' Dry Van FTL" },
  { label: 'Intermodal Rail Drayage', value: 'Intermodal Rail Drayage' },
  { label: 'Dedicated Contract Fleet', value: 'Dedicated Contract Fleet' },
]

export const EMPLOYMENT_TYPE_OPTIONS: ReadonlyArray<{
  label: string
  value: DriverEmploymentType
}> = [
  { label: 'Company Driver (W-2)', value: 'Company Driver (W-2)' },
  { label: 'Owner-Operator', value: 'Owner-Operator' },
]
