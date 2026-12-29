import {
  Field,
  FieldVariant,
  FormStructure,
  NumberFieldProps,
  TextFieldProps,
} from '@/components/shared/form-builder'
import { LaneQuoteStore } from '@/hooks/stores/useLaneQuoteStore'

interface DryVanEquipmentFormStructureProps {
  laneQuoteStore: LaneQuoteStore
}

export const useDryVanEquipmentFormStructure = ({
  laneQuoteStore,
}: DryVanEquipmentFormStructureProps) => {
  const { createDto, setNested } = laneQuoteStore
  const dryVan = createDto.dryVan ?? {}

  const truckUnitNumberField: Field<TextFieldProps> = {
    id: 'dv-unit',
    label: 'Truck Unit Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., ASH-104',
    props: {
      value: dryVan.truckUnitNumber,
      required: true,
      onChange: (value) => setNested('createDto.dryVan.truckUnitNumber', value),
    },
  }

  const maxPayloadCapacityField: Field<NumberFieldProps> = {
    id: 'dv-payload',
    label: 'Maximum Payload Capacity (lbs)',
    variant: FieldVariant.NUMBER,
    required: true,
    placeholder: 'e.g., 45000',
    props: {
      value: dryVan.maxPayloadCapacity,
      min: 1000,
      required: true,
      onChange: (value) => setNested('createDto.dryVan.maxPayloadCapacity', value),
    },
  }

  const assignedDriverField: Field<TextFieldProps> = {
    id: 'dv-driver',
    label: 'Assigned Drivers',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., M. Rodriguez (CDL-A)',
    props: {
      value: dryVan.assignedDriver,
      required: true,
      onChange: (value) => setNested('createDto.dryVan.assignedDriver', value),
    },
  }

  const truckAvailabilityField: Field<TextFieldProps> = {
    id: 'dv-truck-avail',
    label: 'Trucks Availability',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Ready at Origin',
    props: {
      value: dryVan.truckAvailability,
      required: true,
      onChange: (value) => setNested('createDto.dryVan.truckAvailability', value),
    },
  }

  const dryVanEquipmentFormStructure: FormStructure = {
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
    dryVanEquipmentFormStructure,
  }
}
