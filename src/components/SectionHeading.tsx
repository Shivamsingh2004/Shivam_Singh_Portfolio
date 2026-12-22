import type { ReactNode } from 'react'

interface Props {
  index: string
  eyebrow: string
  children: ReactNode
  intro?: string
  id?: string
}

export function SectionHeading({ index, eyebrow, children, intro, id }: Props) {
  return (
    <header>
      <p data-reveal="fade" className="mono flex items-center gap-4 text-muted">
        <span className="text-black">({index})</span>
        <span className="h-px w-10 bg-black/20" />
        {eyebrow}
      </p>
      <h2 id={id} data-split className="display mt-8 max-w-[18ch]">
        {children}
      </h2>
      {intro && (
        <p data-reveal="up" className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          {intro}
        </p>
      )}
    </header>
  )
}
