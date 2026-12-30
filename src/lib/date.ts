export type DisabledDateMatcher = { before: Date } | { after: Date }

export function parseDateBound(raw?: string): Date | undefined {
  if (!raw || !/^\d{4}-\d{2}-\d{2}$/.test(raw)) return undefined
  const [year, month, day] = raw.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return isNaN(date.getTime()) ? undefined : date
}

export function getDisabledDateMatchers(
  min?: string,
  max?: string,
): DisabledDateMatcher[] {
  const minDate = parseDateBound(min)
  const maxDate = parseDateBound(max)
  return [
    ...(minDate ? [{ before: minDate }] : []),
    ...(maxDate ? [{ after: maxDate }] : []),
  ]
}
