import { useCallback, useEffect, useRef, useState } from 'react'
import { navItems, profile } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { getLenis, scrollToSection } from '../lib/motion'
import { Icon } from './Icon'
import { Logo } from './Logo'

export default function Navbar() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock page scroll + make the page inert while the mobile menu is open
  useEffect(() => {
    const main = document.querySelector('main')
    const footer = document.querySelector('footer')
    if (open) {
      getLenis()?.stop()
      document.documentElement.style.overflow = 'hidden'
      main?.setAttribute('inert', '')
      footer?.setAttribute('inert', '')
      closeRef.current?.focus()
      wasOpen.current = true
    } else {
      getLenis()?.start()
      document.documentElement.style.overflow = ''
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
      if (wasOpen.current) toggleRef.current?.focus()
      wasOpen.current = false
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      main?.removeAttribute('inert')
      footer?.removeAttribute('inert')
    }
  }, [open])

  // close the menu if the viewport grows to desktop size
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => mq.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const go = useCallback((id: string) => {
    setOpen(false)
    // Lenis ignores scrollTo while stopped, so wake it before navigating
    getLenis()?.start()
    document.documentElement.style.overflow = ''
    window.setTimeout(() => scrollToSection(id), 30)
  }, [])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container-x pt-4">
          <nav
            aria-label="Primary"
            className={`flex items-center justify-between rounded-full border px-3 py-2 pl-4 transition duration-500 ${
              scrolled ? 'border-line bg-bg/70 shadow-2xl shadow-black/40 backdrop-blur-xl' : 'border-transparent'
            }`}
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault()
                go('home')
              }}
              aria-label="Shivam Singh — back to top"
              className="rounded-full"
            >
              <Logo />
            </a>

            <ul className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      go(item.id)
                    }}
                    aria-current={active === item.id ? 'location' : undefined}
                    className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      active === item.id ? 'bg-white/10 text-fg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <a
                href={profile.resume}
                download="Shivam_Singh_Resume.pdf"
                className="btn btn-ghost !min-h-10 px-4"
                aria-label="Download resume (PDF)"
              >
                <Icon name="download" className="size-4" />
                <span className="hidden sm:inline">Resume</span>
              </a>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen(true)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label="Open menu"
                className="grid size-10 place-items-center rounded-full border border-line bg-white/[0.04] lg:hidden"
              >
                <Icon name="menu" className="size-5" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        data-open={open}
        className="menu-panel fixed inset-0 z-[60] overflow-y-auto bg-bg/95 backdrop-blur-2xl lg:hidden"
      >
        <div className="container-x flex min-h-full flex-col pb-10 pt-4">
          <div className="flex items-center justify-between py-2 pl-1">
            <Logo />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid size-10 place-items-center rounded-full border border-line bg-white/[0.06]"
            >
              <Icon name="close" className="size-5" />
            </button>
          </div>

          <ul className="mt-10 flex flex-1 flex-col justify-center gap-1">
            {navItems.map((item, i) => (
              <li key={item.id} className="menu-item" style={{ transitionDelay: open ? `${200 + i * 55}ms` : '0ms' }}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    go(item.id)
                  }}
                  className="flex items-baseline gap-4 py-2 font-display text-4xl font-bold tracking-tight sm:text-5xl"
                >
                  <span className="font-mono text-xs font-normal text-accent">0{i + 1}</span>
                  <span className={active === item.id ? 'grad' : ''}>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div
            className="menu-item mt-8 flex flex-wrap items-center gap-3"
            style={{ transitionDelay: open ? '620ms' : '0ms' }}
          >
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Icon name="github" className="size-4" /> GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <Icon name="linkedin" className="size-4" /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">
              <Icon name="mail" className="size-4" /> Email
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
