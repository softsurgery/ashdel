import {
  CustomFieldProps,
  EmailFieldProps,
  Field,
  FieldVariant,
  FormStructure,
  NumberFieldProps,
  SelectFieldProps,
  TextareaFieldProps,
  TextFieldProps,
} from '@/components/shared/form-builder'
import { Input } from '@/components/ui/input'
import { InvestorInquiryStore } from '@/hooks/stores/useInvestorInquiryStore'
import { US_STATES } from '@/lib/us-states'
import {
  AUTHORITY_STATUS_OPTIONS,
  AVAILABILITY_TIMELINE_OPTIONS,
  EQUIPMENT_TYPE_OPTIONS,
  FLEET_AGE_OPTIONS,
  FUNDING_TIMELINE_OPTIONS,
  INVESTMENT_AMOUNT_OPTIONS,
  INVESTMENT_EXPERIENCE_OPTIONS,
  INVESTMENT_HORIZON_OPTIONS,
  INVESTMENT_STRUCTURE_OPTIONS,
  INVESTOR_DIVISION_OPTIONS,
  InvestorAuthorityStatus,
  InvestorAvailabilityTimeline,
  InvestorEquipmentType,
  InvestorFleetAge,
  InvestorPartnershipModel,
  InvestorPreferredDivision,
  InvestorPreferredRegion,
  InvestorTrailerOwnership,
  OPERATING_REGION_OPTIONS,
  PARTNERSHIP_MODEL_OPTIONS,
  TRAILER_OWNERSHIP_OPTIONS,
} from '@/types/investor-inquiry'

interface InvestorInquiryFormStructureProps {
  investorInquiryStore: InvestorInquiryStore
  hasHomeBase?: boolean
  onHasHomeBaseChange?: (checked: boolean) => void
}

