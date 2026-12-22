import { useCallback, useEffect, useRef, useState } from 'react'
import { navItems, profile } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { getLenis, scrollToSection } from '../lib/motion'
import { Icon } from './Icon'
import { Logo } from './Logo'

export default function Navbar() {
  const active = useActiveSection()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)

  // lock page scroll + make the page inert while the menu is open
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

  const go = useCallback((id: string) => {
    setOpen(false)
    // Lenis ignores scrollTo while stopped, so wake it before navigating
    getLenis()?.start()
    document.documentElement.style.overflow = ''
    window.setTimeout(() => scrollToSection(id), 30)
  }, [])

  return (
    <>
      {/* Fixed header: difference blend keeps it legible over any background */}
      <header className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="flex items-center justify-between px-6 py-6 sm:px-10">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              go('home')
            }}
            aria-label="Shivam Singh — back to top"
          >
            <Logo />
          </a>

          <div className="flex items-center gap-5">
            <a
              href={profile.resume}
              download="Shivam_Singh_Resume.pdf"
              aria-label="Download resume (PDF)"
              className="mono hidden items-center gap-2 text-xs sm:inline-flex"
            >
              <Icon name="download" className="size-4" /> Resume
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label="Open menu"
              className="mono inline-flex items-center gap-3 text-xs"
            >
              <span className="hidden sm:inline">Menu</span>
              <Icon name="plus" className="size-7" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen menu */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        data-open={open}
        className="menu-panel fixed inset-0 z-[60] overflow-y-auto bg-ink text-white"
      >
        <div className="flex min-h-full flex-col px-6 pb-10 pt-6 sm:px-10">
          <div className="flex items-center justify-between">
            <Logo />
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="mono inline-flex items-center gap-3 text-xs"
            >
              <span className="hidden sm:inline">Close</span>
              <Icon name="plus" className="size-7 rotate-45" strokeWidth={1.5} />
            </button>
          </div>

          <ul className="mt-10 flex flex-1 flex-col justify-center">
            {navItems.map((item, i) => (
              <li
                key={item.id}
                className="menu-item border-b border-white/10"
                style={{ transitionDelay: open ? `${250 + i * 60}ms` : '0ms' }}
              >
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    go(item.id)
                  }}
                  aria-current={active === item.id ? 'location' : undefined}
                  className={`group flex items-baseline gap-6 py-3 text-[clamp(2.25rem,6.5vw,5.5rem)] font-bold leading-none tracking-[-0.05em] transition-opacity duration-700 ease-studio sm:py-4 ${
                    active === item.id ? '' : 'text-white/50 hover:text-white'
                  }`}
                >
                  <span className="mono w-8 text-xs font-normal text-white/50">0{i + 1}</span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div
            className="menu-item mono mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs"
            style={{ transitionDelay: open ? '800ms' : '0ms' }}
          >
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
            <a href={profile.resume} download="Shivam_Singh_Resume.pdf">
              Resume (PDF)
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
