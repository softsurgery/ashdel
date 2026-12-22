function isObject(val: unknown): val is Record<string, any> {
  return typeof val === 'object' && val !== null
}

function isPlainObject(val: unknown): val is Record<string, any> {
  if (!val || typeof val !== 'object' || Array.isArray(val)) return false
  const proto = Object.getPrototypeOf(val)
  return proto === null || proto === Object.prototype
}

function isEmpty(val: unknown): boolean {
  if (val === null || val === undefined) return true
  if (typeof val === 'string' || Array.isArray(val)) return val.length === 0
  if (val instanceof Map || val instanceof Set) return val.size === 0
  if (typeof val === 'object') return Object.keys(val).length === 0
  return false
}

function toPath(path: string | (string | number)[]): (string | number)[] {
  if (Array.isArray(path)) return path
  if (typeof path !== 'string') return []
  return path
    .replace(/\[(\w+)\]/g, '.$1')
    .replace(/^\./, '')
    .split('.')
}

function getDeepValue<T = unknown>(
  obj: any,
  path: string | (string | number)[],
  defaultValue?: T,
): T | undefined {
  if (obj === null || obj === undefined) {
    return defaultValue
  }

  const keys = toPath(path)
  let current: any = obj

  for (const key of keys) {
    if (current === null || current === undefined) {
      return defaultValue
    }
    current = current[key]
  }

  return current === undefined ? defaultValue : (current as T)
}

function hasDeepValue(obj: any, path: string | (string | number)[]): boolean {
  if (obj === null || obj === undefined) return false

  const keys = toPath(path)
  let current: any = obj

  for (const key of keys) {
    if (current === null || typeof current !== 'object' || !(key in current)) {
      return false
    }
    current = current[key]
  }

  return true
}

function setDeepValue<T = unknown>(
  obj: Record<string, any>,
  path: string | (string | number)[],
  value: T,
): Record<string, any> {
  if (!obj || typeof obj !== 'object') return obj

  const keys = toPath(path)
  if (keys.length === 0 || (keys.length === 1 && keys[0] === '')) {
    return obj
  }

  const newObj = Array.isArray(obj) ? [...obj] : { ...obj }
  let current: any = newObj

  for (let i = 0; i < keys.length; i++) {
    const key = keys[i]
    const isLast = i === keys.length - 1

    if (isLast) {
      current[key] = value
    } else {
      const nextKey = keys[i + 1]
      const isNextIndex = !isNaN(Number(nextKey)) && typeof nextKey !== 'boolean'

      if (current[key] === null || typeof current[key] !== 'object') {
        current[key] = isNextIndex ? [] : {}
      } else {
        current[key] = Array.isArray(current[key]) ? [...current[key]] : { ...current[key] }
      }
      current = current[key]
    }
  }

  return newObj
}

function unsetDeepValue(
  obj: Record<string, any>,
  path: string | (string | number)[],
): Record<string, any> {
  if (!obj || typeof obj !== 'object') return obj

  const keys = toPath(path)
  if (keys.length === 0) return obj

  const newObj = Array.isArray(obj) ? [...obj] : { ...obj }
  let current: any = newObj

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i]
    if (current[key] === null || typeof current[key] !== 'object') {
      return newObj
    }
    current[key] = Array.isArray(current[key]) ? [...current[key]] : { ...current[key] }
    current = current[key]
  }

  const lastKey = keys[keys.length - 1]
  if (Array.isArray(current) && typeof lastKey === 'number') {
    current.splice(lastKey, 1)
  } else {
    delete current[lastKey]
  }

  return newObj
}

function pick<T extends Record<string, any>, K extends keyof T>(
  obj: T,
  keys: readonly K[],
): Pick<T, K> {
  const result = {} as Pick<T, K>
  if (!obj || typeof obj !== 'object') return result

  for (const key of keys) {
    if (key in obj) {
      result[key] = obj[key]
    }
  }

  return result
}

function omit<T extends Record<string, any>, K extends keyof T>(
  obj: T,
  keys: readonly K[],
): Omit<T, K> {
  const result = { ...obj } as Omit<T, K>
  if (!obj || typeof obj !== 'object') return result

  const keySet = new Set<any>(keys)
  for (const key of Object.keys(result)) {
    if (keySet.has(key)) {
      delete (result as any)[key]
    }
  }

  return result
}

function deepClone<T>(val: T): T {
  if (val === null || typeof val !== 'object') {
    return val
  }

  if (val instanceof Date) {
    return new Date(val.getTime()) as any
  }

  if (val instanceof RegExp) {
    return new RegExp(val.source, val.flags) as any
  }

  if (val instanceof Map) {
    const copy = new Map()
    val.forEach((v, k) => copy.set(deepClone(k), deepClone(v)))
    return copy as any
  }

  if (val instanceof Set) {
    const copy = new Set()
    val.forEach((v) => copy.add(deepClone(v)))
    return copy as any
  }

  if (Array.isArray(val)) {
    return val.map((item) => deepClone(item)) as any
  }

  const copy: Record<string, any> = {}
  for (const [k, v] of Object.entries(val)) {
    copy[k] = deepClone(v)
  }

  return copy as T
}

