import { about } from '../data/site'
import { projects } from '../data/projects'
import { SectionHeading } from './SectionHeading'

const stats = [
  { value: projects.length, label: 'Projects showcased' },
  { value: 2, label: 'Development internships' },
  { value: 1, label: 'Published research paper' },
  { value: 1, label: 'Hackathon win (1st place)' },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="About" id="about-title">
          Turning AI capabilities into <span className="grad">useful software.</span>
        </SectionHeading>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-7">
            {about.paragraphs.map((p) => (
              <p key={p} data-reveal="up" className="text-lg leading-relaxed text-fg/85 sm:text-xl">
                {p}
              </p>
            ))}

            <dl data-reveal="up" className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.label} className="bg-surface p-5">
                  <dt className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">{f.label}</dt>
                  <dd className="mt-1.5 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div data-stagger className="grid grid-cols-2 gap-4 lg:col-span-5">
            {stats.map((s) => (
              <div key={s.label} data-item className="card card-hover flex flex-col justify-between p-6">
                <p className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
                  <span className="grad" data-count={s.value}>
                    {s.value}
                  </span>
                </p>
                <p className="mt-6 text-sm leading-snug text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
