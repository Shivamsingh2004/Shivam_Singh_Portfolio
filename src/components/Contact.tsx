import { useRef, useState, type FormEvent } from 'react'
import { profile } from '../data/site'
import { Icon, type IconName } from './Icon'
import { SectionHeading } from './SectionHeading'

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

  // No backend is needed: the form opens the visitor's email app with the message filled in.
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
    'mt-2 w-full rounded-2xl border border-line bg-white/[0.04] px-4 py-3 text-[0.95rem] text-fg placeholder:text-muted/70 transition focus:border-accent focus:bg-white/[0.07] focus:outline-none focus:ring-2 focus:ring-accent/40'

  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="container-x">
        <div className="card relative overflow-hidden p-7 sm:p-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 size-80 rounded-full bg-accent/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 size-80 rounded-full bg-violet/20 blur-3xl"
          />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Contact"
                id="contact-title"
                intro="I’m interested in AI-powered applications, Generative AI, LLM integration, and software engineering opportunities."
              >
                Let’s build <span className="grad">intelligent products.</span>
              </SectionHeading>

              <ul data-stagger className="mt-10 space-y-3">
                {channels.map((c) => (
                  <li key={c.label} data-item>
                    <a
                      href={c.href}
                      {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-white/[0.03] p-4 transition hover:border-white/25 hover:bg-white/[0.07]"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-accent">
                        <Icon name={c.icon} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                          {c.label}
                        </span>
                        <span className="block truncate font-medium">{c.value}</span>
                      </span>
                      <Icon
                        name="arrowUpRight"
                        className="size-4 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                      />
                      {c.external && <span className="sr-only">(opens in a new tab)</span>}
                    </a>
                  </li>
                ))}
                <li data-item className="flex items-center gap-3 px-1 pt-2 text-sm text-muted">
                  <Icon name="mapPin" className="size-4" /> {profile.location}
                </li>
              </ul>
            </div>

            <div>
              <form onSubmit={onSubmit} className="space-y-5" aria-describedby="form-note">
                <div>
                  <label htmlFor="c-name" className="text-sm font-medium">
                    Your name
                  </label>
                  <input id="c-name" name="name" type="text" required autoComplete="name" className={field} placeholder="Jane Doe" />
                </div>
                <div>
                  <label htmlFor="c-email" className="text-sm font-medium">
                    Your email <span className="text-muted">(optional)</span>
                  </label>
                  <input id="c-email" name="email" type="email" autoComplete="email" className={field} placeholder="jane@company.com" />
                </div>
                <div>
                  <label htmlFor="c-message" className="text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    required
                    rows={6}
                    className={`${field} resize-y`}
                    placeholder="Tell me about the role or project…"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button type="submit" className="btn btn-accent">
                    <Icon name="send" className="size-4" /> Send message
                  </button>
                  <button type="button" onClick={copyEmail} className="btn btn-ghost">
                    <Icon name={copied ? 'check' : 'copy'} className="size-4" />
                    {copied ? 'Email copied' : 'Copy email'}
                  </button>
                  <span className="sr-only" role="status" aria-live="polite">
                    {copied ? 'Email address copied to clipboard' : ''}
                  </span>
                </div>
                <p id="form-note" className="text-xs text-muted">
                  Sending opens your email app with this message ready to go.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
