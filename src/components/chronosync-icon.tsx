import * as React from "react"
import { SVGProps } from "react"

export const ChronoSyncIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <defs>
      <radialGradient id="grad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 0.8 }} />
        <stop offset="100%" style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 0 }} />
      </radialGradient>
      <filter id="blur">
        <feGaussianBlur in="SourceGraphic" stdDeviation="0.5" />
      </filter>
    </defs>
    <circle cx={12} cy={12} r={10} fill="url(#grad)" filter="url(#blur)" />
    <circle cx={12} cy={12} r={10} stroke="hsl(var(--primary))" strokeOpacity={0.3} />
    <path d="M12 6v6l4 2" strokeWidth={1.5} />
    <circle cx={12} cy={12} r={1.5} fill="hsl(var(--primary))" />
    <path d="M12 2v2M12 20v2M2 12h2M20 12h2" opacity={0.5} strokeWidth={1} />
  </svg>
)
