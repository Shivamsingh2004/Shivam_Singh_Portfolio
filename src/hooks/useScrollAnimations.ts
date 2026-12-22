import { useEffect } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion'
import { splitWords } from '../lib/split'

/**
 * Page-wide scroll choreography. Components opt in with data attributes:
 *   data-split            heading words rise from a mask
 *   data-reveal="up|left|right|fade|scale"   (optional data-delay in seconds)
 *   data-stagger          children marked [data-item] reveal in sequence
 *   data-parallax="0.15"  vertical parallax (fraction of element height)
 *   data-line             element whose scaleY is scrubbed (timeline spine)
 *   data-count="2"        number counts up when it enters the viewport
 *   #scroll-progress      top progress bar
 * Everything is reverted on unmount (React StrictMode safe) and skipped entirely
 * when the visitor prefers reduced motion.
 */
export function useScrollAnimations(): void {
  useEffect(() => {
    if (prefersReducedMotion()) return

    const reverts: Array<() => void> = []

    const ctx = gsap.context(() => {
      // top progress bar
      const bar = document.getElementById('scroll-progress')
      if (bar) {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: 0.3 },
          },
        )
      }

      // headings
      gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
        const { words, revert } = splitWords(el)
        reverts.push(revert)
        gsap.from(words, {
          yPercent: 115,
          duration: 1,
          ease: 'expo.out', // closest GSAP ease to cubic-bezier(0.16, 1, 0.3, 1)
          stagger: 0.05,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      // generic reveals
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const kind = el.dataset.reveal || 'up'
        const from: gsap.TweenVars = { opacity: 0, duration: 1, ease: 'expo.out' }
        if (kind === 'up') from.y = 44
        if (kind === 'left') from.x = -48
        if (kind === 'right') from.x = 48
        if (kind === 'scale') {
          from.scale = 0.94
          from.y = 24
        }
        from.delay = Number(el.dataset.delay ?? 0)
        from.scrollTrigger = { trigger: el, start: 'top 90%', once: true }
        gsap.from(el, from)
      })

      // staggered groups
      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('[data-item]')
        if (!items.length) return
        gsap.from(items, {
          opacity: 0,
          y: 36,
          duration: 1,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: group, start: 'top 85%', once: true },
        })
      })

      // parallax
      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax ?? 0.1)
        gsap.fromTo(
          el,
          { yPercent: -amount * 100 },
          {
            yPercent: amount * 100,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      // timeline spine
      gsap.utils.toArray<HTMLElement>('[data-line]').forEach((line) => {
        gsap.fromTo(
          line,
          { scaleY: 0, transformOrigin: 'top' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: line.parentElement ?? line, start: 'top 70%', end: 'bottom 70%', scrub: true },
          },
        )
      })

      // counters
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count)
        if (!Number.isFinite(target)) return
        const state = { v: 0 }
        gsap.to(state, {
          v: target,
          duration: 1.4,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = String(Math.round(state.v))
          },
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
      })
    })

    // layout shifts from web fonts / images — recompute trigger positions
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    document.fonts?.ready.then(refresh).catch(() => undefined)

    return () => {
      window.removeEventListener('load', refresh)
      ctx.revert()
      reverts.forEach((r) => r())
    }
  }, [])
}
