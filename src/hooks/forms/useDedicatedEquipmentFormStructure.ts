import {
  Field,
  FieldVariant,
  FormStructure,
  NumberFieldProps,
  TextFieldProps,
} from '@/components/shared/form-builder'
import { LaneQuoteStore } from '@/hooks/stores/useLaneQuoteStore'

interface DedicatedEquipmentFormStructureProps {
  laneQuoteStore: LaneQuoteStore
}

export const useDedicatedEquipmentFormStructure = ({
  laneQuoteStore,
}: DedicatedEquipmentFormStructureProps) => {
  const { createDto, setNested } = laneQuoteStore
  const dedicated = createDto.dedicated ?? {}

  const truckUnitNumberField: Field<TextFieldProps> = {
    id: 'ded-unit',
    label: 'Truck Unit Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., ASH-312',
    props: {
      value: dedicated.truckUnitNumber,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.truckUnitNumber', value),
    },
  }

  const maxPayloadCapacityField: Field<NumberFieldProps> = {
    id: 'ded-payload',
    label: 'Maximum Payload Capacity (lbs)',
    variant: FieldVariant.NUMBER,
    required: true,
    placeholder: 'e.g., 45000',
    props: {
      value: dedicated.maxPayloadCapacity,
      min: 1000,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.maxPayloadCapacity', value),
    },
  }

  const assignedDriverField: Field<TextFieldProps> = {
    id: 'ded-driver',
    label: 'Assigned Drivers',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., R. Patel (CDL-A)',
    props: {
      value: dedicated.assignedDriver,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.assignedDriver', value),
    },
  }

  const truckAvailabilityField: Field<TextFieldProps> = {
    id: 'ded-truck-avail',
    label: 'Trucks Availability',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Ready at Origin',
    props: {
      value: dedicated.truckAvailability,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.truckAvailability', value),
    },
  }

  const dedicatedEquipmentFormStructure: FormStructure = {
    title: '',
    description: '',
    fieldsets: [
      {
        gap: 16,
        rows: [
          {
            fields: [truckUnitNumberField, maxPayloadCapacityField],
          },
          {
            fields: [assignedDriverField, truckAvailabilityField],
          },
        ],
      },
    ],
  }

  return {
    dedicatedEquipmentFormStructure,
  }
}
