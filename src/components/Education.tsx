import { achievement, credentials, education } from '../data/experience'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

export default function Education() {
  return (
    <section id="education" aria-labelledby="education-title" className="section">
      <div className="container-x">
        <SectionHeading index="06" eyebrow="Education & credentials" id="education-title">
          Learning, <span className="text-subtle">and proof of it.</span>
        </SectionHeading>

        <div className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          <div className="space-y-14 lg:col-span-6">
            <article data-reveal="up" className="border-t border-black pt-6">
              <p className="mono text-xs text-muted">{education.period}</p>
              <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{education.degree}</h3>
              <p className="mt-3 text-xl text-muted">{education.school}</p>
              <p className="mono mt-6 text-xs text-muted">
                CGPA <span className="ml-2 text-base text-black">{education.cgpa}</span>
              </p>
            </article>

            <article data-reveal="up" className="border-t border-black pt-6">
              <p className="mono flex items-center gap-2 text-xs text-muted">
                <Icon name="award" className="size-4" /> Achievement
              </p>
              <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{achievement.title}</h3>
              <p className="mt-3 text-xl text-muted">{achievement.text}</p>
            </article>
          </div>

          <div className="lg:col-span-6">
            <p className="mono border-t border-black pt-6 text-xs text-muted">Training &amp; credentials</p>
            <ul data-stagger className="mt-6 divide-y divide-line border-b border-line">
              {credentials.map((c, i) => (
                <li key={c} data-item className="flex gap-6 py-5 text-lg leading-snug">
                  <span className="mono w-8 shrink-0 pt-1 text-xs text-subtle">0{i + 1}</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
