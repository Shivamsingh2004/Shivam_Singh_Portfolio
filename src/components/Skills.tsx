import { focusAreas, marqueeTools, skillGroups } from '../data/skills'
import { Icon, type IconName } from './Icon'
import { SectionHeading } from './SectionHeading'

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Skills & tech stack"
          id="skills-title"
          intro="Applied AI is the focus; Java and React are the engineering foundation underneath it. Tools I use are separated from concepts I’m still exploring."
        >
          What I do, and <span className="grad">what I build with.</span>
        </SectionHeading>

        {/* focus areas */}
        <ul data-stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {focusAreas.map((f, i) => (
            <li
              key={f.title}
              data-item
              className={`card card-hover p-6 ${i < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}`}
            >
              <span className="grid size-11 place-items-center rounded-2xl border border-line bg-white/[0.05] text-accent">
                <Icon name={f.icon as IconName} />
              </span>
              <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* marquee */}
      <div
        data-reveal="fade"
        className="mt-20 overflow-hidden border-y border-line py-5 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
        aria-hidden="true"
      >
        <div className="marquee">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex shrink-0 items-center gap-10 pr-10">
              {marqueeTools.map((t) => (
                <li key={t} className="flex items-center gap-10 font-display text-2xl font-semibold text-fg/70 sm:text-3xl">
                  {t}
                  <span className="size-1.5 rounded-full bg-accent" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* grouped stack */}
      <div className="container-x">
        <div id="stack" className="mt-20 flex flex-wrap items-end justify-between gap-4">
          <h3 data-reveal="up" className="font-display text-2xl font-bold sm:text-3xl">
            Tech stack
          </h3>
          <ul data-reveal="fade" className="flex flex-wrap items-center gap-3 text-xs text-muted" aria-label="Legend">
            <li className="flex items-center gap-2">
              <span className="chip !py-0.5">Name</span> Working skill
            </li>
            <li className="flex items-center gap-2">
              <span className="chip chip-dashed !py-0.5">Name</span> Concept / exposure
            </li>
          </ul>
        </div>

        <div data-stagger className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g) => (
            <section key={g.title} data-item aria-label={g.title} className="card p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-white/[0.06] text-violet">
                  <Icon name={g.icon} className="size-[1.1rem]" />
                </span>
                <h4 className="font-display text-base font-semibold">{g.title}</h4>
              </div>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.skills.map((s) => (
                  <li key={s.name} className={`chip ${s.exploring ? 'chip-dashed' : ''}`}>
                    {s.name}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <p data-reveal="up" className="mt-8 max-w-2xl text-sm leading-relaxed text-muted">
          My AI work is applied: integrating existing models through APIs and building the applications around them.
        </p>
      </div>
    </section>
  )
}
