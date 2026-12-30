import { create } from 'zustand'
import { objectUtils } from '@/lib/object'
import type { InvestorInquiryDto, InvestorInquiryDtoErrors } from '@/types/investor-inquiry'

interface InvestorInquiryData {
  createDto: InvestorInquiryDto
  createDtoErrors: InvestorInquiryDtoErrors
}

const initialState: InvestorInquiryData = {
  createDto: {
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    hasFleet: 'yes',
    cityState: '',
    truckCount: 1,
    equipmentType: '' as InvestorInquiryDto['equipmentType'],
    fleetAge: '' as InvestorInquiryDto['fleetAge'],
    trailerOwnership: '' as InvestorInquiryDto['trailerOwnership'],
    trailerCount: 0,
    authorityStatus: '' as InvestorInquiryDto['authorityStatus'],
    partnershipModel: '' as InvestorInquiryDto['partnershipModel'],
    preferredDivision: '' as InvestorInquiryDto['preferredDivision'],
    preferredRegion: '' as InvestorInquiryDto['preferredRegion'],
    availabilityTimeline: '' as InvestorInquiryDto['availabilityTimeline'],
    targetWeeklyGross: '',
    investmentAmount: undefined,
    investmentStructure: undefined,
    investmentHorizon: undefined,
    fundingTimeline: undefined,
    investmentExperience: undefined,
    additionalNotes: '',
  },
  createDtoErrors: {},
}

export interface InvestorInquiryStore extends InvestorInquiryData {
  set: <K extends keyof InvestorInquiryData>(name: K, value: InvestorInquiryData[K]) => void
  setNested: <T>(path: string, value: T) => void
  setErrors: (errors: InvestorInquiryDtoErrors) => void
  reset: () => void
}

export const useInvestorInquiryStore = create<InvestorInquiryStore>((set) => ({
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
        { ...(state[rootKey as keyof InvestorInquiryData] as Record<string, unknown>) },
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
