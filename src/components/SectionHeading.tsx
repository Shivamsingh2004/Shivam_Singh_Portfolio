import type { ReactNode } from 'react'

interface Props {
  eyebrow: string
  children: ReactNode
  intro?: string
  id?: string
}

export function SectionHeading({ eyebrow, children, intro, id }: Props) {
  return (
    <header className="max-w-3xl">
      <p data-reveal="fade" className="eyebrow">
        {eyebrow}
      </p>
      <h2 id={id} data-split className="section-title">
        {children}
      </h2>
      {intro && (
        <p data-reveal="up" className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {intro}
        </p>
      )}
    </header>
  )
}
