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

  const driverAvailabilityField: Field<TextFieldProps> = {
    id: 'p3pl-driver-avail',
    label: 'Drivers Availability',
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
    label: 'Trucks Availability',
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
            fields: [carrierCompanyNameField, carrierMcDotNumberField, maxPayloadCapacityField],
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
