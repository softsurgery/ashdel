import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-bold tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-sky-600 text-white',
        navy: 'border-slate-700 bg-slate-800 text-slate-50',
        emerald: 'border-transparent bg-emerald-600 text-white',
        amber: 'border-transparent bg-amber-600 text-white',
        steel: 'border-transparent bg-[#1B4965] text-sky-200',
        outlineEmerald: 'border-emerald-400/70 bg-emerald-500/20 text-emerald-300 rounded-full',
        outlineAmber: 'border-amber-400/70 bg-amber-500/20 text-amber-200 rounded-full',
        outlineSky: 'border-sky-300/70 bg-sky-500/20 text-sky-200 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
