import { marqueeTools, skillGroups } from '../data/skills'
import { profile } from '../data/site'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="container-x">
        <SectionHeading
          index="03"
          eyebrow="Skills & tech stack"
          id="skills-title"
          intro="Applied AI is the focus; Java and React are the engineering foundation under it. Tools I use are kept separate from concepts I’m still exploring."
        >
          What I build with, <span className="text-subtle">honestly.</span>
        </SectionHeading>

        <div className="mono mt-12 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted" data-reveal="fade">
          {profile.coreThemes.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <div data-reveal="fade" className="mono mt-10 flex flex-wrap items-center gap-6 text-xs text-muted" aria-label="Legend">
          <span className="flex items-center gap-2">
            <span className="chip normal-case tracking-normal">Name</span> Working skill
          </span>
          <span className="flex items-center gap-2">
            <span className="chip chip-dashed normal-case tracking-normal">Name</span> Concept / exposure
          </span>
        </div>

        <dl data-stagger className="mt-8 border-t border-black">
          {skillGroups.map((g) => (
            <div
              key={g.title}
              data-item
              className="grid gap-4 border-b border-line py-8 md:grid-cols-[16rem_1fr] md:gap-10"
            >
              <dt className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
                <Icon name={g.icon} className="size-5 text-subtle" />
                {g.title}
              </dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li key={s.name} className={`chip text-sm ${s.exploring ? 'chip-dashed' : ''}`}>
                      {s.name}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>

        <p data-reveal="up" className="mt-10 max-w-2xl text-muted">
          My AI work is applied: integrating existing models through APIs and building the applications around them.
        </p>
      </div>

      {/* tech marquee, 30s linear, pauses on hover */}
      <div className="marquee-wrap mt-24 overflow-hidden border-y border-line py-8" aria-hidden="true">
        <div className="marquee">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex shrink-0 items-center gap-10 pr-10">
              {marqueeTools.map((t) => (
                <li key={t} className="flex items-center gap-10 text-[clamp(2.5rem,6vw,5.5rem)] font-bold leading-none tracking-[-0.05em]">
                  {t}
                  <span className="size-2 rounded-full bg-black" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
