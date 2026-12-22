import React from 'react'
import { cn } from '@/lib/utils'

interface AnimatedTruckProps {
  className?: string
}

function TruckWheel({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle r="7" fill="var(--background)" stroke="currentColor" strokeWidth="2" />
      <circle r="3.2" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.2" />
      <g className="animate-wheel-spin">
        <line x1="-2.8" y1="0" x2="2.8" y2="0" stroke="currentColor" strokeWidth="1.1" />
        <line x1="0" y1="-2.8" x2="0" y2="2.8" stroke="currentColor" strokeWidth="1.1" />
      </g>
    </g>
  )
}

/**
 * Animated Class 8 sleeper tractor & 53' dry van trailer SVG illustration.
 */
export function AnimatedTruck({ className }: AnimatedTruckProps) {
  return (
    <svg
      viewBox="0 0 180 74"
      fill="none"
      aria-hidden="true"
      className={cn('h-18 w-44 text-sky-600 dark:text-sky-400 animate-truck-enter', className)}
    >
      {/* Flowing highway surface */}
      <line
        x1="4"
        y1="66"
        x2="176"
        y2="66"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="8 6"
        className="animate-road-flow"
      />

      {/* Subtle aerodynamic wind lines */}
      <line
        x1="6"
        y1="20"
        x2="20"
        y2="20"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <line
        x1="2"
        y1="28"
        x2="18"
        y2="28"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* 53' Dry Van Trailer */}
      <rect
        x="24"
        y="10"
        width="86"
        height="39"
        rx="2"
        fill="currentColor"
        fillOpacity="0.06"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      {/* Trailer structural panel ribs */}
      <line x1="42" y1="10" x2="42" y2="49" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
      <line x1="60" y1="10" x2="60" y2="49" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
      <line x1="78" y1="10" x2="78" y2="49" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
      <line x1="96" y1="10" x2="96" y2="49" stroke="currentColor" strokeOpacity="0.18" strokeWidth="1" />
      {/* Trailer rub rail & mudflap */}
      <line x1="24" y1="45" x2="110" y2="45" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.2" />
      <path d="M27 49V57" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      {/* Landing gear */}
      <path
        d="M84 49V57M81 57H87"
        stroke="currentColor"
        strokeOpacity="0.7"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Tractor frame & fifth wheel */}
      <line x1="104" y1="53" x2="164" y2="53" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M106 53L110 49H116" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />

      {/* Exhaust stack */}
      <path
        d="M117 49V13C117 11.5 118.2 10.5 119.5 10.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Class 8 Sleeper Cab */}
      <path
        d="M119 15H136.5C138.8 15 140.8 16.5 141.5 18.7L144 27.5L157.5 30.2C160.2 30.8 162 33.1 162 35.8V53H119V15Z"
        fill="currentColor"
        fillOpacity="0.09"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Sleeper fairing window */}
      <rect
        x="123"
        y="20"
        width="7"
        height="8"
        rx="1"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.3"
      />
      {/* Windshield */}
      <path
        d="M134 19H139.2L141.8 27H134V19Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeOpacity="0.75"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Side mirror */}
      <path d="M142.5 22H145V28H142.5" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      {/* Fuel tank */}
      <rect
        x="122"
        y="47"
        width="13"
        height="6"
        rx="2.5"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      {/* Front grille & bumper & headlight */}
      <line x1="162" y1="36" x2="162" y2="50" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M159 44H162" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M158 53H165.5V49.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      {/* Trailer tandem wheels */}
      <TruckWheel cx={38} cy={57} />
      <TruckWheel cx={54} cy={57} />
      {/* Tractor drive & steer wheels */}
      <TruckWheel cx={112} cy={57} />
      <TruckWheel cx={150} cy={57} />
    </svg>
  )
}
