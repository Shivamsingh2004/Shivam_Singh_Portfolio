/** Custom monogram: a stroked "S" with two graph nodes. Uses currentColor so it works on white, black and under blend modes. */
export function LogoMark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <path
        d="M43 20.5c-2.2-4.6-7.4-6.5-12.2-5.6-5.2 1-8 4.6-6.6 8.6 1.3 3.7 5.6 5 9.9 6.2 4.8 1.4 8.4 3.2 8.1 7.7-.3 4.4-4.4 7.3-9.8 7.3-5.1 0-9.4-2.4-11.2-6.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="47" cy="15" r="4.5" fill="currentColor" />
      <circle cx="17" cy="49" r="4.5" fill="currentColor" />
    </svg>
  )
}

/** Lowercase wordmark per the studio style. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark />
      <span className="text-2xl font-bold leading-none tracking-tighter">shivam</span>
    </span>
  )
}
