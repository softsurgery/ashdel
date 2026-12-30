import { format } from 'date-fns'
import { CvUploadField } from '@/components/careers/CvUploadField'
import { LocationAutocomplete } from '@/components/shared/form-builder/components/LocationAutocomplete'
import { US_STATES } from '@/lib/us-states'
import {
  CustomFieldProps,
  DateFieldProps,
  EmailFieldProps,
  Field,
  FieldVariant,
  FormStructure,
  SelectFieldProps,
  TextareaFieldProps,
  TextFieldProps,
} from '@/components/shared/form-builder'
import { DriverApplicationStore } from '@/hooks/stores/useDriverApplicationStore'
import {
  CDL_EXPERIENCE_OPTIONS,
  CLEAN_MVR_OPTIONS,
  DriverCdlExperience,
  DriverCleanMvr,
  DriverEmploymentType,
  DriverPreferredDivision,
  DriverPreferredTerminal,
  DriverPrimaryEndorsement,
  EMPLOYMENT_TYPE_OPTIONS,
  PREFERRED_DIVISION_OPTIONS,
  PREFERRED_TERMINAL_OPTIONS,
  PRIMARY_ENDORSEMENT_OPTIONS,
} from '@/types/driver-application'

interface DriverApplicationFormStructureProps {
  driverApplicationStore: DriverApplicationStore
}

