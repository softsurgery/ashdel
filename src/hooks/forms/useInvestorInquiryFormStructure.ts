import {
  EmailFieldProps,
  Field,
  FieldVariant,
  FormStructure,
  NumberFieldProps,
  SelectFieldProps,
  TextareaFieldProps,
  TextFieldProps,
} from '@/components/shared/form-builder'
import { InvestorInquiryStore } from '@/hooks/stores/useInvestorInquiryStore'
import {
  AUTHORITY_STATUS_OPTIONS,
  AVAILABILITY_TIMELINE_OPTIONS,
  EQUIPMENT_TYPE_OPTIONS,
  FLEET_AGE_OPTIONS,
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
}

export const useInvestorInquiryFormStructure = ({
  investorInquiryStore,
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

  const cityStateField: Field<TextFieldProps> = {
    id: 'investor-city-state',
    label: 'Fleet Home Base (City & State)',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Chicago, IL or Houston, TX',
    error: createDtoErrors?.cityState?.[0],
    props: {
      value: createDto.cityState,
      onChange: (value) => {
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

  const targetWeeklyGrossField: Field<TextFieldProps> = {
    id: 'investor-target-gross',
    label: 'Target Weekly Gross / Truck (Optional)',
    variant: FieldVariant.TEXT,
    placeholder: 'e.g., $6,500+ / week or Open to contract rates',
    error: createDtoErrors?.targetWeeklyGross?.[0],
    props: {
      value: createDto.targetWeeklyGross,
      onChange: (value) => {
        setNested('createDto.targetWeeklyGross', value)
        setNested('createDtoErrors.targetWeeklyGross', [])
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
          { fields: [fullNameField, companyNameField, emailField] },
          { fields: [phoneField, cityStateField] },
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
    ],
  }

  return {
    investorInquiryFormStructure,
  }
}
