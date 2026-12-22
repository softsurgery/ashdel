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

  const tractorMakeModelYearField: Field<TextFieldProps> = {
    id: 'dv-tractor',
    label: 'Tractor Make / Model / Year',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Freightliner Cascadia 2024',
    props: {
      value: dryVan.tractorMakeModelYear,
      required: true,
      onChange: (value) => setNested('createDto.dryVan.tractorMakeModelYear', value),
    },
  }

  const trailerNumberField: Field<TextFieldProps> = {
    id: 'dv-trailer-num',
    label: 'Trailer Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., TRL-5308',
    props: {
      value: dryVan.trailerNumber,
      required: true,
      onChange: (value) => setNested('createDto.dryVan.trailerNumber', value),
    },
  }

  const trailerLengthField: Field<TextFieldProps> = {
    id: 'dv-trailer-len',
    label: 'Trailer Length (53 ft)',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., 53 ft',
    props: {
      value: dryVan.trailerLength,
      required: true,
      onChange: (value) => setNested('createDto.dryVan.trailerLength', value),
    },
  }

  const trailerTypeField: Field<TextFieldProps> = {
    id: 'dv-trailer-type',
    label: 'Trailer Type',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., 53 ft Dry Van (Air Ride)',
    props: {
      value: dryVan.trailerType,
      required: true,
      onChange: (value) => setNested('createDto.dryVan.trailerType', value),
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

  const fuelEfficiencyMpgField: Field<NumberFieldProps> = {
    id: 'dv-mpg',
    label: 'Fuel Efficiency (MPG)',
    variant: FieldVariant.NUMBER,
    required: true,
    placeholder: 'e.g., 7.4',
    props: {
      value: dryVan.fuelEfficiencyMpg,
      min: 1,
      step: '0.1',
      required: true,
      onChange: (value) => setNested('createDto.dryVan.fuelEfficiencyMpg', value),
    },
  }

  const assignedDriverField: Field<TextFieldProps> = {
    id: 'dv-driver',
    label: 'Assigned Driver',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., M. Rodriguez (CDL-A)',
    props: {
      value: dryVan.assignedDriver,
      required: true,
      onChange: (value) => setNested('createDto.dryVan.assignedDriver', value),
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
            fields: [
              truckUnitNumberField,
              tractorMakeModelYearField,
              trailerNumberField,
              trailerLengthField,
            ],
          },
          {
            fields: [
              trailerTypeField,
              maxPayloadCapacityField,
              fuelEfficiencyMpgField,
              assignedDriverField,
            ],
          },
        ],
      },
    ],
  }

  return {
    dryVanEquipmentFormStructure,
  }
}
