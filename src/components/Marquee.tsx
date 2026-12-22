import { projects } from '../data/projects'
import { scrollToSection } from '../lib/motion'
import { PreviewArt } from './PreviewArt'

/** Asymmetrical radii, cycled A → B → C, to break the grid monotony. */
const radii = [
  'rounded-tl-[100px] rounded-tr-xl rounded-b-xl',
  'rounded-tr-[100px] rounded-bl-[40px] rounded-tl-xl rounded-br-xl',
  'rounded-[40px]',
]

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 gap-6 pr-6" aria-hidden={hidden || undefined}>
      {projects.map((p, i) => (
        <li key={p.id} className="w-64 shrink-0 sm:w-72">
          <a
            href={`#project-${p.id}`}
            tabIndex={hidden ? -1 : undefined}
            onClick={(e) => {
              e.preventDefault()
              scrollToSection(`project-${p.id}`)
            }}
            className="group block"
            aria-label={`${p.title} — jump to project`}
          >
            <div
              className={`relative aspect-[5/7] overflow-hidden bg-gradient-to-b from-neutral-200 to-neutral-400 ${radii[i % radii.length]}`}
            >
              <div className="absolute inset-0 transition duration-700 ease-studio group-hover:scale-105">
                <PreviewArt project={p} />
              </div>
              <div className="absolute inset-0 bg-ink opacity-0 transition-opacity duration-700 ease-studio group-hover:opacity-90" />
              <span className="mono absolute bottom-5 left-5 right-5 text-xs text-white opacity-0 transition-opacity duration-700 ease-studio group-hover:opacity-100">
                {p.kicker}
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-3">
              <span className="text-xl font-semibold tracking-tight">{p.title.length > 22 ? p.title.slice(0, 22) + '…' : p.title}</span>
              <span className="mono text-xs text-subtle">0{i + 1}</span>
            </div>
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function Marquee() {
  return (
    <section aria-label="Selected projects" className="py-10 sm:py-16">
      <div className="container-x mono mb-8 flex items-center justify-between text-muted">
        <span>Selected work</span>
        <span>
          ({String(projects.length).padStart(2, '0')}) projects
        </span>
      </div>
      <div className="marquee-wrap overflow-hidden">
        <div className="marquee">
          <Row />
          <Row hidden />
        </div>
      </div>
    </section>
  )
}
