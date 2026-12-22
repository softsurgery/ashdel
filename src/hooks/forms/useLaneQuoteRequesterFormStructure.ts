import {
  EmailFieldProps,
  Field,
  FieldVariant,
  FormStructure,
  RadioFieldProps,
  SelectFieldProps,
  TextFieldProps,
} from '@/components/shared/form-builder'
import { LaneQuoteStore } from '@/hooks/stores/useLaneQuoteStore'
import type { LaneQuoteRequesterType } from '@/types/lane-quote'

interface LaneQuoteRequesterFormStructureProps {
  laneQuoteStore: LaneQuoteStore
}

export const useLaneQuoteRequesterFormStructure = ({
  laneQuoteStore,
}: LaneQuoteRequesterFormStructureProps) => {
  const { createDto, createDtoErrors, setNested } = laneQuoteStore
  const requester = createDto.requesterInfo

  const requesterTypeField: Field<RadioFieldProps> = {
    id: 'est-requester-type',
    label: 'Requesting As',
    variant: FieldVariant.RADIO,
    required: true,
    error: createDtoErrors?.requesterType?.[0],
    props: {
      value: requester.requesterType,
      spread: 'horizontal',
      options: [
        { label: 'Company', value: 'company' },
        { label: 'Person', value: 'person' },
      ],
      onValueChange: (value) => {
        setNested('createDto.requesterInfo.requesterType', value as LaneQuoteRequesterType)
        setNested('createDtoErrors.requesterType', [])
        setNested('createDtoErrors.companyName', [])
        setNested('createDtoErrors.contactName', [])
        setNested('createDtoErrors.fullName', [])
      },
    },
  }

  const companyNameField: Field<TextFieldProps> = {
    id: 'est-company-name',
    label: 'Company Name',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Acme Logistics LLC',
    error: createDtoErrors?.companyName?.[0],
    props: {
      value: requester.companyName,
      required: requester.requesterType === 'company',
      onChange: (value) => {
        setNested('createDto.requesterInfo.companyName', value)
        setNested('createDtoErrors.companyName', [])
      },
    },
  }

  const contactNameField: Field<TextFieldProps> = {
    id: 'est-contact-name',
    label: 'Contact Person Name',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Jane Doe',
    error: createDtoErrors?.contactName?.[0],
    props: {
      value: requester.contactName,
      required: requester.requesterType === 'company',
      onChange: (value) => {
        setNested('createDto.requesterInfo.contactName', value)
        setNested('createDtoErrors.contactName', [])
      },
    },
  }

  const fullNameField: Field<TextFieldProps> = {
    id: 'est-full-name',
    label: 'Full Name',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., John Smith',
    error: createDtoErrors?.fullName?.[0],
    props: {
      value: requester.fullName,
      required: requester.requesterType === 'person',
      onChange: (value) => {
        setNested('createDto.requesterInfo.fullName', value)
        setNested('createDtoErrors.fullName', [])
      },
    },
  }

  const emailField: Field<EmailFieldProps> = {
    id: 'est-requester-email',
    label: 'Email Address',
    variant: FieldVariant.EMAIL,
    required: true,
    placeholder: 'name@example.com',
    error: createDtoErrors?.email?.[0],
    props: {
      value: requester.email,
      onChange: (value) => {
        setNested('createDto.requesterInfo.email', value)
        setNested('createDtoErrors.email', [])
      },
    },
  }

  const phoneField: Field<TextFieldProps> = {
    id: 'est-requester-phone',
    label: 'Phone Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: '(555) 123-4567',
    error: createDtoErrors?.phone?.[0],
    props: {
      value: requester.phone,
      required: true,
      onChange: (value) => {
        setNested('createDto.requesterInfo.phone', value)
        setNested('createDtoErrors.phone', [])
      },
    },
  }

  const preferredContactMethodField: Field<SelectFieldProps> = {
    id: 'est-preferred-contact',
    label: 'Preferred Contact Method',
    variant: FieldVariant.SELECT,
    required: false,
    placeholder: 'Select contact method',
    props: {
      value: requester.preferredContactMethod,
      options: [
        { label: 'Email', value: 'Email' },
        { label: 'Phone', value: 'Phone' },
      ],
      onValueChange: (value) => {
        setNested('createDto.requesterInfo.preferredContactMethod', value)
      },
    },
  }

  const laneQuoteRequesterFormStructure: FormStructure = {
    title: '',
    description: '',
    gap: 28,
    fieldsets: [
      {
        includeHeader: true,
        title: {
          value: '1. Requester Information',
          className: 'text-sm font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400',
        },
        gap: 16,
        rows: [
          { fields: [requesterTypeField] },
          requester.requesterType === 'company'
            ? { fields: [companyNameField, contactNameField] }
            : { className: 'max-w-md', fields: [fullNameField] },
          { fields: [emailField, phoneField, preferredContactMethodField] },
        ],
      },
    ],
  }

  return { laneQuoteRequesterFormStructure }
}
