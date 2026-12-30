'use client'

import React from 'react'
import { Loader2, MapPin, Plus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import type { LocationSuggestion } from '@/app/api/locations/search/route'

interface LocationAutocompleteProps {
  id?: string
  value?: string
  placeholder?: string
  required?: boolean
  disabled?: boolean
  error?: boolean
  className?: string
  onChange: (value: string) => void
}

export function LocationAutocomplete({
  id,
  value = '',
  placeholder = 'Street, City, State ZIP',
  required,
  disabled,
  error,
  className,
  onChange,
}: LocationAutocompleteProps) {
  const [query, setQuery] = React.useState(value)
  const [suggestions, setSuggestions] = React.useState<LocationSuggestion[]>([])
  const [isOpen, setIsOpen] = React.useState(false)
  const [isLoading, setIsLoading] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState(-1)
  const containerRef = React.useRef<HTMLDivElement>(null)
  const skipNextFetchRef = React.useRef(false)

  React.useEffect(() => {
    setQuery(value)
  }, [value])

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setActiveIndex(-1)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  React.useEffect(() => {
    if (skipNextFetchRef.current) {
      skipNextFetchRef.current = false
      return
    }

    const trimmed = query.trim()
    if (!isOpen || trimmed.length < 2) {
      setSuggestions([])
      setIsLoading(false)
      return
    }

    const controller = new AbortController()
    const timer = window.setTimeout(async () => {
      setIsLoading(true)
      try {
        const res = await fetch(`/api/locations/search?q=${encodeURIComponent(trimmed)}`, {
          signal: controller.signal,
        })
        if (!res.ok) {
          setSuggestions([])
          return
        }
        const data = (await res.json()) as { results?: LocationSuggestion[] }
        setSuggestions(Array.isArray(data.results) ? data.results : [])
        setActiveIndex(-1)
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setSuggestions([])
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false)
        }
      }
    }, 300)

    return () => {
      window.clearTimeout(timer)
      controller.abort()
    }
  }, [query, isOpen])

  const trimmedQuery = query.trim()
  const hasExactMatch = suggestions.some(
    (item) => item.label.toLowerCase() === trimmedQuery.toLowerCase(),
  )
  const showAddOption = trimmedQuery.length > 0 && !hasExactMatch
  const totalOptions = suggestions.length + (showAddOption ? 1 : 0)

  const commitLocation = (selected: string) => {
    skipNextFetchRef.current = true
    setQuery(selected)
    onChange(selected)
    setSuggestions([])
    setIsOpen(false)
    setActiveIndex(-1)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value
    setQuery(next)
    onChange(next)
    setIsOpen(true)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setIsOpen(true)
      return
    }
    if (!isOpen) return

    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (totalOptions > 0) {
        setActiveIndex((prev) => (prev + 1) % totalOptions)
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (totalOptions > 0) {
        setActiveIndex((prev) => (prev <= 0 ? totalOptions - 1 : prev - 1))
      }
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault()
      if (activeIndex < suggestions.length) {
        commitLocation(suggestions[activeIndex].label)
      } else if (showAddOption) {
        commitLocation(trimmedQuery)
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false)
      setActiveIndex(-1)
    }
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="relative">
        <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          value={query}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete="off"
          className={cn(
            'pl-9 pr-8',
            error && 'border-destructive focus-visible:ring-destructive',
            className,
          )}
          onFocus={() => setIsOpen(true)}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
        />
        {isLoading && (
          <Loader2 className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
        )}
      </div>

      {isOpen && (isLoading || suggestions.length > 0 || showAddOption) && (
        <div
          role="listbox"
          className="absolute left-0 right-0 z-50 mt-1 max-h-64 overflow-y-auto rounded-md border border-border bg-popover text-popover-foreground shadow-md"
        >
          {isLoading && suggestions.length === 0 && (
            <div className="px-3 py-2.5 text-sm text-muted-foreground">Searching locations...</div>
          )}

          {suggestions.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="option"
              aria-selected={activeIndex === idx}
              onMouseDown={(e) => {
                e.preventDefault()
                commitLocation(item.label)
              }}
              onMouseEnter={() => setActiveIndex(idx)}
              className={cn(
                'flex w-full items-start gap-2.5 px-3 py-2 text-left text-sm transition-colors hover:bg-accent hover:text-accent-foreground',
                activeIndex === idx && 'bg-accent text-accent-foreground',
              )}
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{item.label}</p>
                {item.sublabel && (
                  <p className="truncate text-xs text-muted-foreground">{item.sublabel}</p>
                )}
              </div>
            </button>
          ))}

          {!isLoading && suggestions.length === 0 && trimmedQuery.length >= 2 && (
            <div className="px-3 py-2 text-xs text-muted-foreground">
              No matching locations found.
            </div>
          )}

          {showAddOption && (
            <button
              type="button"
              role="option"
              aria-selected={activeIndex === suggestions.length}
              onMouseDown={(e) => {
                e.preventDefault()
                commitLocation(trimmedQuery)
              }}
              onMouseEnter={() => setActiveIndex(suggestions.length)}
              className={cn(
                'flex w-full items-center gap-2 border-t border-border px-3 py-2.5 text-left text-sm font-medium text-primary transition-colors hover:bg-accent',
                activeIndex === suggestions.length && 'bg-accent',
              )}
            >
              <Plus className="h-4 w-4 shrink-0" />
              <span className="truncate">Add location: &ldquo;{trimmedQuery}&rdquo;</span>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