export const useDriverApplicationFormStructure = ({
  driverApplicationStore,
}: DriverApplicationFormStructureProps) => {
  const { createDto, cvFileName, createDtoErrors, set, setNested } = driverApplicationStore

  const fullNameField: Field<TextFieldProps> = {
    id: 'driver-name',
    label: 'Full Name',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'Your full name',
    error: createDtoErrors?.fullName?.[0],
    props: {
      value: createDto.fullName,
      required: true,
      onChange: (value) => {
        setNested('createDto.fullName', value)
        setNested('createDtoErrors.fullName', [])
      },
    },
  }

  const emailField: Field<EmailFieldProps> = {
    id: 'driver-email',
    label: 'Email Address',
    variant: FieldVariant.EMAIL,
    required: true,
    placeholder: 'driver@example.com',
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
    id: 'driver-phone',
    label: 'Phone Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: '(708) 555-0199',
    error: createDtoErrors?.phone?.[0],
    props: {
      value: createDto.phone,
      required: true,
      onChange: (value) => {
        setNested('createDto.phone', value)
        setNested('createDtoErrors.phone', [])
      },
    },
  }

  const cityStateField: Field<CustomFieldProps> = {
    id: 'driver-city-state',
    label: 'Home City & State',
    variant: FieldVariant.CUSTOM,
    required: true,
    error: createDtoErrors?.cityState?.[0],
    props: {
      includeLabel: true,
      children: (
        <LocationAutocomplete
          id="driver-city-state"
          value={createDto.cityState ?? ''}
          placeholder="e.g., Orland Park, IL"
          required
          error={Boolean(createDtoErrors?.cityState?.[0])}
          onChange={(value) => {
            setNested('createDto.cityState', value)
            setNested('createDtoErrors.cityState', [])
          }}
        />
      ),
    },
  }

  const preferredTerminalField: Field<SelectFieldProps> = {
    id: 'driver-terminal',
    label: 'Preferred Dispatch Terminal',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select preferred terminal',
    error: createDtoErrors?.preferredTerminal?.[0],
    props: {
      value: createDto.preferredTerminal || undefined,
      options: [...PREFERRED_TERMINAL_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.preferredTerminal', value as DriverPreferredTerminal)
        setNested('createDtoErrors.preferredTerminal', [])
      },
    },
  }

  const cdlNumberField: Field<TextFieldProps> = {
    id: 'driver-cdl-number',
    label: 'CDL-A License Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., CDL-A1234567',
    error: createDtoErrors?.cdlNumber?.[0],
    props: {
      value: createDto.cdlNumber,
      required: true,
      onChange: (value) => {
        setNested('createDto.cdlNumber', value)
        setNested('createDtoErrors.cdlNumber', [])
      },
    },
  }

  const cdlStateField: Field<SelectFieldProps> = {
    id: 'driver-cdl-state',
    label: 'Issuing State',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select issuing state',
    error: createDtoErrors?.cdlState?.[0],
    props: {
      value: createDto.cdlState,
      options: US_STATES,
      onValueChange: (value) => {
        setNested('createDto.cdlState', value)
        setNested('createDtoErrors.cdlState', [])
      },
    },
  }

  const cdlExperienceField: Field<SelectFieldProps> = {
    id: 'driver-exp',
    label: 'CDL-A Experience',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select CDL-A experience',
    error: createDtoErrors?.cdlExperience?.[0],
    props: {
      value: createDto.cdlExperience || undefined,
      options: [...CDL_EXPERIENCE_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.cdlExperience', value as DriverCdlExperience)
        setNested('createDtoErrors.cdlExperience', [])
      },
    },
  }

  const primaryEndorsementField: Field<SelectFieldProps> = {
    id: 'driver-endorsement',
    label: 'Primary Endorsement',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select primary endorsement',
    error: createDtoErrors?.primaryEndorsement?.[0],
    props: {
      value: createDto.primaryEndorsement || undefined,
      options: [...PRIMARY_ENDORSEMENT_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.primaryEndorsement', value as DriverPrimaryEndorsement)
        setNested('createDtoErrors.primaryEndorsement', [])
      },
    },
  }

  const cleanMvrField: Field<SelectFieldProps> = {
    id: 'driver-clean-mvr',
    label: 'Clean MVR (Last 3 Years)',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select MVR status',
    error: createDtoErrors?.cleanMvrLast3Years?.[0],
    props: {
      value: createDto.cleanMvrLast3Years || undefined,
      options: [...CLEAN_MVR_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.cleanMvrLast3Years', value as DriverCleanMvr)
        setNested('createDtoErrors.cleanMvrLast3Years', [])
      },
    },
  }

  const preferredDivisionField: Field<SelectFieldProps> = {
    id: 'driver-division',
    label: 'Preferred Fleet Division',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select fleet division',
    error: createDtoErrors?.preferredDivision?.[0],
    props: {
      value: createDto.preferredDivision || undefined,
      options: [...PREFERRED_DIVISION_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.preferredDivision', value as DriverPreferredDivision)
        setNested('createDtoErrors.preferredDivision', [])
      },
    },
  }

  const employmentTypeField: Field<SelectFieldProps> = {
    id: 'driver-employment-type',
    label: 'Position Type',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select position type',
    error: createDtoErrors?.employmentType?.[0],
    props: {
      value: createDto.employmentType || undefined,
      options: [...EMPLOYMENT_TYPE_OPTIONS],
      onValueChange: (value) => {
        setNested('createDto.employmentType', value as DriverEmploymentType)
        setNested('createDtoErrors.employmentType', [])
      },
    },
  }

  const today = format(new Date(), 'yyyy-MM-dd')

  const availableStartDateField: Field<DateFieldProps> = {
    id: 'driver-start-date',
    label: 'Earliest Available Start Date',
    variant: FieldVariant.DATE,
    required: true,
    error: createDtoErrors?.availableStartDate?.[0],
    props: {
      value: createDto.availableStartDate,
      min: today,
      required: true,
      onChange: (value) => {
        setNested('createDto.availableStartDate', value)
        setNested('createDtoErrors.availableStartDate', [])
      },
    },
  }

  const cvUploadField: Field<CustomFieldProps> = {
    id: 'driver-cv',
    label: 'CV / Resume',
    variant: FieldVariant.CUSTOM,
    required: false,
    error: createDtoErrors?.cv?.[0],
    props: {
      includeLabel: true,
      children: (
        <CvUploadField
          value={typeof createDto.cv === 'number' ? createDto.cv : null}
          fileName={cvFileName}
          error={createDtoErrors?.cv?.[0]}
          onUploaded={(mediaId, fileName) => {
            setNested('createDto.cv', mediaId)
            set('cvFileName', fileName)
            setNested('createDtoErrors.cv', [])
          }}
          onError={(message) => {
            setNested('createDtoErrors.cv', message ? [message] : [])
          }}
        />
      ),
    },
  }

  const coverNotesField: Field<TextareaFieldProps> = {
    id: 'driver-notes',
    label: 'Additional Notes (Optional)',
    variant: FieldVariant.TEXTAREA,
    required: false,
    placeholder:
      'Share any additional details about your driving history, equipment familiarity, or schedule preferences...',
    props: {
      value: createDto.coverNotes ?? '',
      resizable: false,
      onChange: (value) => {
        setNested('createDto.coverNotes', value)
      },
    },
  }

  const driverApplicationFormStructure: FormStructure = {
    title: '',
    description: '',
    gap: 28,
    fieldsets: [
      {
        includeHeader: true,
        title: {
          value: '1. Applicant & Contact Information',
          className: 'text-sm font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400',
        },
        gap: 16,
        rows: [
          { fields: [fullNameField, emailField, phoneField] },
          { fields: [cityStateField, preferredTerminalField] },
        ],
      },
      {
        includeHeader: true,
        title: {
          value: '2. CDL-A License & Driving Experience',
          className: 'text-sm font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400',
        },
        gap: 16,
        rows: [
          { fields: [cdlNumberField, cdlStateField, cdlExperienceField] },
          { fields: [primaryEndorsementField, cleanMvrField, preferredDivisionField] },
        ],
      },
      {
        includeHeader: true,
        title: {
          value: '3. Availability & CV Upload',
          className: 'text-sm font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400',
        },
        gap: 16,
        rows: [
          { fields: [employmentTypeField, availableStartDateField] },
          { fields: [cvUploadField] },
          { fields: [coverNotesField] },
        ],
      },
    ],
  }

  return { driverApplicationFormStructure }
}
