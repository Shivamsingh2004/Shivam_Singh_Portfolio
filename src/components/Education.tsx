import { achievement, credentials, education, research } from '../data/experience'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Research, education & credentials" id="education-title">
          Learning, <span className="grad">published &amp; proven.</span>
        </SectionHeading>

        <div data-stagger className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* degree */}
          <article data-item className="card card-hover p-7 lg:col-span-5">
            <span className="grid size-12 place-items-center rounded-2xl border border-line bg-white/[0.05] text-accent">
              <Icon name="graduation" className="size-6" />
            </span>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted">{education.period}</p>
            <h3 className="mt-2 text-2xl font-bold leading-snug">{education.degree}</h3>
            <p className="mt-2 text-muted">{education.school}</p>
          </article>

          {/* research */}
          <article data-item className="card card-hover relative overflow-hidden p-7 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-violet/20 blur-3xl"
            />
            <span className="grid size-12 place-items-center rounded-2xl border border-line bg-white/[0.05] text-violet">
              <Icon name="fileText" className="size-6" />
            </span>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Research · {research.date}
            </p>
            <h3 className="mt-2 text-2xl font-bold leading-snug">“{research.title}”</h3>
            <p className="mt-2 text-muted">{research.venue}</p>
            <a
              href={research.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-6"
            >
              Read the paper <Icon name="arrowUpRight" className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </article>

          {/* achievement */}
          <article data-item className="card card-hover p-7 lg:col-span-5">
            <span className="grid size-12 place-items-center rounded-2xl border border-line bg-white/[0.05] text-ok">
              <Icon name="award" className="size-6" />
            </span>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-muted">Achievement</p>
            <h3 className="mt-2 text-2xl font-bold leading-snug">{achievement.title}</h3>
            <p className="mt-2 text-muted">{achievement.text}</p>
          </article>

          {/* credentials */}
          <article data-item className="card p-7 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Training &amp; credentials</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {credentials.map((c) => (
                <li key={c} className="flex gap-3 text-[0.95rem] leading-snug text-fg/85">
                  <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent" />
                  {c}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}
