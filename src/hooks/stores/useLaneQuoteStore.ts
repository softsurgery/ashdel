import { create } from 'zustand'
import { objectUtils } from '@/lib/object'
import type { LaneQuoteDto, LaneQuoteDtoErrors } from '@/types/lane-quote'

interface LaneQuoteData {
  createDto: LaneQuoteDto
  createDtoErrors: LaneQuoteDtoErrors
}

const initialState: LaneQuoteData = {
  createDto: {
    serviceType: 'dryvan',
    requesterInfo: {
      requesterType: 'company',
      companyName: '',
      contactName: '',
      fullName: '',
      email: '',
      phone: '',
      preferredContactMethod: undefined,
    },
    shipmentDetails: {
      customer: '',
      pickupLocation: '',
      deliveryLocation: '',
      pickupDate: '',
      deliveryDate: '',
      stops: undefined,
      loadedMiles: undefined,
      deadheadMiles: undefined,
      totalRouteMiles: undefined,
      commodityPreset: undefined,
      customCommodity: '',
      weightLbs: undefined,
      specialHandling: undefined,
    },
    dryVan: {
      truckUnitNumber: '',
      maxPayloadCapacity: undefined,
      assignedDriver: '',
      truckAvailability: '',
    },
    drayage: {
      truckUnitNumber: '',
      maxPayloadCapacity: undefined,
      assignedDriver: '',
      truckAvailability: '',
    },
    dedicated: {
      truckUnitNumber: '',
      maxPayloadCapacity: undefined,
      assignedDriver: '',
      truckAvailability: '',
    },
    partner3pl: {
      carrierCompanyName: '',
      carrierMcDotNumber: '',
      maxPayloadCapacity: undefined,
      driverAvailability: '',
      truckAvailability: '',
    },
  },
  createDtoErrors: {},
}

export interface LaneQuoteStore extends LaneQuoteData {
  set: <K extends keyof LaneQuoteData>(name: K, value: LaneQuoteData[K]) => void
  setNested: <T>(path: string, value: T) => void
  setErrors: (errors: LaneQuoteDtoErrors) => void
  reset: () => void
}

export const useLaneQuoteStore = create<LaneQuoteStore>((set) => ({
  ...initialState,
  set: (name, value) => {
    set((state) => ({
      ...state,
      [name]: value,
    }))
  },
  setNested: (path, value) => {
    const [rootKey, ...restPath] = path.split('.')
    const nestedPath = restPath.join('.')
    set((state) => {
      if (!nestedPath) {
        return {
          ...state,
          [rootKey]: value,
        }
      }
      const updatedRoot = objectUtils.setDeepValue(
        { ...(state[rootKey as keyof LaneQuoteData] as Record<string, unknown>) },
        nestedPath,
        value,
      )
      return {
        ...state,
        [rootKey]: updatedRoot,
      }
    })
  },
  setErrors: (errors) => set({ createDtoErrors: errors }),
  reset: () => {
    set({ ...initialState })
  },
}))
