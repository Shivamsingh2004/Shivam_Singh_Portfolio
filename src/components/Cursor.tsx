import { useEffect, useRef } from 'react'

/**
 * 32px difference-blend circle that lerps toward the pointer and scales 2.5x over
 * links and buttons. Only mounted behaviour on fine pointers (mouse / trackpad);
 * touch devices keep the normal UI. Native cursor is hidden via html.has-cursor.
 */
export default function Cursor() {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const el = outer.current
    const dot = inner.current
    if (!fine || !el || !dot) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.documentElement.classList.add('has-cursor')

    let x = -100
    let y = -100
    let cx = x
    let cy = y
    let raf = 0
    let seen = false

    const onMove = (e: PointerEvent) => {
      x = e.clientX
      y = e.clientY
      if (!seen) {
        seen = true
        cx = x
        cy = y
        el.style.opacity = '1'
      }
    }
    const onLeave = () => {
      el.style.opacity = '0'
      seen = false
    }
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null
      const hit = !!t?.closest('a, button, [role="button"], summary, label, input, textarea')
      dot.style.transform = hit ? 'scale(2.5)' : 'scale(1)'
    }

    const tick = () => {
      const k = reduced ? 1 : 0.16
      cx += (x - cx) * k
      cy += (y - cy) * k
      el.style.transform = `translate3d(${cx - 16}px, ${cy - 16}px, 0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseover', onOver, { passive: true })

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseover', onOver)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <div
      ref={outer}
      aria-hidden="true"
      className="studio-cursor pointer-events-none fixed left-0 top-0 z-[9999] size-8 opacity-0 transition-opacity duration-500 mix-blend-difference"
    >
      <div
        ref={inner}
        className="size-8 rounded-full border border-black bg-white transition-transform duration-500 ease-studio"
      />
    </div>
  )
}
