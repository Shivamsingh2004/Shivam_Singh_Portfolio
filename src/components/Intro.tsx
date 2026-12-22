import { profile } from '../data/site'

/** Centered introductory statement (positioning + intro copy from the brief). */
export default function Intro() {
  return (
    <section aria-label="Statement" className="px-6 py-24 text-center sm:px-10 sm:py-40">
      <p data-reveal="fade" className="mono text-muted">
        {profile.roleLong}
      </p>
      <p
        data-split
        className="mx-auto mt-10 max-w-[30ch] text-[clamp(1.75rem,4.2vw,3.75rem)] font-bold leading-[0.95] tracking-[-0.05em]"
      >
        {profile.positioning}
      </p>
      <p data-reveal="up" className="mx-auto mt-12 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
        {profile.intro}
      </p>
    </section>
  )
}
