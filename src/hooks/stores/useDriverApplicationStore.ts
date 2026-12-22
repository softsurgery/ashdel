import { create } from 'zustand'
import { objectUtils } from '@/lib/object'
import type { DriverApplicationDto, DriverApplicationDtoErrors } from '@/types/driver-application'

interface DriverApplicationData {
  createDto: DriverApplicationDto
  cvFileName: string
  createDtoErrors: DriverApplicationDtoErrors
}

const initialState: DriverApplicationData = {
  createDto: {
    fullName: '',
    email: '',
    phone: '',
    cityState: '',
    preferredTerminal: '' as DriverApplicationDto['preferredTerminal'],
    cdlNumber: '',
    cdlState: '',
    cdlExperience: '' as DriverApplicationDto['cdlExperience'],
    primaryEndorsement: '' as DriverApplicationDto['primaryEndorsement'],
    cleanMvrLast3Years: '' as DriverApplicationDto['cleanMvrLast3Years'],
    preferredDivision: '' as DriverApplicationDto['preferredDivision'],
    employmentType: '' as DriverApplicationDto['employmentType'],
    availableStartDate: '',
    cv: null,
    coverNotes: '',
  },
  cvFileName: '',
  createDtoErrors: {},
}

export interface DriverApplicationStore extends DriverApplicationData {
  set: <K extends keyof DriverApplicationData>(name: K, value: DriverApplicationData[K]) => void
  setNested: <T>(path: string, value: T) => void
  setErrors: (errors: DriverApplicationDtoErrors) => void
  reset: () => void
}

export const useDriverApplicationStore = create<DriverApplicationStore>((set) => ({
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
        { ...(state[rootKey as keyof DriverApplicationData] as Record<string, unknown>) },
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
