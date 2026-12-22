import {
  Field,
  FieldVariant,
  FormStructure,
  NumberFieldProps,
  SelectFieldProps,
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

  const tractorMakeModelYearField: Field<TextFieldProps> = {
    id: 'dr-tractor',
    label: 'Tractor Make / Model / Year',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Kenworth T680 2023',
    props: {
      value: drayage.tractorMakeModelYear,
      required: true,
      onChange: (value) => setNested('createDto.drayage.tractorMakeModelYear', value),
    },
  }

  const containerSizeField: Field<SelectFieldProps> = {
    id: 'dr-cont-size',
    label: "Container Size (20', 40', 45', 53')",
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select container size',
    props: {
      value: drayage.containerSize,
      options: [
        { label: "20' Standard Container", value: "20'" },
        { label: "40' ISO / High-Cube", value: "40'" },
        { label: "45' High-Cube", value: "45'" },
        { label: "53' Domestic Container", value: "53'" },
      ],
      onValueChange: (value) => setNested('createDto.drayage.containerSize', value),
    },
  }

  const containerTypeField: Field<TextFieldProps> = {
    id: 'dr-cont-type',
    label: 'Container Type',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Domestic High-Cube Container',
    props: {
      value: drayage.containerType,
      required: true,
      onChange: (value) => setNested('createDto.drayage.containerType', value),
    },
  }

  const chassisNumberField: Field<TextFieldProps> = {
    id: 'dr-chassis-num',
    label: 'Chassis Number',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., CHS-8842',
    props: {
      value: drayage.chassisNumber,
      required: true,
      onChange: (value) => setNested('createDto.drayage.chassisNumber', value),
    },
  }

  const chassisTypeField: Field<TextFieldProps> = {
    id: 'dr-chassis-type',
    label: 'Chassis Type',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., 53 ft Extendable / Tandem',
    props: {
      value: drayage.chassisType,
      required: true,
      onChange: (value) => setNested('createDto.drayage.chassisType', value),
    },
  }

  const axleConfigurationField: Field<TextFieldProps> = {
    id: 'dr-axle',
    label: 'Axle Configuration',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Tandem / 5-Axle',
    props: {
      value: drayage.axleConfiguration,
      required: true,
      onChange: (value) => setNested('createDto.drayage.axleConfiguration', value),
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

  const uiiaComplianceField: Field<TextFieldProps> = {
    id: 'dr-uiia',
    label: 'UIIA / Interchange Compliance',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Active UIIA / Rail Ramp Cleared',
    props: {
      value: drayage.uiiaCompliance,
      required: true,
      onChange: (value) => setNested('createDto.drayage.uiiaCompliance', value),
    },
  }

  const assignedDriverField: Field<TextFieldProps> = {
    id: 'dr-driver',
    label: 'Assigned Driver',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., D. Kowalski (TWIC)',
    props: {
      value: drayage.assignedDriver,
      required: true,
      onChange: (value) => setNested('createDto.drayage.assignedDriver', value),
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
            fields: [
              truckUnitNumberField,
              tractorMakeModelYearField,
              containerSizeField,
              containerTypeField,
            ],
          },
          {
            fields: [
              chassisNumberField,
              chassisTypeField,
              axleConfigurationField,
              maxPayloadCapacityField,
            ],
          },
          {
            fields: [uiiaComplianceField, assignedDriverField],
          },
        ],
      },
    ],
  }

  return {
    drayageEquipmentFormStructure,
  }
}
