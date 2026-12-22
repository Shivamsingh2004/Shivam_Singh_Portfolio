import { useRef, useState, type FormEvent } from 'react'
import { profile } from '../data/site'
import { Icon, type IconName } from './Icon'

const channels: Array<{ icon: IconName; label: string; value: string; href: string; external?: boolean }> = [
  { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: 'phone', label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: 'github', label: 'GitHub', value: 'github.com/Shivamsingh2004', href: profile.github, external: true },
  {
    icon: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/shivamsingh2004',
    href: profile.linkedin,
    external: true,
  },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      if (typeof timer.current === 'number') window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  // No backend needed: the form opens the visitor's email app with the message filled in.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const from = String(data.get('email') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()
    const subject = `Portfolio enquiry from ${name}`
    const body = `${message}\n\n— ${name}${from ? ` (${from})` : ''}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const field =
    'mt-2 w-full border-0 border-b border-black/20 bg-transparent px-0 py-3 text-lg text-black placeholder:text-subtle transition-colors duration-700 ease-studio focus:border-black focus:outline-none'

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-x">
        <p data-reveal="fade" className="mono flex items-center gap-4 text-muted">
          <span className="text-black">(07)</span>
          <span className="h-px w-10 bg-black/20" />
          Contact
        </p>
        <h2 id="contact-title" data-split className="display mt-8 max-w-[14ch]">
          Let’s build <span className="text-subtle">intelligent products.</span>
        </h2>
        <p data-reveal="up" className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          I’m interested in AI-powered applications, Generative AI, LLM integration, and software engineering
          opportunities.
        </p>

        <div className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
          <ul data-stagger className="min-w-0 border-t border-black">
            {channels.map((c) => (
              <li key={c.label} data-item className="border-b border-line">
                <a
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-5 py-6"
                >
                  <Icon name={c.icon} className="size-5 shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="mono block text-xs text-muted">{c.label}</span>
                    <span className="block truncate text-xl font-medium sm:text-2xl">{c.value}</span>
                  </span>
                  <Icon
                    name="arrowUpRight"
                    className="size-6 transition-transform duration-700 ease-studio group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                  {c.external && <span className="sr-only">(opens in a new tab)</span>}
                </a>
              </li>
            ))}
            <li data-item className="mono flex items-center gap-3 py-6 text-xs text-muted">
              <Icon name="mapPin" className="size-4" /> {profile.location}
            </li>
          </ul>

          <form onSubmit={onSubmit} className="min-w-0 space-y-8" aria-describedby="form-note">
            <div>
              <label htmlFor="c-name" className="mono text-xs text-muted">
                Your name
              </label>
              <input id="c-name" name="name" type="text" required autoComplete="name" className={field} placeholder="Jane Doe" />
            </div>
            <div>
              <label htmlFor="c-email" className="mono text-xs text-muted">
                Your email (optional)
              </label>
              <input id="c-email" name="email" type="email" autoComplete="email" className={field} placeholder="jane@company.com" />
            </div>
            <div>
              <label htmlFor="c-message" className="mono text-xs text-muted">
                Message
              </label>
              <textarea
                id="c-message"
                name="message"
                required
                rows={4}
                className={`${field} resize-y`}
                placeholder="Tell me about the role or project…"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="submit" className="btn btn-solid">
                <Icon name="send" className="size-4" /> Send message
              </button>
              <button type="button" onClick={copyEmail} className="btn btn-line">
                <Icon name={copied ? 'check' : 'copy'} className="size-4" />
                {copied ? 'Email copied' : 'Copy email'}
              </button>
              <span className="sr-only" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard' : ''}
              </span>
            </div>
            <p id="form-note" className="mono text-[0.7rem] normal-case tracking-normal text-subtle">
              Sending opens your email app with this message ready to go.
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
