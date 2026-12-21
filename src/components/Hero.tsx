import { useEffect, useRef } from 'react'
import { profile } from '../data/site'
import { gsap, prefersReducedMotion, scrollToSection } from '../lib/motion'
import { splitWords } from '../lib/split'
import photo1024 from '../assets/shivam-1024.webp'
import photo560 from '../assets/shivam-560.webp'
import { Icon } from './Icon'

const pipeline = ['Prompt', 'API route', 'NVIDIA NIM', 'Streamed answer']

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (prefersReducedMotion() || !title.current) return
    const { words, revert } = splitWords(title.current)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('[data-hero="fade"]', { opacity: 0, y: 26, duration: 0.9, stagger: 0.09 }, 0.1)
        .from(words, { yPercent: 115, duration: 1.1, stagger: 0.09, ease: 'power4.out' }, 0.25)
        .from('[data-hero="photo"]', { opacity: 0, y: 50, scale: 0.94, duration: 1.3 }, 0.2)
        .from('[data-hero="float"]', { opacity: 0, y: 20, scale: 0.9, duration: 0.9, stagger: 0.15 }, 0.9)
    }, root.current ?? undefined)

    return () => {
      ctx.revert()
      revert()
    }
  }, [])

  return (
    <section id="home" ref={root} aria-label="Introduction" className="relative flex min-h-[100svh] items-center pb-16 pt-32 sm:pt-36">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-8">
        {/* ---- copy ---- */}
        <div className="lg:col-span-7">
          <p data-hero="fade" className="chip !px-3.5 !py-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-ok opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-ok" />
            </span>
            <span className="font-mono text-[0.72rem] uppercase tracking-wider text-muted">
              {profile.location}
            </span>
          </p>

          <p data-hero="fade" className="mt-8 font-display text-lg text-muted sm:text-xl">
            Hi, I’m
          </p>
          <h1
            ref={title}
            className="mt-1 text-[clamp(3.4rem,11vw,7.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
          >
            <span className="block">Shivam</span>
            <span className="grad block">Singh</span>
          </h1>

          <div data-hero="fade" className="mt-7 flex flex-wrap items-center gap-2.5">
            <span className="chip !px-4 !py-2 text-sm">
              <Icon name="sparkles" className="size-4 text-violet" /> AI &amp; GenAI Engineer
            </span>
            <span className="chip !px-4 !py-2 text-sm">
              <Icon name="code" className="size-4 text-accent" /> Software Developer
            </span>
            <span className="chip !px-4 !py-2 text-sm">
              <Icon name="layers" className="size-4 text-cyan" /> Full-Stack
            </span>
          </div>

          <p data-hero="fade" className="mt-8 max-w-xl font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
            {profile.headline}
          </p>
          <p data-hero="fade" className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]">
            {profile.intro}
          </p>

          <div data-hero="fade" className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('projects')
              }}
              className="btn btn-accent"
            >
              Explore AI Projects <Icon name="arrowDown" className="size-4" />
            </a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Icon name="github" className="size-4" /> View GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('contact')
              }}
              className="btn btn-ghost"
            >
              <Icon name="mail" className="size-4" /> Contact Me
            </a>
          </div>

          <p data-hero="fade" className="mt-8 max-w-xl border-l-2 border-accent/60 pl-4 text-sm leading-relaxed text-muted">
            {profile.availability}
          </p>
        </div>

        {/* ---- portrait ---- */}
        <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5 lg:max-w-none">
          <div data-hero="photo" className="relative">
            <div
              className="relative isolate aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 shadow-[0_40px_90px_-30px_rgba(91,140,255,0.55)]"
              style={{ background: 'linear-gradient(160deg,#dfe8ff 0%,#e7dcff 55%,#cdf3fb 100%)' }}
            >
              <img
                src={photo1024}
                srcSet={`${photo560} 560w, ${photo1024} 1024w`}
                sizes="(min-width: 1024px) 440px, 90vw"
                width={1024}
                height={1024}
                alt="Portrait of Shivam Singh in a navy suit"
                fetchPriority="high"
                decoding="async"
                data-parallax="0.03"
                className="absolute inset-0 h-full w-full scale-[1.12] object-cover object-[50%_20%] mix-blend-multiply"
              />
            </div>

            {/* floating chips */}
            <div data-hero="float" className="absolute -left-3 top-10 sm:-left-8">
              <div className="floaty chip !gap-2 !bg-bg/80 !px-3.5 !py-2 shadow-xl backdrop-blur-md">
                <Icon name="sparkles" className="size-4 text-violet" />
                Python · OpenAI · LangChain
              </div>
            </div>
            <div data-hero="float" className="absolute -right-2 top-1/2 sm:-right-6">
              <div className="floaty chip !gap-2 !bg-bg/80 !px-3.5 !py-2 shadow-xl backdrop-blur-md [animation-delay:-2s]">
                <Icon name="code" className="size-4 text-accent" />
                React · Next.js · Spring Boot
              </div>
            </div>

            {/* mini workflow card (how AI SAM answers) */}
            <div
              data-hero="float"
              className="absolute -bottom-6 left-3 right-3 sm:-left-6 sm:right-6"
            >
              <div className="rounded-2xl border border-line bg-bg/85 p-4 shadow-2xl backdrop-blur-xl">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted">
                  How AI SAM answers
                </p>
                <ol className="mt-3 flex items-center justify-between gap-1" aria-label="AI SAM request flow">
                  {pipeline.map((step, i) => (
                    <li key={step} className="flex items-center gap-1">
                      <span className="rounded-lg border border-line bg-white/[0.05] px-2 py-1 text-[0.68rem] font-medium sm:text-xs">
                        {step}
                      </span>
                      {i < pipeline.length - 1 && (
                        <svg width="18" height="6" viewBox="0 0 18 6" aria-hidden="true" className="shrink-0 text-accent">
                          <line x1="0" y1="3" x2="18" y2="3" stroke="currentColor" strokeWidth="1.6" className="flow" />
                        </svg>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
