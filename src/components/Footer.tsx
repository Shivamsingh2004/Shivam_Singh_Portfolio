import { navItems, profile } from '../data/site'
import { scrollToSection } from '../lib/motion'
import { Icon } from './Icon'
import { Logo } from './Logo'

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="container-x flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-muted">
            {profile.roleLong}. Based in {profile.location}.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(item.id)
                  }}
                  className="text-muted transition-colors hover:text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (opens in a new tab)"
            className="grid size-11 place-items-center rounded-full border border-line bg-white/[0.04] transition hover:border-white/25 hover:bg-white/[0.08]"
          >
            <Icon name="github" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (opens in a new tab)"
            className="grid size-11 place-items-center rounded-full border border-line bg-white/[0.04] transition hover:border-white/25 hover:bg-white/[0.08]"
          >
            <Icon name="linkedin" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send an email"
            className="grid size-11 place-items-center rounded-full border border-line bg-white/[0.04] transition hover:border-white/25 hover:bg-white/[0.08]"
          >
            <Icon name="mail" />
          </a>
        </div>
      </div>

      <div className="container-x mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted">
        <p>© {new Date().getFullYear()} Shivam Singh. All rights reserved.</p>
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
        >
          Back to top <Icon name="arrowDown" className="size-3.5 rotate-180" />
        </button>
      </div>
    </footer>
  )
}
