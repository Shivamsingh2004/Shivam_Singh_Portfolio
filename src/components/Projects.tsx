import { projects, type Project } from '../data/projects'
import { Icon } from './Icon'
import { ProjectPreview } from './ProjectPreview'
import { SectionHeading } from './SectionHeading'

function Links({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.live && (
        <a
          href={project.live.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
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
          className="btn btn-ghost"
          aria-label={`${project.code.label}: ${project.title} source code (opens in a new tab)`}
        >
          <Icon name="github" className="size-4" /> {project.code.label}
        </a>
      )}
    </div>
  )
}

function StackChips({ items, max }: { items: string[]; max?: number }) {
  const shown = max ? items.slice(0, max) : items
  const hidden = max ? items.length - shown.length : 0
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
      {shown.map((s) => (
        <li key={s} className="chip">
          {s}
        </li>
      ))}
      {hidden > 0 && (
        <li className="chip chip-dashed" title={items.slice(max).join(', ')}>
          +{hidden}
        </li>
      )}
    </ul>
  )
}

function FeaturedCard({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1
  return (
    <article
      data-reveal="up"
      aria-labelledby={`p-${project.id}`}
      className="card card-hover grid items-center gap-8 p-4 sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8"
    >
      <div className={flip ? 'lg:order-2' : ''}>
        <ProjectPreview project={project} />
      </div>

      <div>
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
          <span className="text-accent">0{index + 1}</span>
          <span className="h-px w-8 bg-line" />
          {project.category}
        </p>
        <h3 id={`p-${project.id}`} className="mt-4 text-4xl font-bold sm:text-5xl">
          {project.title}
        </h3>
        <p className="mt-1 font-display text-lg text-accent">{project.kicker}</p>
        <p className="mt-5 leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-5 space-y-3">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-fg/85">
              <Icon name="check" className="mt-0.5 size-4 shrink-0 text-ok" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <StackChips items={project.stack} />
        </div>
        <div className="mt-7">
          <Links project={project} />
          {project.note && <p className="mt-3 text-xs text-muted">{project.note}</p>}
        </div>
      </div>
    </article>
  )
}

function ProjectCard({ project, span }: { project: Project; span: string }) {
  return (
    <article
      data-item
      aria-labelledby={`p-${project.id}`}
      className={`card card-hover flex flex-col p-4 sm:p-5 ${span}`}
    >
      <ProjectPreview project={project} />
      <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-accent">{project.category}</p>
        <h3 id={`p-${project.id}`} className="mt-2 text-2xl font-bold leading-tight">
          {project.title}
        </h3>
        <p className="mt-1 text-sm text-muted">{project.kicker}</p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-fg/80">{project.summary}</p>
        <div className="mt-5">
          <StackChips items={project.stack} max={4} />
        </div>
        <div className="mt-6">
          <Links project={project} />
          {project.note && <p className="mt-3 text-xs text-muted">{project.note}</p>}
        </div>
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
          eyebrow="Featured projects"
          id="projects-title"
          intro="AI integration comes first — then the full-stack and frontend work that supports it. Every demo and repository below opens in a new tab."
        >
          Things I’ve built with <span className="grad">AI &amp; code.</span>
        </SectionHeading>

        <div className="mt-14 space-y-8">
          {featured.map((p, i) => (
            <FeaturedCard key={p.id} project={p} index={i} />
          ))}
        </div>

        <div className="mt-20 flex items-end justify-between gap-6">
          <h3 data-reveal="up" className="font-display text-2xl font-bold sm:text-3xl">
            More work
          </h3>
          <a
            data-reveal="fade"
            href="https://github.com/Shivamsingh2004"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-fg"
          >
            All repositories on GitHub <Icon name="arrowUpRight" className="size-4" />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>

        <div data-stagger className="mt-8 grid gap-6 md:grid-cols-6">
          {others.map((p, i) => (
            // 3 + 2 layout on large screens: first three cards span 2 of 6 columns, last two span 3
            <ProjectCard key={p.id} project={p} span={i < 3 ? 'md:col-span-3 lg:col-span-2' : 'md:col-span-3'} />
          ))}
        </div>
      </div>
    </section>
  )
}
