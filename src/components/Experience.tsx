import { experience } from '../data/experience'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience"
          id="experience-title"
          intro="Hands-on development internships where I worked with Java, Spring Boot, React and REST APIs."
        >
          Where I’ve <span className="grad">built software.</span>
        </SectionHeading>

        <div className="relative mt-14">
          {/* spine */}
          <div className="absolute bottom-0 left-[0.6rem] top-2 w-px bg-line sm:left-[0.95rem]" aria-hidden="true">
            <div data-line className="h-full w-full bg-gradient-to-b from-accent via-violet to-cyan" />
          </div>

          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`} className="relative pl-9 sm:pl-14">
                <span
                  className="absolute left-0 top-7 grid size-[1.35rem] place-items-center rounded-full border border-accent/60 bg-bg sm:left-[0.2rem]"
                  aria-hidden="true"
                >
                  <span className="size-2 rounded-full bg-accent" />
                </span>

                <article data-reveal="up" className="card card-hover p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                    <div>
                      <h3 className="text-2xl font-bold">{job.role}</h3>
                      <p className="mt-1 flex items-center gap-2 font-display text-lg text-accent">
                        <Icon name="briefcase" className="size-[1.1rem]" /> {job.company}
                      </p>
                    </div>
                    <p className="text-sm text-muted sm:text-right">
                      <span className="block font-mono text-xs uppercase tracking-wider text-fg/80">{job.period}</span>
                      <span className="mt-1 flex items-center gap-1.5 sm:justify-end">
                        <Icon name="mapPin" className="size-3.5" /> {job.location}
                      </span>
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-[0.95rem] leading-relaxed text-fg/85">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-violet" aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                      {job.tech.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                    {job.link && (
                      <a
                        href={job.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost !min-h-10"
                      >
                        {job.link.label} <Icon name="arrowUpRight" className="size-4" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
