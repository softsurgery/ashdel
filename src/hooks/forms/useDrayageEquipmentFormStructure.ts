import {
  Field,
  FieldVariant,
  FormStructure,
  NumberFieldProps,
  TextFieldProps,
} from '@/components/shared/form-builder'
import { LaneQuoteStore } from '@/hooks/stores/useLaneQuoteStore'

interface DrayageEquipmentFormStructureProps {
  laneQuoteStore: LaneQuoteStore
}

export const useDrayageEquipmentFormStructure = ({
  laneQuoteStore,
}: DrayageEquipmentFormStructureProps) => {
  const { createDto, setNested } = laneQuoteStore
  const drayage = createDto.drayage ?? {}

  const truckUnitNumberField: Field<TextFieldProps> = {
    id: 'dr-unit',
    label: 'Truck Unit Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., ASH-207',
    props: {
      value: drayage.truckUnitNumber,
      required: true,
      onChange: (value) => setNested('createDto.drayage.truckUnitNumber', value),
    },
  }

  const maxPayloadCapacityField: Field<NumberFieldProps> = {
    id: 'dr-payload',
    label: 'Maximum Payload Capacity (lbs)',
    variant: FieldVariant.NUMBER,
    required: true,
    placeholder: 'e.g., 44000',
    props: {
      value: drayage.maxPayloadCapacity,
      min: 1000,
      required: true,
      onChange: (value) => setNested('createDto.drayage.maxPayloadCapacity', value),
    },
  }

  const assignedDriverField: Field<TextFieldProps> = {
    id: 'dr-driver',
    label: 'Assigned Drivers',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., D. Kowalski (TWIC)',
    props: {
      value: drayage.assignedDriver,
      required: true,
      onChange: (value) => setNested('createDto.drayage.assignedDriver', value),
    },
  }

  const truckAvailabilityField: Field<TextFieldProps> = {
    id: 'dr-truck-avail',
    label: 'Trucks Availability',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Ready at Origin',
    props: {
      value: drayage.truckAvailability,
      required: true,
      onChange: (value) => setNested('createDto.drayage.truckAvailability', value),
    },
  }

  const drayageEquipmentFormStructure: FormStructure = {
    title: '',
    description: '',
    fieldsets: [
      {
        gap: 16,
        rows: [
          {
            fields: [truckUnitNumberField, maxPayloadCapacityField, assignedDriverField],
          },
          {
            fields: [truckAvailabilityField],
          },
        ],
      },
    ],
  }

  return {
    drayageEquipmentFormStructure,
  }
}
