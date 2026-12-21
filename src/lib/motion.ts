import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* ---- Lenis singleton so the navbar and buttons can drive smooth scrolling ---- */
let lenisInstance: Lenis | null = null

export const setLenis = (l: Lenis | null): void => {
  lenisInstance = l
}
export const getLenis = (): Lenis | null => lenisInstance

/** Smooth-scroll to a section by id (works with or without Lenis). */
export function scrollToSection(id: string): void {
  const el = document.getElementById(id)
  if (!el) return

  const done = () => {
    // keep keyboard / screen-reader focus in step with the scroll
    el.setAttribute('tabindex', '-1')
    el.focus({ preventScroll: true })
    history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`)
  }

  const lenis = getLenis()
  if (lenis) {
    lenis.scrollTo(id === 'home' ? 0 : el, { offset: id === 'home' ? 0 : -72, duration: 1.4, onComplete: done })
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
    done()
  }
}
