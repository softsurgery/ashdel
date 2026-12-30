'use client'

import React from 'react'
import { AlertCircle, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface VerticalStepperStep {
  id: string
  title: string
  description?: string
  hasError?: boolean
  content: React.ReactNode
}

interface VerticalStepperProps {
  steps: VerticalStepperStep[]
  activeStep: number
  onStepChange: (stepIndex: number) => void
  onNext?: (currentStep: number) => boolean | void
  secondaryAction?: React.ReactNode
  submitButton?: React.ReactNode
  className?: string
}

/**
 * Reusable vertical stepper component that renders each step's content inline
 * with step status indicators, error badges, and step navigation controls.
 */
export function VerticalStepper({
  steps,
  activeStep,
  onStepChange,
  onNext,
  secondaryAction,
  submitButton,
  className,
}: VerticalStepperProps) {
  const handleNext = () => {
    if (onNext) {
      const canAdvance = onNext(activeStep)
      if (canAdvance === false) return
    }
    if (activeStep < steps.length - 1) {
      onStepChange(activeStep + 1)
    }
  }

  const handlePrevious = () => {
    if (activeStep > 0) {
      onStepChange(activeStep - 1)
    }
  }

  return (
    <div className={cn('space-y-0', className)}>
      {steps.map((step, index) => {
        const isActive = index === activeStep
        const isCompleted = index < activeStep && !step.hasError
        const isLast = index === steps.length - 1

        return (
          <div key={step.id} className={cn('relative flex gap-4', isActive && 'z-20')}>
            {/* Left rail: step indicator + vertical connector line */}
            <div className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => onStepChange(index)}
                aria-current={isActive ? 'step' : undefined}
                aria-label={`Step ${index + 1}: ${step.title}`}
                className={cn(
                  'relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold transition-all duration-300 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500',
                  step.hasError
                    ? 'border-destructive bg-destructive/10 text-destructive'
                    : isActive
                      ? 'border-sky-600 bg-sky-600 text-white dark:border-sky-500 dark:bg-sky-500'
                      : isCompleted
                        ? 'border-sky-600 bg-sky-50 text-sky-700 dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-300'
                        : 'border-slate-300 bg-white text-slate-500 hover:border-slate-400 dark:border-white/20 dark:bg-navy dark:text-slate-400',
                )}
              >
                {step.hasError ? (
                  <AlertCircle className="h-4 w-4" />
                ) : isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  index + 1
                )}
              </button>

              {!isLast && (
                <div
                  aria-hidden="true"
                  className={cn(
                    'w-0.5 flex-1 my-1.5 transition-colors duration-300 ease-in-out',
                    isCompleted ? 'bg-sky-600 dark:bg-sky-500' : 'bg-slate-200 dark:bg-white/10',
                  )}
                />
              )}
            </div>

            {/* Right column: step header + collapsible step content */}
            <div className={cn('flex-1 min-w-0', !isLast ? 'pb-7' : 'pb-1')}>
              <button
                type="button"
                onClick={() => onStepChange(index)}
                className="flex w-full flex-col items-start text-left group focus-visible:outline-none"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={cn(
                      'text-sm font-bold uppercase tracking-wider transition-colors',
                      step.hasError
                        ? 'text-destructive'
                        : isActive
                          ? 'text-sky-700 dark:text-sky-400'
                          : 'text-slate-700 group-hover:text-sky-700 dark:text-slate-300 dark:group-hover:text-sky-400',
                    )}
                  >
                    {step.title}
                  </span>
                  {step.hasError && (
                    <span className="text-xs font-medium text-destructive">(Needs attention)</span>
                  )}
                </div>
                {step.description && (
                  <span className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    {step.description}
                  </span>
                )}
              </button>

              <div
                aria-hidden={!isActive}
                inert={!isActive ? true : undefined}
                className={cn(
                  'grid transition-[grid-template-rows,opacity] duration-300 ease-in-out',
                  isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none',
                )}
              >
                <div className={cn(isActive ? 'overflow-visible' : 'overflow-hidden')}>
                  <div className="mt-4 px-0.5">
                    {step.content}

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
                      <div>
                        {index > 0 && (
                          <Button
                            type="button"
                            variant="outline"
                            onClick={handlePrevious}
                            className="gap-1.5"
                          >
                            <ChevronLeft className="h-4 w-4" />
                            Previous
                          </Button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        {secondaryAction}
                        {!isLast ? (
                          <Button type="button" onClick={handleNext} className="gap-1.5">
                            Next
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        ) : (
                          submitButton
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
