import { research } from '../data/experience'
import { Icon } from './Icon'

export default function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="section bg-ink text-white">
      <div className="container-x">
        <header>
          <p data-reveal="fade" className="mono flex items-center gap-4 text-white/60">
            <span className="text-white">(05)</span>
            <span className="h-px w-10 bg-white/20" />
            Research
          </p>
          <h2 id="research-title" data-split className="display mt-8 max-w-[18ch]">
            Published <span className="text-white/50">research.</span>
          </h2>
        </header>

        <article data-reveal="up" className="mt-20 grid grid-cols-1 gap-10 border-t border-white/20 pt-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-3">
            <p className="mono text-xs text-white/60">{research.date}</p>
            <p className="mono mt-2 text-xs text-white/40">Research publication</p>
          </div>
          <div className="lg:col-span-9">
            <h3 className="text-[clamp(1.75rem,4vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.05em]">
              “{research.title}”
            </h3>
            <p className="mt-6 text-lg text-white/60">{research.venue}</p>
            <p className="mt-6 max-w-2xl leading-relaxed text-white/60">
              Published research exploring an AI-driven routing framework for Delay-Tolerant Networks in
              interplanetary communication, including intelligent data transmission and network optimization.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Topics">
              {['Artificial Intelligence', 'Delay-Tolerant Networks', 'Satellite networking', 'Interplanetary communication'].map(
                (t) => (
                  <li key={t} className="chip border-white/20 text-white/80">
                    {t}
                  </li>
                ),
              )}
            </ul>
            <a href={research.href} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-10">
              Read the paper <Icon name="arrowUpRight" className="size-4" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
