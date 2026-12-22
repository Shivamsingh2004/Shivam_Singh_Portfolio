import { projects, roadmap, type Project } from '../data/projects'
import { profile } from '../data/site'
import { Icon } from './Icon'
import { LiveWindow } from './LiveWindow'
import { SectionHeading } from './SectionHeading'

function Links({ project, light }: { project: Project; light?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.live && (
        <a
          href={project.live.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn ${light ? 'btn-light' : 'btn-solid'}`}
          aria-label={`${project.live.label}: ${project.title} (opens in a new tab)`}
        >
          {project.live.label} <Icon name="arrowUpRight" className="size-4" />
        </a>
      )}
      {project.code && (
        <a
          href={project.code.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-line"
          aria-label={`${project.code.label}: ${project.title} source code (opens in a new tab)`}
        >
          <Icon name="github" className="size-4" /> {project.code.label}
        </a>
      )}
    </div>
  )
}

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {items.map((s) => (
        <li key={s} className="chip">
          {s}
        </li>
      ))}
    </ul>
  )
}

/** Title / category / meta row separated by a 1px hairline, as in the studio style. */
function MetaRow({ project, index }: { project: Project; index: number }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-t border-line pt-4">
      <h3 id={`p-${project.id}`} className="text-2xl font-semibold leading-tight tracking-tight sm:text-[1.75rem]">
        {project.title}
      </h3>
      <p className="mono shrink-0 text-right text-xs text-muted">
        {project.category}
        <span className="ml-3 text-subtle">0{index + 1}</span>
      </p>
    </div>
  )
}

function Details({ project }: { project: Project }) {
  return (
    <>
      <p className="mono mt-4 text-xs text-muted">{project.kicker}</p>
      <p className="mt-4 text-lg leading-relaxed text-muted">{project.summary}</p>
      <ul className="mt-5 space-y-2.5">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-[0.95rem] leading-relaxed">
            <span className="mt-2.5 size-1 shrink-0 rounded-full bg-black" aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <Stack items={project.stack} />
      </div>
      <div className="mt-7">
        <Links project={project} />
        {project.note && <p className="mono mt-4 text-[0.7rem] normal-case tracking-normal text-subtle">{project.note}</p>}
      </div>
    </>
  )
}

/** Large two-column feature: live window beside the story. */
function Featured({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1
  return (
    <article
      id={`project-${project.id}`}
      data-reveal="up"
      aria-labelledby={`p-${project.id}`}
      className="grid min-w-0 grid-cols-1 items-start gap-8 border-t border-black pt-8 md:col-span-2 lg:grid-cols-12 lg:gap-14"
    >
      <div className={`min-w-0 lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
        <LiveWindow project={project} />
      </div>
      <div className={`min-w-0 lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
        <MetaRow project={project} index={index} />
        <Details project={project} />
      </div>
    </article>
  )
}

function Card({ project, index }: { project: Project; index: number }) {
  return (
    <article id={`project-${project.id}`} data-item aria-labelledby={`p-${project.id}`} className="flex min-w-0 flex-col">
      <LiveWindow project={project} />
      <div className="mt-6">
        <MetaRow project={project} index={index} />
        <Details project={project} />
      </div>
    </article>
  )
}

export default function Projects() {
  const featured = projects.filter((p) => p.featured)
  const others = projects.filter((p) => !p.featured)

  return (
    <section id="projects" aria-labelledby="projects-title" className="section">
      <div className="container-x">
        <SectionHeading
          index="02"
          eyebrow="AI projects"
          id="projects-title"
          intro="Every project runs live in its own small window below, so you can see the real thing without leaving the page. Hit Interact to use it, or the arrow to open it full size. AI integration comes first."
        >
          Selected work, <span className="text-subtle">running live.</span>
        </SectionHeading>

        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-24 md:grid-cols-2">
          {featured.map((p, i) => (
            <Featured key={p.id} project={p} index={i} />
          ))}
        </div>

        <div className="mt-24 grid grid-cols-1 gap-x-10 gap-y-20 md:grid-cols-2" data-stagger>
          {others.map((p, i) => (
            <Card key={p.id} project={p} index={featured.length + i} />
          ))}

          {/* planned work, clearly labelled as not built */}
          <aside
            data-item
            aria-labelledby="roadmap-title"
            className="rounded-tr-[100px] rounded-bl-xl rounded-br-xl rounded-tl-xl bg-ink p-8 text-white sm:p-10"
          >
            <p className="mono text-xs text-white/60">Planned — not built yet</p>
            <h3 id="roadmap-title" className="mt-4 text-3xl font-bold leading-none tracking-[-0.05em]">
              Next on the list
            </h3>
            <p className="mt-4 text-sm text-white/60">
              Future portfolio ideas to deepen AI positioning. These are not completed projects.
            </p>
            <ol className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {roadmap.map((r, i) => (
                <li key={r.title} className="grid gap-1 py-4 sm:grid-cols-[2.5rem_1fr]">
                  <span className="mono text-xs text-white/50">0{i + 1}</span>
                  <div>
                    <p className="font-semibold">{r.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/60">{r.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>

        <p className="mono mt-16 text-xs text-muted">
          More on{' '}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </section>
  )
}
