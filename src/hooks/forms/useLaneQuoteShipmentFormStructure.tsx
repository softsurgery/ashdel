import {
  CheckboxFieldProps,
  CustomFieldProps,
  DateFieldProps,
  Field,
  FieldVariant,
  FormStructure,
  NumberFieldProps,
  SelectFieldProps,
  TextFieldProps,
} from '@/components/shared/form-builder'
import { LocationAutocomplete } from '@/components/shared/form-builder/components/LocationAutocomplete'
import { LaneQuoteStore } from '@/hooks/stores/useLaneQuoteStore'
import {
  COMMODITY_PRESETS,
  LaneQuoteServiceType,
  SERVICE_TYPE_LABELS,
  SPECIAL_HANDLING_OPTIONS,
} from '@/types/lane-quote'

interface LaneQuoteShipmentFormStructureProps {
  laneQuoteStore: LaneQuoteStore
  hasStops?: boolean
  onHasStopsChange?: (checked: boolean) => void
  stopLocations?: string[]
  onStopLocationChange?: (index: number, value: string) => void
}

export const useLaneQuoteShipmentFormStructure = ({
  laneQuoteStore,
  hasStops = false,
  onHasStopsChange,
  stopLocations = [],
  onStopLocationChange,
}: LaneQuoteShipmentFormStructureProps) => {
  const { createDto, createDtoErrors, setNested } = laneQuoteStore
  const shipment = createDto.shipmentDetails ?? {}

  const customerField: Field<TextFieldProps> = {
    id: 'est-customer',
    label: 'Customer / Shipper',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'e.g., Acme Distribution Corp',
    error: createDtoErrors?.customer?.[0],
    props: {
      value: shipment.customer,
      required: true,
      onChange: (value) => {
        setNested('createDto.shipmentDetails.customer', value)
        setNested('createDtoErrors.customer', [])
      },
    },
  }

  const pickupLocationField: Field<CustomFieldProps> = {
    id: 'est-pickup-loc',
    label: 'Pickup Location (Address / ZIP)',
    variant: FieldVariant.CUSTOM,
    required: true,
    error: createDtoErrors?.pickupLocation?.[0],
    props: {
      includeLabel: true,
      children: (
        <LocationAutocomplete
          id="est-pickup-loc"
          value={shipment.pickupLocation ?? ''}
          placeholder="Street, City, State ZIP"
          required
          error={Boolean(createDtoErrors?.pickupLocation?.[0])}
          onChange={(value) => {
            setNested('createDto.shipmentDetails.pickupLocation', value)
            setNested('createDtoErrors.pickupLocation', [])
          }}
        />
      ),
    },
  }

  const deliveryLocationField: Field<CustomFieldProps> = {
    id: 'est-delivery-loc',
    label: 'Delivery Location (Address / ZIP)',
    variant: FieldVariant.CUSTOM,
    required: true,
    error: createDtoErrors?.deliveryLocation?.[0],
    props: {
      includeLabel: true,
      children: (
        <LocationAutocomplete
          id="est-delivery-loc"
          value={shipment.deliveryLocation ?? ''}
          placeholder="Street, City, State ZIP"
          required
          error={Boolean(createDtoErrors?.deliveryLocation?.[0])}
          onChange={(value) => {
            setNested('createDto.shipmentDetails.deliveryLocation', value)
            setNested('createDtoErrors.deliveryLocation', [])
          }}
        />
      ),
    },
  }

  const pickupDateField: Field<DateFieldProps> = {
    id: 'est-pickup-date',
    label: 'Estimated Pickup Date',
    variant: FieldVariant.DATE,
    required: true,
    error: createDtoErrors?.pickupDate?.[0],
    props: {
      value: shipment.pickupDate,
      required: true,
      onChange: (value) => {
        setNested('createDto.shipmentDetails.pickupDate', value)
        setNested('createDtoErrors.pickupDate', [])
      },
    },
  }

  const deliveryDateField: Field<DateFieldProps> = {
    id: 'est-delivery-date',
    label: 'Estimated Delivery Date',
    variant: FieldVariant.DATE,
    required: true,
    error: createDtoErrors?.deliveryDate?.[0],
    props: {
      value: shipment.deliveryDate,
      min: shipment.pickupDate || undefined,
      required: true,
      onChange: (value) => {
        setNested('createDto.shipmentDetails.deliveryDate', value)
        setNested('createDtoErrors.deliveryDate', [])
      },
    },
  }

  const hasStopsField: Field<CheckboxFieldProps> = {
    id: 'est-has-stops',
    label: 'Additional Stops',
    variant: FieldVariant.CHECKBOX,
    description: 'This shipment has intermediate stops',
    required: false,
    props: {
      checked: hasStops,
      onCheckedChange: (checked) => onHasStopsChange?.(Boolean(checked)),
    },
  }

  const stopsField: Field<NumberFieldProps> = {
    id: 'est-stops',
    label: 'Number of Stops',
    variant: FieldVariant.NUMBER,
    required: true,
    placeholder: 'e.g., 1',
    error: createDtoErrors?.stops?.[0],
    props: {
      value: shipment.stops,
      min: 1,
      max: 25,
      required: true,
      onChange: (value) => {
        setNested('createDto.shipmentDetails.stops', value ?? 1)
        setNested('createDtoErrors.stops', [])
      },
    },
  }

  const stopCount = hasStops ? Math.max(0, Math.min(25, Math.round(shipment.stops ?? 0))) : 0
  const stopLocationRows: Array<{ fields: Array<Field<CustomFieldProps>> }> = []
  for (let i = 0; i < stopCount; i += 2) {
    const rowFields: Array<Field<CustomFieldProps>> = []
    for (let j = i; j < Math.min(i + 2, stopCount); j++) {
      rowFields.push({
        id: `est-stop-loc-${j + 1}`,
        label: `Stop ${j + 1} Location (Address / ZIP)`,
        variant: FieldVariant.CUSTOM,
        required: false,
        props: {
          includeLabel: true,
          children: (
            <LocationAutocomplete
              id={`est-stop-loc-${j + 1}`}
              value={stopLocations[j] ?? ''}
              placeholder="Street, City, State ZIP"
              onChange={(value) => onStopLocationChange?.(j, value)}
            />
          ),
        },
      })
    }
    stopLocationRows.push({ fields: rowFields })
  }

  const commodityPresetField: Field<SelectFieldProps> = {
    id: 'est-commodity',
    label: 'Commodity',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select commodity',
    error: createDtoErrors?.commodityPreset?.[0],
    props: {
      value: shipment.commodityPreset,
      options: COMMODITY_PRESETS.map((item) => ({ label: item, value: item })),
      onValueChange: (value) => {
        setNested('createDto.shipmentDetails.commodityPreset', value)
        setNested('createDtoErrors.commodityPreset', [])
      },
    },
  }

  const weightLbsField: Field<NumberFieldProps> = {
    id: 'est-weight',
    label: 'Approximate Weight (lbs)',
    variant: FieldVariant.NUMBER,
    required: true,
    placeholder: 'e.g., 42000',
    error: createDtoErrors?.weightLbs?.[0],
    props: {
      value: shipment.weightLbs,
      min: 100,
      max: 80000,
      required: true,
      onChange: (value) => {
        setNested('createDto.shipmentDetails.weightLbs', value ?? 0)
        setNested('createDtoErrors.weightLbs', [])
      },
    },
  }

  const specialHandlingField: Field<SelectFieldProps> = {
    id: 'est-handling',
    label: 'Special Handling (Optional)',
    variant: FieldVariant.SELECT,
    required: false,
    placeholder: 'Select special handling',
    props: {
      value: shipment.specialHandling,
      options: SPECIAL_HANDLING_OPTIONS.map((opt) => ({ label: opt, value: opt })),
      onValueChange: (value) => {
        setNested('createDto.shipmentDetails.specialHandling', value)
      },
    },
  }

  const customCommodityField: Field<TextFieldProps> = {
    id: 'est-commodity-custom',
    label: 'Specify Commodity',
    variant: FieldVariant.TEXT,
    required: true,
    placeholder: 'Specify commodity',
    hidden: shipment.commodityPreset !== 'Other',
    error: createDtoErrors?.customCommodity?.[0],
    props: {
      value: shipment.customCommodity,
      required: shipment.commodityPreset === 'Other',
      onChange: (value) => {
        setNested('createDto.shipmentDetails.customCommodity', value)
        setNested('createDtoErrors.customCommodity', [])
      },
    },
  }

  const serviceTypeField: Field<SelectFieldProps> = {
    id: 'est-service-type',
    label: 'Service Type',
    variant: FieldVariant.SELECT,
    required: true,
    placeholder: 'Select service type',
    error: createDtoErrors?.serviceType?.[0],
    props: {
      value: createDto.serviceType,
      options: [
        { label: `1. ${SERVICE_TYPE_LABELS.dryvan}`, value: 'dryvan' },
        { label: `2. ${SERVICE_TYPE_LABELS.drayage}`, value: 'drayage' },
        { label: `3. ${SERVICE_TYPE_LABELS.dedicated}`, value: 'dedicated' },
        { label: `4. ${SERVICE_TYPE_LABELS.partner3pl}`, value: 'partner3pl' },
      ],
      onValueChange: (value) => {
        setNested('createDto.serviceType', value as LaneQuoteServiceType)
        setNested('createDtoErrors.serviceType', [])
      },
    },
  }

  const laneQuoteShipmentFormStructure: FormStructure = {
    title: '',
    description: '',
    gap: 28,
    fieldsets: [
      {
        includeHeader: true,
        title: {
          value: '2. Shipment & Route Details',
          className: 'text-sm font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400',
        },
        gap: 16,
        rows: [
          { fields: [customerField] },
          { fields: [pickupLocationField, deliveryLocationField] },
          { fields: [pickupDateField, deliveryDateField] },
          {
            fields: hasStops ? [hasStopsField, stopsField] : [hasStopsField],
          },
          ...(hasStops ? stopLocationRows : []),
          { fields: [commodityPresetField, weightLbsField, specialHandlingField] },
          ...(shipment.commodityPreset === 'Other'
            ? [{ className: 'max-w-md', fields: [customCommodityField] }]
            : []),
        ],
      },
      {
        includeHeader: true,
        title: {
          value: '3. Service Type & Equipment Specifications',
          className: 'text-sm font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400',
        },
        gap: 16,
        rows: [{ className: 'max-w-md', fields: [serviceTypeField] }],
      },
    ],
  }

  return {
    laneQuoteShipmentFormStructure,
  }
}
