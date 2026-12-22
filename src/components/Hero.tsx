import { useEffect, useRef } from 'react'
import { profile } from '../data/site'
import { gsap, prefersReducedMotion, scrollToSection } from '../lib/motion'
import { splitWords } from '../lib/split'
import photo560 from '../assets/shivam-560.webp'
import { Icon } from './Icon'

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (prefersReducedMotion() || !title.current) return
    // staggered letter reveal: every character slides up out of its mask
    const { words, revert } = splitWords(title.current, { chars: true })

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from(words, { yPercent: 115, duration: 1.2, stagger: 0.045 }, 0.15).from(
        '[data-hero="fade"]',
        { opacity: 0, y: 24, duration: 1, stagger: 0.08 },
        0.5,
      )
    }, root.current ?? undefined)

    return () => {
      ctx.revert()
      revert()
    }
  }, [])

  return (
    <section
      id="home"
      ref={root}
      aria-label="Introduction"
      className="relative flex min-h-[80svh] flex-col items-center justify-center px-6 pb-16 pt-36 text-center sm:px-10"
    >
      <div data-hero="fade" className="flex items-center gap-4">
        <img
          src={photo560}
          width={560}
          height={560}
          alt="Portrait of Shivam Singh"
          fetchPriority="high"
          className="size-16 rounded-full object-cover object-[50%_20%] grayscale transition duration-700 ease-studio hover:scale-105 hover:grayscale-0 sm:size-20"
        />
        <p className="mono text-left text-muted">
          Hi, I’m
          <br />
          <span className="text-black">{profile.role}</span>
        </p>
      </div>

      <h1
        ref={title}
        className="mt-8 whitespace-nowrap text-[12vw] font-bold leading-[0.9] tracking-[-0.05em]"
      >
        Shivam Singh
      </h1>

      <p data-hero="fade" className="mt-8 max-w-2xl text-xl leading-snug text-muted sm:text-2xl">
        {profile.headline}
      </p>

      <div data-hero="fade" className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('projects')
          }}
          className="btn btn-solid"
        >
          Explore AI Projects <Icon name="arrowDown" className="size-4" />
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          <Icon name="github" className="size-4" /> View GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('contact')
          }}
          className="btn btn-line"
        >
          <Icon name="mail" className="size-4" /> Contact Me
        </a>
      </div>

      <p data-hero="fade" className="mono mt-10 flex max-w-3xl items-start gap-3 text-left text-xs text-muted sm:items-center">
        <span className="relative mt-1.5 flex size-2 shrink-0 sm:mt-0">
          <span className="pulse-dot absolute inline-flex size-full rounded-full bg-black" />
          <span className="relative inline-flex size-2 rounded-full bg-black" />
        </span>
        {profile.availability}
      </p>

      <p data-hero="fade" className="mono absolute bottom-6 left-6 right-6 hidden justify-center gap-x-5 text-xs text-subtle md:flex">
        {profile.coreThemes.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </p>
    </section>
  )
}
