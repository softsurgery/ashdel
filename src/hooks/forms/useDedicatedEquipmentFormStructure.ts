import {
  Field,
  FieldVariant,
  FormStructure,
  NumberFieldProps,
  SelectFieldProps,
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

  const tractorMakeModelYearField: Field<TextFieldProps> = {
    id: 'ded-tractor',
    label: 'Tractor Make / Model / Year',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Volvo VNL 860 2024',
    props: {
      value: dedicated.tractorMakeModelYear,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.tractorMakeModelYear', value),
    },
  }

  const trailerNumberField: Field<TextFieldProps> = {
    id: 'ded-trailer-num',
    label: 'Trailer Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., TRL-5319',
    props: {
      value: dedicated.trailerNumber,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.trailerNumber', value),
    },
  }

  const trailerTypeField: Field<TextFieldProps> = {
    id: 'ded-trailer-type',
    label: 'Trailer Type',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., 53 ft Plate Dry Van',
    props: {
      value: dedicated.trailerType,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.trailerType', value),
    },
  }

  const trailerLengthField: Field<TextFieldProps> = {
    id: 'ded-trailer-len',
    label: 'Trailer Length',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., 53 ft',
    props: {
      value: dedicated.trailerLength,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.trailerLength', value),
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

  const fuelEfficiencyMpgField: Field<NumberFieldProps> = {
    id: 'ded-mpg',
    label: 'Fuel Efficiency (MPG)',
    variant: FieldVariant.NUMBER,
    required: true,
    placeholder: 'e.g., 7.6',
    props: {
      value: dedicated.fuelEfficiencyMpg,
      min: 1,
      step: '0.1',
      required: true,
      onChange: (value) => setNested('createDto.dedicated.fuelEfficiencyMpg', value),
    },
  }

  const ownershipStatusField: Field<SelectFieldProps> = {
    id: 'ded-ownership',
    label: 'Ownership Status (Owned / Leased)',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select ownership status',
    props: {
      value: dedicated.ownershipStatus,
      options: [
        { label: 'Owned', value: 'Owned' },
        { label: 'Leased', value: 'Leased' },
      ],
      onValueChange: (value) => setNested('createDto.dedicated.ownershipStatus', value),
    },
  }

  const assignedDriverField: Field<TextFieldProps> = {
    id: 'ded-driver',
    label: 'Assigned Driver',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., R. Patel (CDL-A)',
    props: {
      value: dedicated.assignedDriver,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.assignedDriver', value),
    },
  }

  const weeklyMileageCapacityField: Field<NumberFieldProps> = {
    id: 'ded-weekly-miles',
    label: 'Weekly Mileage Capacity',
    variant: FieldVariant.NUMBER,
    required: true,
    placeholder: 'e.g., 2800',
    props: {
      value: dedicated.weeklyMileageCapacity,
      min: 500,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.weeklyMileageCapacity', value),
    },
  }

  const fleetAvailabilityField: Field<TextFieldProps> = {
    id: 'ded-availability',
    label: 'Fleet Availability',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Available — Ready for Dispatch',
    props: {
      value: dedicated.fleetAvailability,
      required: true,
      onChange: (value) => setNested('createDto.dedicated.fleetAvailability', value),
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
            fields: [
              truckUnitNumberField,
              tractorMakeModelYearField,
              trailerNumberField,
              trailerTypeField,
            ],
          },
          {
            fields: [
              trailerLengthField,
              maxPayloadCapacityField,
              fuelEfficiencyMpgField,
              ownershipStatusField,
            ],
          },
          {
            fields: [assignedDriverField, weeklyMileageCapacityField, fleetAvailabilityField],
          },
        ],
      },
    ],
  }

  return {
    dedicatedEquipmentFormStructure,
  }
}
