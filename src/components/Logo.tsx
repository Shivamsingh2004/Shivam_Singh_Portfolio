import { useId } from 'react'

/** Custom monogram: a stroked "S" with two graph nodes — a nod to AI workflows. */
export function LogoMark({ className = 'size-9' }: { className?: string }) {
  const gid = `lg${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={gid} x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5b8cff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="16" fill="#0a0b10" />
      <rect x="1" y="1" width="62" height="62" rx="15" fill="none" stroke={`url(#${gid})`} strokeOpacity=".55" strokeWidth="2" />
      <path
        d="M43 20.5c-2.2-4.6-7.4-6.5-12.2-5.6-5.2 1-8 4.6-6.6 8.6 1.3 3.7 5.6 5 9.9 6.2 4.8 1.4 8.4 3.2 8.1 7.7-.3 4.4-4.4 7.3-9.8 7.3-5.1 0-9.4-2.4-11.2-6.6"
        fill="none"
        stroke={`url(#${gid})`}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="16" r="4" fill="#22d3ee" />
      <circle cx="18" cy="48" r="4" fill="#22d3ee" fillOpacity=".85" />
    </svg>
  )
}

export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="font-display text-lg font-bold tracking-tight">
        Shivam<span className="text-accent">.</span>
      </span>
    </span>
  )
}
