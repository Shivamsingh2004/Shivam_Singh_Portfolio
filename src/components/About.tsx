import { about, profile } from '../data/site'
import { focusAreas } from '../data/skills'
import { projects } from '../data/projects'
import photo1024 from '../assets/shivam-1024.webp'
import photo560 from '../assets/shivam-560.webp'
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
        <SectionHeading index="01" eyebrow="About" id="about-title">
          Useful software, <span className="text-subtle">with AI inside.</span>
        </SectionHeading>

        <div className="mt-20 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-20">
          {/* portrait */}
          <div className="lg:col-span-5">
            <div data-reveal="scale" className="lg:sticky lg:top-24">
              <div className="group aspect-[4/5] overflow-hidden rounded-tl-[100px] rounded-br-xl rounded-tr-xl rounded-bl-xl bg-neutral-200">
                <img
                  src={photo1024}
                  srcSet={`${photo560} 560w, ${photo1024} 1024w`}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  width={1024}
                  height={1024}
                  alt="Shivam Singh in a navy suit and tie"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full scale-100 object-cover object-[50%_20%] grayscale transition duration-700 ease-studio group-hover:scale-105 group-hover:grayscale-0"
                />
              </div>
              <p className="mono mt-4 flex justify-between text-xs text-muted">
                <span>{profile.name}</span>
                <span>{profile.location}</span>
              </p>
            </div>
          </div>

          {/* copy */}
          <div className="lg:col-span-7">
            <div className="space-y-6">
              {about.paragraphs.map((p) => (
                <p key={p} data-reveal="up" className="text-xl leading-relaxed sm:text-2xl sm:leading-snug">
                  {p}
                </p>
              ))}
            </div>

            <ol data-stagger className="mt-16 border-t border-line">
              {focusAreas.map((f, i) => (
                <li key={f.title} data-item className="grid gap-2 border-b border-line py-6 sm:grid-cols-[4rem_1fr_1.4fr] sm:gap-6">
                  <span className="mono text-xs text-subtle">0{i + 1}</span>
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight">{f.title}</h3>
                  <p className="text-muted">{f.text}</p>
                </li>
              ))}
            </ol>

            <dl data-reveal="up" className="mt-16 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {about.facts.map((f) => (
                <div key={f.label} className="border-t border-line pt-4">
                  <dt className="mono text-xs text-subtle">{f.label}</dt>
                  <dd className="mt-1 text-lg font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div data-stagger className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} data-item>
                  <p className="text-6xl font-bold leading-none tracking-[-0.05em]">
                    <span data-count={s.value}>{s.value}</span>
                  </p>
                  <p className="mono mt-3 text-xs text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
