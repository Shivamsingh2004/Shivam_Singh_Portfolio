import type { Project } from '../data/projects'

/**
 * Real screenshots win: put `<project-id>.webp|png|jpg` in src/assets/projects/.
 * Until then each card shows a generated, clearly-labelled illustrative preview.
 */
const shots = import.meta.glob('../assets/projects/*.{webp,png,jpg,jpeg,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>

function screenshotFor(id: string): string | undefined {
  const hit = Object.entries(shots).find(([path]) => {
    const file = path.split('/').pop() ?? ''
    return file.replace(/\.[^.]+$/, '') === id
  })
  return hit?.[1]
}

function hostOf(href?: string): string {
  if (!href) return ''
  try {
    return new URL(href).host
  } catch {
    return ''
  }
}

const bar = 'rounded-full bg-white/20'

function Art({ project }: { project: Project }) {
  if (project.category === 'AI / GenAI') {
    return (
      <div className="flex h-full flex-col gap-3 p-4 sm:p-5">
        <div className="ml-auto h-6 w-2/5 rounded-xl rounded-br-sm bg-white/25" />
        <div className="flex gap-2">
          <div className="mt-1 size-5 shrink-0 rounded-full bg-white/40" />
          <div className="flex-1 space-y-2 rounded-xl rounded-tl-sm bg-black/25 p-3">
            <div className={`h-2 w-full ${bar}`} />
            <div className={`h-2 w-11/12 ${bar}`} />
            <div className={`h-2 w-3/5 ${bar}`} />
            <div className="flex gap-1.5 pt-1">
              {[1, 2, 3].map((n) => (
                <span key={n} className="rounded bg-white/30 px-1.5 text-[0.6rem] font-semibold leading-4 text-white">
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-auto flex items-center gap-2 rounded-xl bg-black/30 px-3 py-2.5">
          <div className={`h-2 flex-1 ${bar}`} />
          <div className="size-4 rounded-full bg-white/50" />
        </div>
      </div>
    )
  }

  if (project.category === 'Research') {
    const nodes: Array<[number, number]> = [
      [12, 70],
      [30, 30],
      [52, 55],
      [72, 22],
      [88, 62],
    ]
    return (
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
        {nodes.slice(0, -1).map(([x, y], i) => (
          <line
            key={i}
            x1={x}
            y1={y}
            x2={nodes[i + 1][0]}
            y2={nodes[i + 1][1]}
            stroke="white"
            strokeOpacity=".4"
            strokeWidth=".8"
            strokeDasharray="2 2"
          />
        ))}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 2 ? 5 : 3.2} fill="white" fillOpacity={i === 2 ? 0.8 : 0.5} />
        ))}
      </svg>
    )
  }

  return (
    <div className="flex h-full flex-col gap-3 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <div className={`h-2.5 w-16 ${bar}`} />
        <div className="flex gap-2">
          <div className={`h-2 w-8 ${bar}`} />
          <div className={`h-2 w-8 ${bar}`} />
        </div>
      </div>
      <div className="flex-1 space-y-2.5 rounded-xl bg-black/25 p-4">
        <div className={`h-3 w-3/5 ${bar}`} />
        <div className={`h-2 w-4/5 ${bar}`} />
        <div className="mt-3 h-6 w-20 rounded-full bg-white/40" />
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((n) => (
          <div key={n} className="h-10 rounded-lg bg-white/20" />
        ))}
      </div>
    </div>
  )
}

export function ProjectPreview({ project, className = '' }: { project: Project; className?: string }) {
  const shot = screenshotFor(project.id)
  const host = hostOf(project.live?.href)
  const [a, b] = project.accent

  return (
    <div
      className={`group/preview relative overflow-hidden rounded-2xl border border-line bg-bg ${className}`}
      role="img"
      aria-label={
        shot ? `Screenshot of ${project.title}` : `Illustrative preview of ${project.title} (not a screenshot)`
      }
    >
      {/* browser chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-surface-2 px-3 py-2">
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="size-2 rounded-full bg-white/20" />
          <i className="size-2 rounded-full bg-white/20" />
          <i className="size-2 rounded-full bg-white/20" />
        </span>
        <span className="mx-auto max-w-[70%] truncate rounded-md bg-black/30 px-3 py-0.5 font-mono text-[0.65rem] text-muted">
          {host || 'research publication'}
        </span>
      </div>

      <div className="relative aspect-[16/10]">
        {shot ? (
          <img src={shot} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
        ) : (
          <>
            <div
              className="absolute inset-0 transition duration-700 group-hover/preview:scale-105"
              style={{ background: `linear-gradient(135deg, ${a}, ${b})` }}
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_55%)]" />
            <div className="absolute inset-0">
              <Art project={project} />
            </div>
            <span className="absolute bottom-2 right-2 rounded-full bg-black/55 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-wider text-white/80 backdrop-blur">
              Illustrative preview
            </span>
          </>
        )}
      </div>
    </div>
  )
}