function deepMerge<T extends Record<string, any> = Record<string, any>>(...objects: any[]): T {
  const result: Record<string, any> = {}

  for (const obj of objects) {
    if (!obj || typeof obj !== 'object') continue

    for (const [key, value] of Object.entries(obj)) {
      if (isPlainObject(value)) {
        if (isPlainObject(result[key])) {
          result[key] = deepMerge(result[key], value)
        } else {
          result[key] = deepClone(value)
        }
      } else if (Array.isArray(value)) {
        result[key] = deepClone(value)
      } else {
        result[key] = value
      }
    }
  }

  return result as T
}

function safeStringify(obj: any, space: number | string = 2): string {
  const seen = new WeakSet()
  return JSON.stringify(
    obj,
    (_key, value) => {
      if (typeof value === 'object' && value !== null) {
        if (seen.has(value)) return '[Circular]'
        seen.add(value)
      }
      return value
    },
    space,
  )
}

function stableStringify(value: any): string {
  const seen = new WeakSet()
  const sortKeys = (obj: any): any => {
    if (obj && typeof obj === 'object') {
      if (seen.has(obj)) return '[Circular]'
      seen.add(obj)
      if (Array.isArray(obj)) {
        return obj.map(sortKeys)
      }
      const sorted: Record<string, any> = {}
      Object.keys(obj)
        .sort()
        .forEach((k) => {
          sorted[k] = sortKeys(obj[k])
        })
      return sorted
    }
    return obj
  }
  return JSON.stringify(sortKeys(value))
}

function deepEqual(a: any, b: any): boolean {
  if (a === b) return true
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
    return false
  }
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime()
  }
  if (a instanceof RegExp && b instanceof RegExp) {
    return a.toString() === b.toString()
  }
  return stableStringify(a) === stableStringify(b)
}

function flattenObject(
  obj: Record<string, any>,
  prefix: string = '',
  delimiter: string = '.',
): Record<string, any> {
  const result: Record<string, any> = {}
  if (!obj || typeof obj !== 'object') return result

  for (const [key, value] of Object.entries(obj)) {
    const prefixedKey = prefix ? `${prefix}${delimiter}${key}` : key
    if (isPlainObject(value) && Object.keys(value).length > 0) {
      Object.assign(result, flattenObject(value, prefixedKey, delimiter))
    } else {
      result[prefixedKey] = value
    }
  }

  return result
}

function unflattenObject(obj: Record<string, any>, delimiter: string = '.'): Record<string, any> {
  let result: Record<string, any> = {}
  if (!obj || typeof obj !== 'object') return result

  for (const [key, value] of Object.entries(obj)) {
    const path = delimiter === '.' ? key : key.split(delimiter).join('.')
    result = setDeepValue(result, path, value)
  }

  return result
}

function cleanObject<T extends Record<string, any>>(
  obj: T,
  options: {
    removeUndefined?: boolean
    removeNull?: boolean
    removeEmptyStrings?: boolean
  } = { removeUndefined: true, removeNull: false, removeEmptyStrings: false },
): Partial<T> {
  const { removeUndefined = true, removeNull = false, removeEmptyStrings = false } = options
  const result: Record<string, any> = {}
  if (!obj || typeof obj !== 'object') return result as Partial<T>

  for (const [key, value] of Object.entries(obj)) {
    if (removeUndefined && value === undefined) continue
    if (removeNull && value === null) continue
    if (removeEmptyStrings && value === '') continue

    if (isPlainObject(value)) {
      result[key] = cleanObject(value, options)
    } else {
      result[key] = value
    }
  }

  return result as Partial<T>
}

function nestErrors(errors: Record<string, string[]>): Record<string, any> {
  const result: Record<string, any> = {}
  if (!errors || typeof errors !== 'object') return result

  for (const key in errors) {
    const keys = key.split('.')
    let current = result

    keys.forEach((k, index) => {
      if (index === keys.length - 1) {
        current[k] = errors[key]
      } else {
        current[k] = current[k] || {}
        current = current[k]
      }
    })
  }

  return result
}

function zodErrorsToNested(
  error:
    | {
        issues?: ReadonlyArray<{ path?: ReadonlyArray<any>; message?: string }>
      }
    | any,
): Record<string, any> {
  const result: Record<string, any> = {}
  if (!error || !Array.isArray(error.issues)) return result

  for (const issue of error.issues) {
    if (!issue || !Array.isArray(issue.path)) continue
    let current = result

    for (let i = 0; i < issue.path.length; i++) {
      const key = issue.path[i]
      const isLast = i === issue.path.length - 1

      if (isLast) {
        current[key] = current[key] || []
        if (issue.message) {
          current[key].push(issue.message)
        }
      } else {
        const nextKey = issue.path[i + 1]
        if (typeof nextKey === 'number') {
          if (!Array.isArray(current[key])) {
            current[key] = []
          }
        } else {
          if (typeof current[key] !== 'object' || current[key] === null) {
            current[key] = {}
          }
        }

        current = current[key]
      }
    }
  }

  return result
}

export const objectUtils = {
  isObject,
  isPlainObject,
  isEmpty,
  toPath,
  getDeepValue,
  hasDeepValue,
  setDeepValue,
  unsetDeepValue,
  pick,
  omit,
  deepClone,
  deepMerge,
  safeStringify,
  stableStringify,
  deepEqual,
  flattenObject,
  unflattenObject,
  cleanObject,
  nestErrors,
  zodErrorsToNested,
}
