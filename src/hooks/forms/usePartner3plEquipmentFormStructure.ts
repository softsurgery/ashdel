import {
  Field,
  FieldVariant,
  FormStructure,
  NumberFieldProps,
  TextFieldProps,
} from '@/components/shared/form-builder'
import { LaneQuoteStore } from '@/hooks/stores/useLaneQuoteStore'

interface Partner3plEquipmentFormStructureProps {
  laneQuoteStore: LaneQuoteStore
}

export const usePartner3plEquipmentFormStructure = ({
  laneQuoteStore,
}: Partner3plEquipmentFormStructureProps) => {
  const { createDto, setNested } = laneQuoteStore
  const partner3pl = createDto.partner3pl ?? {}

  const carrierCompanyNameField: Field<TextFieldProps> = {
    id: 'p3pl-company',
    label: 'Carrier Company Name',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Heartland Carrier Group',
    props: {
      value: partner3pl.carrierCompanyName,
      required: true,
      onChange: (value) => setNested('createDto.partner3pl.carrierCompanyName', value),
    },
  }

  const carrierMcDotNumberField: Field<TextFieldProps> = {
    id: 'p3pl-mcdot',
    label: 'Carrier MC / DOT Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., MC-987654 / DOT-1234567',
    props: {
      value: partner3pl.carrierMcDotNumber,
      required: true,
      onChange: (value) => setNested('createDto.partner3pl.carrierMcDotNumber', value),
    },
  }

  const truckUnitNumberField: Field<TextFieldProps> = {
    id: 'p3pl-unit',
    label: 'Truck Unit Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., UNIT-402',
    props: {
      value: partner3pl.truckUnitNumber,
      required: true,
      onChange: (value) => setNested('createDto.partner3pl.truckUnitNumber', value),
    },
  }

  const tractorTypeField: Field<TextFieldProps> = {
    id: 'p3pl-tractor',
    label: 'Tractor Type',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Class 8 Sleeper',
    props: {
      value: partner3pl.tractorType,
      required: true,
      onChange: (value) => setNested('createDto.partner3pl.tractorType', value),
    },
  }

  const trailerTypeField: Field<TextFieldProps> = {
    id: 'p3pl-trailer-type',
    label: 'Trailer Type',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., 53 ft Dry Van',
    props: {
      value: partner3pl.trailerType,
      required: true,
      onChange: (value) => setNested('createDto.partner3pl.trailerType', value),
    },
  }

  const trailerLengthField: Field<TextFieldProps> = {
    id: 'p3pl-trailer-len',
    label: 'Trailer Length',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., 53 ft',
    props: {
      value: partner3pl.trailerLength,
      required: true,
      onChange: (value) => setNested('createDto.partner3pl.trailerLength', value),
    },
  }

  const maxPayloadCapacityField: Field<NumberFieldProps> = {
    id: 'p3pl-payload',
    label: 'Maximum Payload Capacity (lbs)',
    variant: FieldVariant.NUMBER,
    required: true,
    placeholder: 'e.g., 45000',
    props: {
      value: partner3pl.maxPayloadCapacity,
      min: 1000,
      required: true,
      onChange: (value) => setNested('createDto.partner3pl.maxPayloadCapacity', value),
    },
  }

  const carrierInsuranceStatusField: Field<TextFieldProps> = {
    id: 'p3pl-insurance',
    label: 'Carrier Insurance Status',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Verified ($1M Auto / $100K Cargo)',
    props: {
      value: partner3pl.carrierInsuranceStatus,
      required: true,
      onChange: (value) => setNested('createDto.partner3pl.carrierInsuranceStatus', value),
    },
  }

  const driverAvailabilityField: Field<TextFieldProps> = {
    id: 'p3pl-driver-avail',
    label: 'Driver Availability',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Confirmed Available',
    props: {
      value: partner3pl.driverAvailability,
      required: true,
      onChange: (value) => setNested('createDto.partner3pl.driverAvailability', value),
    },
  }

  const truckAvailabilityField: Field<TextFieldProps> = {
    id: 'p3pl-truck-avail',
    label: 'Truck Availability',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Ready at Origin',
    props: {
      value: partner3pl.truckAvailability,
      required: true,
      onChange: (value) => setNested('createDto.partner3pl.truckAvailability', value),
    },
  }

  const partner3plEquipmentFormStructure: FormStructure = {
    title: '',
    description: '',
    fieldsets: [
      {
        gap: 16,
        rows: [
          {
            fields: [
              carrierCompanyNameField,
              carrierMcDotNumberField,
              truckUnitNumberField,
              tractorTypeField,
            ],
          },
          {
            fields: [
              trailerTypeField,
              trailerLengthField,
              maxPayloadCapacityField,
              carrierInsuranceStatusField,
            ],
          },
          {
            fields: [driverAvailabilityField, truckAvailabilityField],
          },
        ],
      },
    ],
  }

  return {
    partner3plEquipmentFormStructure,
  }
}
