import { useEffect, useRef, useState } from 'react'
import type { Project } from '../data/projects'
import { Icon } from './Icon'
import { PreviewArt } from './PreviewArt'

/** The embedded site is rendered at a real desktop viewport, then scaled down to fit the card. */
const VIEW_W = 1280
const VIEW_H = 960 // 4:3 to match the card

function hostOf(href: string): string {
  try {
    return new URL(href).host
  } catch {
    return href
  }
}

/**
 * A small "window" showing the real, live project.
 *  - Loads lazily when it gets near the viewport.
 *  - Grayscale until hovered (colour comes only from the project itself), 700ms studio easing.
 *  - Non-interactive by default so page scrolling never gets trapped; "Interact" switches it on.
 *  - Sites that forbid embedding render blank here — the arrow link always opens them in a new tab.
 */
export function LiveWindow({ project }: { project: Project }) {
  const wrap = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.3)
  const [near, setNear] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [interactive, setInteractive] = useState(false)

  const href = project.live?.href ?? ''

  // size the virtual viewport to the card width
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const update = () => setScale(el.clientWidth / VIEW_W)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // lazy-load the iframe once it is close to the viewport
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // while interacting, show the normal cursor (iframes can't feed the custom cursor)
  useEffect(() => {
    const root = document.documentElement
    if (interactive) root.classList.add('native-cursor')
    return () => {
      if (interactive) root.classList.remove('native-cursor')
    }
  }, [interactive])

  return (
    <div className="group/win">
      <div className="overflow-hidden rounded-xl border border-line bg-white">
        {/* window chrome */}
        <div className="flex items-center gap-3 border-b border-line bg-neutral-50 px-3 py-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <i className="size-2 rounded-full bg-black/20" />
            <i className="size-2 rounded-full bg-black/20" />
            <i className="size-2 rounded-full bg-black/20" />
          </span>
          <span className="mono min-w-0 flex-1 truncate rounded bg-black/5 px-3 py-0.5 text-center text-[0.65rem] normal-case tracking-normal text-muted">
            {hostOf(href)}
          </span>
          <button
            type="button"
            onClick={() => setInteractive((v) => !v)}
            aria-pressed={interactive}
            aria-label={`${interactive ? 'Stop interacting with' : 'Interact with'} the ${project.title} live window`}
            className="mono rounded-full border border-black/20 px-3 py-0.5 text-[0.65rem] duration-700 ease-studio hover:bg-black hover:text-white"
            style={{ transitionProperty: 'background-color, color' }}
          >
            {interactive ? 'Done' : 'Interact'}
          </button>
        </div>

        {/* viewport */}
        <div ref={wrap} className="group relative aspect-[4/3] overflow-hidden bg-neutral-200">
          {/* placeholder shown until the live site has loaded */}
          <div
            className={`absolute inset-0 bg-gradient-to-b from-neutral-200 to-neutral-400 transition-opacity duration-700 ease-studio ${
              loaded ? 'opacity-0' : 'opacity-100'
            }`}
            aria-hidden="true"
          >
            <PreviewArt project={project} />
            <span className="mono absolute inset-x-0 bottom-4 text-center text-[0.65rem] text-black/60">
              {near ? 'Loading live site…' : 'Live window'}
            </span>
          </div>

          <div
            className={`absolute left-0 top-0 origin-top-left transition duration-700 ease-studio ${
              interactive ? '' : 'grayscale group-hover:scale-105 group-hover:grayscale-0'
            } ${loaded ? 'opacity-100' : 'opacity-0'}`}
            style={{ width: VIEW_W, height: VIEW_H }}
          >
            <div className="origin-top-left" style={{ width: VIEW_W, height: VIEW_H, transform: `scale(${scale})` }}>
              {near && (
                <iframe
                  src={href}
                  title={`Live preview of ${project.title}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                  tabIndex={interactive ? 0 : -1}
                  onLoad={() => setLoaded(true)}
                  className={`block border-0 bg-white ${interactive ? '' : 'pointer-events-none'}`}
                  style={{ width: VIEW_W, height: VIEW_H }}
                />
              )}
            </div>
          </div>

          {/* hover overlay: black at 10% */}
          <div
            className={`pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-700 ease-studio ${
              interactive ? '' : 'group-hover:bg-black/10'
            }`}
          />

          {/* top-right arrow: open the real site */}
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} in a new tab`}
            className="absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-white text-black opacity-0 shadow-sm transition-opacity duration-700 ease-studio focus-visible:opacity-100 group-hover:opacity-100"
          >
            <Icon name="arrowUpRight" className="size-5" />
          </a>
        </div>
      </div>
    </div>
  )
}
