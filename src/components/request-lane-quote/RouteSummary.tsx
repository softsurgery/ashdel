'use client'

import { Loader2 } from 'lucide-react'

export type TerminalId = 'OP, IL' | 'HOU, TX'

interface RouteSummaryProps {
  nearestTerminal: TerminalId | null
  deadheadMiles?: number | null
  loadedMiles?: number | null
  stopsCount: number
  calculating: boolean
  loadedMilesError?: string
  deadheadMilesError?: string
}

function formatMiles(value?: number | null, requirePositive = false): string {
  if (typeof value !== 'number') return '—'
  if (requirePositive && value <= 0) return '—'
  return `${value.toLocaleString()} mi`
}

export function RouteSummary({
  nearestTerminal,
  deadheadMiles,
  loadedMiles,
  stopsCount,
  calculating,
  loadedMilesError,
  deadheadMilesError,
}: RouteSummaryProps) {
  const totalMiles = Math.max(0, loadedMiles ?? 0) + Math.max(0, deadheadMiles ?? 0)
  const loadedLabel =
    stopsCount > 0 ? `Loaded Miles (${stopsCount} stop${stopsCount > 1 ? 's' : ''})` : 'Loaded Miles'
  const hasErrors = Boolean(loadedMilesError || deadheadMilesError)

  return (
    <aside className="lg:sticky lg:top-24 lg:border-l lg:border-border lg:pl-8 space-y-5">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-navy dark:text-white">
            Estimated Route Summary
          </h2>
          <p className="text-xs text-muted-foreground">Auto-calculated from locations</p>
        </div>
        {calculating && <Loader2 className="h-4 w-4 animate-spin text-primary shrink-0" />}
      </div>

      <dl className="space-y-3 text-sm">
        <div className="flex items-baseline justify-between gap-2">
          <dt className="text-muted-foreground">Nearest Yard</dt>
          <dd className="font-semibold text-foreground">{nearestTerminal ?? '—'}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <dt className="text-muted-foreground">Deadhead Miles</dt>
          <dd className="font-semibold tabular-nums text-foreground">
            {formatMiles(deadheadMiles)}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-2">
          <dt className="text-muted-foreground">{loadedLabel}</dt>
          <dd className="font-semibold tabular-nums text-foreground">
            {formatMiles(loadedMiles, true)}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-2 border-t border-border pt-3 text-base">
          <dt className="font-bold text-navy dark:text-white">Total Route Miles</dt>
          <dd className="font-extrabold tabular-nums text-primary">
            {formatMiles(totalMiles, true)}
          </dd>
        </div>
      </dl>

      {hasErrors && (
        <div className="space-y-1 border-t border-border pt-3 text-xs font-medium text-destructive">
          {loadedMilesError && <p>{loadedMilesError}</p>}
          {deadheadMilesError && <p>{deadheadMilesError}</p>}
        </div>
      )}
    </aside>
  )
}
