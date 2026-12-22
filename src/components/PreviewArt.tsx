import type { Project } from '../data/projects'

const bar = 'rounded-full bg-white/60'

/** Abstract, monochrome UI sketch used inside marquee cards and as the placeholder behind live windows. */
export function PreviewArt({ project }: { project: Project }) {
  if (project.category === 'AI / GenAI') {
    return (
      <div className="flex h-full flex-col gap-3 p-5">
        <div className="ml-auto h-6 w-2/5 rounded-xl rounded-br-sm bg-black/40" />
        <div className="flex gap-2">
          <div className="mt-1 size-5 shrink-0 rounded-full bg-black/50" />
          <div className="flex-1 space-y-2 rounded-xl rounded-tl-sm bg-black/25 p-3">
            <div className={`h-2 w-full ${bar}`} />
            <div className={`h-2 w-11/12 ${bar}`} />
            <div className={`h-2 w-3/5 ${bar}`} />
            <div className="flex gap-1.5 pt-1">
              {[1, 2, 3].map((n) => (
                <span key={n} className="rounded bg-white/70 px-1.5 text-[0.6rem] font-semibold leading-4 text-black">
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-auto flex items-center gap-2 rounded-xl bg-black/30 px-3 py-2.5">
          <div className={`h-2 flex-1 ${bar}`} />
          <div className="size-4 rounded-full bg-white/80" />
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
            stroke="black"
            strokeOpacity=".45"
            strokeWidth=".8"
            strokeDasharray="2 2"
          />
        ))}
        {nodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i === 2 ? 5 : 3.2} fill="black" fillOpacity={i === 2 ? 0.8 : 0.5} />
        ))}
      </svg>
    )
  }

  return (
    <div className="flex h-full flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <div className="h-2.5 w-16 rounded-full bg-black/50" />
        <div className="flex gap-2">
          <div className="h-2 w-8 rounded-full bg-black/40" />
          <div className="h-2 w-8 rounded-full bg-black/40" />
        </div>
      </div>
      <div className="flex-1 space-y-2.5 rounded-xl bg-black/25 p-4">
        <div className={`h-3 w-3/5 ${bar}`} />
        <div className={`h-2 w-4/5 ${bar}`} />
        <div className="mt-3 h-6 w-20 rounded-full bg-white/80" />
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {[0, 1, 2].map((n) => (
          <div key={n} className="h-10 rounded-lg bg-black/30" />
        ))}
      </div>
    </div>
  )
}
