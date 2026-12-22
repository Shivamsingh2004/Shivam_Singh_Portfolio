import { experience } from '../data/experience'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section">
      <div className="container-x">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          id="experience-title"
          intro="Hands-on development internships working with Java, Spring Boot, React and REST APIs."
        >
          Where I’ve <span className="text-subtle">built software.</span>
        </SectionHeading>

        <ol data-stagger className="mt-20 border-t border-black">
          {experience.map((job) => (
            <li key={`${job.company}-${job.period}`} data-item>
              <article className="grid grid-cols-1 gap-6 border-b border-line py-12 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-3">
                  <p className="mono text-xs text-muted">{job.period}</p>
                  <p className="mono mt-2 flex items-center gap-2 text-xs text-subtle">
                    <Icon name="mapPin" className="size-3.5" /> {job.location}
                  </p>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{job.role}</h3>
                  <p className="mt-2 text-xl text-muted">{job.company}</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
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
                      className="btn btn-line mt-6 !min-h-10"
                    >
                      {job.link.label} <Icon name="arrowUpRight" className="size-4" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </div>

                <ul className="space-y-4 lg:col-span-4">
                  {job.points.map((pt) => (
                    <li key={pt} className="flex gap-3 leading-relaxed text-muted">
                      <span className="mt-2.5 size-1 shrink-0 rounded-full bg-black" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
