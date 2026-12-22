import { profile } from '../data/site'
import { scrollToSection } from '../lib/motion'
import { Icon } from './Icon'

const link = 'transition-opacity duration-700 ease-studio hover:opacity-60'

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-x grid gap-14 py-20 md:grid-cols-4 md:gap-10 md:py-28">
        <div className="md:col-span-2">
          <p className="text-[clamp(2.75rem,7vw,6.5rem)] font-bold leading-[0.9] tracking-[-0.05em]">
            Shivam
            <br />
            Singh
          </p>
          <p className="mt-8 max-w-md text-white/60">{profile.positioning}</p>
        </div>

        <div>
          <p className="mono text-xs text-white/50">Socials</p>
          <ul className="mt-6 space-y-3 text-lg">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={link}>
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={profile.resume} download="Shivam_Singh_Resume.pdf" className={link}>
                Resume (PDF)
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="mono text-xs text-white/50">Contact</p>
          <ul className="mt-6 space-y-3 text-lg">
            <li>
              <a href={`mailto:${profile.email}`} className={`${link} break-all`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a href={profile.phoneHref} className={link}>
                {profile.phone}
              </a>
            </li>
            <li className="text-white/60">{profile.location}</li>
          </ul>
        </div>
      </div>

      <div className="container-x">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6 text-sm text-white/60">
          <p>© {new Date().getFullYear()} Shivam Singh. All rights reserved.</p>
          <p>Built with React, Vite, Tailwind CSS, GSAP &amp; Lenis</p>
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="inline-flex items-center gap-2 transition-opacity duration-700 ease-studio hover:opacity-60"
          >
            Back to top <Icon name="arrowDown" className="size-4 rotate-180" />
          </button>
        </div>
      </div>
    </footer>
  )
}