export const useInvestorInquiryFormStructure = ({
  investorInquiryStore,
  hasHomeBase = false,
  onHasHomeBaseChange,
}: InvestorInquiryFormStructureProps) => {
  const { createDto, createDtoErrors, setNested } = investorInquiryStore

  const fullNameField: Field<TextFieldProps> = {
    id: 'investor-name',
    label: 'Full Name',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'Your full name',
    error: createDtoErrors?.fullName?.[0],
    props: {
      value: createDto.fullName,
      onChange: (value) => {
        setNested('createDto.fullName', value)
        setNested('createDtoErrors.fullName', [])
      },
    },
  }

  const companyNameField: Field<TextFieldProps> = {
    id: 'investor-company',
    label: 'Company / Fleet Entity Name',
    variant: FieldVariant.TEXT,
    placeholder: 'e.g., Horizon Fleet Holdings LLC (Optional)',
    error: createDtoErrors?.companyName?.[0],
    props: {
      value: createDto.companyName,
      onChange: (value) => {
        setNested('createDto.companyName', value)
        setNested('createDtoErrors.companyName', [])
      },
    },
  }

  const emailField: Field<EmailFieldProps> = {
    id: 'investor-email',
    label: 'Email Address',
    variant: FieldVariant.EMAIL,
    required: true,
    placeholder: 'partner@company.com',
    error: createDtoErrors?.email?.[0],
    props: {
      value: createDto.email,
      onChange: (value) => {
        setNested('createDto.email', value)
        setNested('createDtoErrors.email', [])
      },
    },
  }

  const phoneField: Field<TextFieldProps> = {
    id: 'investor-phone',
    label: 'Phone Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: '(708) 555-0199',
    error: createDtoErrors?.phone?.[0],
    props: {
      value: createDto.phone,
      onChange: (value) => {
        setNested('createDto.phone', value)
        setNested('createDtoErrors.phone', [])
      },
    },
  }

  const hasHomeBaseField: Field<SelectFieldProps> = {
    id: 'investor-has-home-base',
    label: 'Do you currently have a fleet?',
    variant: FieldVariant.SELECT,
    required: false,
    placeholder: 'Select Yes or No',
    props: {
      value: hasHomeBase ? 'yes' : 'no',
      options: [
        { label: 'Yes', value: 'yes' },
        { label: 'No', value: 'no' },
      ],
      onValueChange: (value) => onHasHomeBaseChange?.(value === 'yes'),
    },
  }

  const cityStateField: Field<SelectFieldProps> = {
    id: 'investor-city-state',
    label: 'Fleet Home Base (State)',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select state',
    error: createDtoErrors?.cityState?.[0],
    props: {
      value: createDto.cityState || undefined,
      options: US_STATES,
      onValueChange: (value) => {
        setNested('createDto.cityState', value)
        setNested('createDtoErrors.cityState', [])
      },
    },
  }

  const truckCountField: Field<NumberFieldProps> = {
    id: 'investor-truck-count',
    label: 'Number of Trucks Owned',
    variant: FieldVariant.NUMBER,
    required: true,
    placeholder: 'e.g., 3',
    error: createDtoErrors?.truckCount?.[0],
    props: {
      value: createDto.truckCount,
      min: 1,
      max: 500,
      step: 1,
      onChange: (value) => {
        setNested('createDto.truckCount', value)
        setNested('createDtoErrors.truckCount', [])
      },
    },
  }

  const equipmentTypeField: Field<SelectFieldProps> = {
    id: 'investor-equipment-type',
    label: 'Primary Equipment Type',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select power unit type',
    error: createDtoErrors?.equipmentType?.[0],
    props: {
      value: createDto.equipmentType || undefined,
      options: [...EQUIPMENT_TYPE_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.equipmentType', value as InvestorEquipmentType)
        setNested('createDtoErrors.equipmentType', [])
      },
    },
  }

  const fleetAgeField: Field<SelectFieldProps> = {
    id: 'investor-fleet-age',
    label: 'Fleet Model Year',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select model year range',
    error: createDtoErrors?.fleetAge?.[0],
    props: {
      value: createDto.fleetAge || undefined,
      options: [...FLEET_AGE_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.fleetAge', value as InvestorFleetAge)
        setNested('createDtoErrors.fleetAge', [])
      },
    },
  }

  const trailerOwnershipField: Field<SelectFieldProps> = {
    id: 'investor-trailer-ownership',
    label: 'Trailer Ownership',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select trailer status',
    error: createDtoErrors?.trailerOwnership?.[0],
    props: {
      value: createDto.trailerOwnership || undefined,
      options: [...TRAILER_OWNERSHIP_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.trailerOwnership', value as InvestorTrailerOwnership)
        setNested('createDtoErrors.trailerOwnership', [])
      },
    },
  }

  const trailerCountField: Field<NumberFieldProps> = {
    id: 'investor-trailer-count',
    label: 'Number of Trailers (If Applicable)',
    variant: FieldVariant.NUMBER,
    placeholder: '0',
    error: createDtoErrors?.trailerCount?.[0],
    props: {
      value: createDto.trailerCount,
      min: 0,
      max: 500,
      step: 1,
      onChange: (value) => {
        setNested('createDto.trailerCount', value)
        setNested('createDtoErrors.trailerCount', [])
      },
    },
  }

  const authorityStatusField: Field<SelectFieldProps> = {
    id: 'investor-authority-status',
    label: 'Operating Authority & Driver Status',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'How are your trucks currently operated?',
    error: createDtoErrors?.authorityStatus?.[0],
    props: {
      value: createDto.authorityStatus || undefined,
      options: [...AUTHORITY_STATUS_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.authorityStatus', value as InvestorAuthorityStatus)
        setNested('createDtoErrors.authorityStatus', [])
      },
    },
  }

  const partnershipModelField: Field<SelectFieldProps> = {
    id: 'investor-partnership-model',
    label: 'Preferred Opportunity Model',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select partnership model',
    error: createDtoErrors?.partnershipModel?.[0],
    props: {
      value: createDto.partnershipModel || undefined,
      options: [...PARTNERSHIP_MODEL_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.partnershipModel', value as InvestorPartnershipModel)
        setNested('createDtoErrors.partnershipModel', [])
      },
    },
  }

  const preferredDivisionField: Field<SelectFieldProps> = {
    id: 'investor-preferred-division',
    label: 'Preferred Freight Division',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select freight division',
    error: createDtoErrors?.preferredDivision?.[0],
    props: {
      value: createDto.preferredDivision || undefined,
      options: [...INVESTOR_DIVISION_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.preferredDivision', value as InvestorPreferredDivision)
        setNested('createDtoErrors.preferredDivision', [])
      },
    },
  }

  const preferredRegionField: Field<SelectFieldProps> = {
    id: 'investor-preferred-region',
    label: 'Preferred Operating Region',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select operating region',
    error: createDtoErrors?.preferredRegion?.[0],
    props: {
      value: createDto.preferredRegion || undefined,
      options: [...OPERATING_REGION_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.preferredRegion', value as InvestorPreferredRegion)
        setNested('createDtoErrors.preferredRegion', [])
      },
    },
  }

  const availabilityTimelineField: Field<SelectFieldProps> = {
    id: 'investor-availability',
    label: 'Deployment Timeline',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'When can trucks start?',
    error: createDtoErrors?.availabilityTimeline?.[0],
    props: {
      value: createDto.availabilityTimeline || undefined,
      options: [...AVAILABILITY_TIMELINE_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.availabilityTimeline', value as InvestorAvailabilityTimeline)
        setNested('createDtoErrors.availabilityTimeline', [])
      },
    },
  }

  const targetWeeklyGrossField: Field<CustomFieldProps> = {
    id: 'investor-target-gross',
    label: 'Target Weekly Gross / Truck (Optional)',
    variant: FieldVariant.CUSTOM,
    error: createDtoErrors?.targetWeeklyGross?.[0],
    props: {
      includeLabel: true,
      children: (
        <div className="relative">
          <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
            $
          </span>
          <Input
            id="investor-target-gross"
            type="number"
            inputMode="decimal"
            min={0}
            className="pl-7"
            placeholder="e.g., 6500"
            value={createDto.targetWeeklyGross ?? ''}
            onChange={(e) => {
              const sanitized = e.target.value.replace(/[^0-9.]/g, '')
              setNested('createDto.targetWeeklyGross', sanitized)
              setNested('createDtoErrors.targetWeeklyGross', [])
            }}
          />
        </div>
      ),
    },
  }

  const investmentAmountField: Field<SelectFieldProps> = {
    id: 'investor-amount',
    label: 'Estimated Investment Amount',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select investment range',
    error: createDtoErrors?.investmentAmount?.[0],
    props: {
      value: createDto.investmentAmount || undefined,
      options: [...INVESTMENT_AMOUNT_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.investmentAmount', value)
        setNested('createDtoErrors.investmentAmount', [])
      },
    },
  }

  const investmentStructureField: Field<SelectFieldProps> = {
    id: 'investor-structure',
    label: 'Preferred Investment Structure',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select investment structure',
    error: createDtoErrors?.investmentStructure?.[0],
    props: {
      value: createDto.investmentStructure || undefined,
      options: [...INVESTMENT_STRUCTURE_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.investmentStructure', value)
        setNested('createDtoErrors.investmentStructure', [])
      },
    },
  }

  const investmentHorizonField: Field<SelectFieldProps> = {
    id: 'investor-horizon',
    label: 'Target Investment Horizon',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select investment horizon',
    error: createDtoErrors?.investmentHorizon?.[0],
    props: {
      value: createDto.investmentHorizon || undefined,
      options: [...INVESTMENT_HORIZON_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.investmentHorizon', value)
        setNested('createDtoErrors.investmentHorizon', [])
      },
    },
  }

  const fundingTimelineField: Field<SelectFieldProps> = {
    id: 'investor-funding-timeline',
    label: 'Target Funding Timeline',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select funding timeline',
    error: createDtoErrors?.fundingTimeline?.[0],
    props: {
      value: createDto.fundingTimeline || undefined,
      options: [...FUNDING_TIMELINE_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.fundingTimeline', value)
        setNested('createDtoErrors.fundingTimeline', [])
      },
    },
  }

  const investmentExperienceField: Field<SelectFieldProps> = {
    id: 'investor-experience',
    label: 'Prior Logistics / Fleet Investment Experience (Optional)',
    variant: FieldVariant.SELECT,
    required: false,
    placeholder: 'Select experience level',
    error: createDtoErrors?.investmentExperience?.[0],
    props: {
      value: createDto.investmentExperience || undefined,
      options: [...INVESTMENT_EXPERIENCE_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.investmentExperience', value)
        setNested('createDtoErrors.investmentExperience', [])
      },
    },
  }

  const additionalNotesField: Field<TextareaFieldProps> = {
    id: 'investor-notes',
    label: 'Fleet Specifications, Insurance / ELD Status & Questions (Optional)',
    variant: FieldVariant.TEXTAREA,
    placeholder:
      'Share truck makes/models, active insurance or ELD provider, preferred lanes, or specific investment goals...',
    props: {
      value: createDto.additionalNotes ?? '',
      onChange: (value) => {
        setNested('createDto.additionalNotes', value)
      },
    },
  }

  const investorInquiryFormStructure: FormStructure = {
    fieldsets: [
      {
        title: '1. Contact & Entity Information',
        includeHeader: true,
        rows: [
          { fields: [fullNameField, companyNameField] },
          { fields: [emailField, phoneField] },
          {
            fields: hasHomeBase ? [hasHomeBaseField, cityStateField] : [hasHomeBaseField],
          },
        ],
      },
      {
        title: '2. Fleet & Equipment Assets',
        description: 'Tell us about the trucks and trailers you currently own or are deploying.',
        includeHeader: true,
        rows: [
          { fields: [truckCountField, equipmentTypeField, fleetAgeField] },
          { fields: [trailerOwnershipField, trailerCountField, authorityStatusField] },
        ],
      },
      {
        title: '3. Opportunity & Operations Preferences',
        description:
          'Select how you want ASHDEL LLC to place and manage your equipment for consistent freight.',
        includeHeader: true,
        rows: [
          { fields: [partnershipModelField, preferredDivisionField, preferredRegionField] },
          { fields: [availabilityTimelineField, targetWeeklyGrossField] },
          { fields: [additionalNotesField] },
        ],
      },
      {
        title: '2. Capital Investment Details',
        description: 'Tell us about your investment goals for ASHDEL LLC fleet operations.',
        includeHeader: true,
        rows: [
          { fields: [investmentAmountField, investmentStructureField] },
          { fields: [investmentHorizonField, fundingTimelineField, investmentExperienceField] },
        ],
      },
    ],
  }

  return {
    investorInquiryFormStructure,
  }
}
