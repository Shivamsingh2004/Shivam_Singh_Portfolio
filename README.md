# Shivam Singh — Portfolio

Bold editorial black-and-white portfolio for an AI & Full-Stack developer, with every project running live in a small embedded window.
**React 19 · Vite 7 · TypeScript · Tailwind CSS v4 · GSAP + ScrollTrigger · Lenis**

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build → dist/
npm run preview      # serve the production build locally
npm run check:links  # test every external URL in src/data/*.ts
```

Requires Node 20.19+ (Vite 7).

## Deploy on Vercel

1. Push this folder to a GitHub repo and **Import Project** in Vercel — the framework (Vite),
   build command and `dist` output are already set in `vercel.json`.
   Or from the CLI: `npx vercel --prod`.
2. *(Optional, recommended)* In Vercel → Settings → Environment Variables add
   `SITE_URL=https://your-domain.com`. At build time this injects the canonical URL and the
   absolute `og:image` / `twitter:image` URLs. On `*.vercel.app` they are filled in automatically
   from `VERCEL_PROJECT_PRODUCTION_URL`. Nothing is injected if neither is known (no placeholder URLs).

## Where everything lives

| What | File |
|---|---|
| Name, contact details, GitHub / LinkedIn, resume path | `src/data/site.ts` |
| Projects, live + code links, stack, descriptions | `src/data/projects.ts` |
| Skills & tech stack | `src/data/skills.ts` |
| Experience, education, research, credentials | `src/data/experience.ts` |
| Colours, fonts, buttons | `src/index.css` (`@theme` block) |
| Smooth scroll + scroll animations | `src/hooks/useSmoothScroll.ts`, `src/hooks/useScrollAnimations.ts` |
| Live window, marquee, cursor | `src/components/LiveWindow.tsx`, `Marquee.tsx`, `Cursor.tsx` |
| Resume PDF, favicon, social image | `public/` |

## Project links — status

Every URL below was copied **verbatim from your DOCX brief**. Edit them in `src/data/projects.ts`.
Run `npm run check:links` from a machine with normal internet access to test each one;
it exits non-zero if any link is broken (LinkedIn blocks bots, so it is reported as "manual").

| Project | Live | Code |
|---|---|---|
| AI SAM | https://ai-sam-six.vercel.app/ | https://github.com/Shivamsingh2004/AI-SAM |
| ResumeIntellect | https://ai-resume-frontend-eosin-phi.vercel.app/ | https://github.com/Shivamsingh2004/Ai-resume-frontend |
| Delay-Tolerant Networking paper | https://jsiar.com/JSIAR-A-25-04222.html | — (publication) |
| Task Manager | https://task-frontend-xi-kohl.vercel.app/login | **none — repo URL not provided** |
| Cineverse | https://cineverse-frontend-theta.vercel.app/ | https://github.com/Shivamsingh2004/cineverse-frontend |
| Spylt | https://spylt-flax.vercel.app/ | https://github.com/Shivamsingh2004/Spylt |
| BFMS | https://www.bfms.co.in/ | https://github.com/Shivamsingh2004/BFMS |

**AI SAM:** your DOCX's visible text points at the ResumeIntellect URL/repo, but its hidden link
targets are `ai-sam-six.vercel.app` and `github.com/Shivamsingh2004/AI-SAM`. The hidden targets are used.
If AI SAM is actually served from another address, change the two lines in `projects.ts`.

**Task Manager:** to show a GitHub button, add
`code: { label: 'GitHub', href: '<repo url>' }` to its entry in `src/data/projects.ts`.

## Live project windows

Each project card embeds the real site in a small browser-style window (`src/components/LiveWindow.tsx`):
it loads lazily as it scrolls into view, is grayscale until hovered, and is non-interactive by default so
page scrolling never gets trapped. **Interact** makes the window usable; the top-right arrow opens the site
full size in a new tab. Until a site has loaded, a monochrome placeholder is shown.

If a site sets `X-Frame-Options` / `frame-ancestors`, browsers refuse to embed it and the window stays blank
or shows a browser error. That can only be fixed on that site; the arrow and **Live Demo** button always work.
(The research paper at jsiar.com and bfms.co.in are the likeliest to refuse.)

## Design system

Per the supplied style prompt: Inter, pure #000 / #fff with #525252 and #737373 greys, `#0A0A0A` footer,
mono uppercase metadata, `cubic-bezier(0.16, 1, 0.3, 1)` easing (>= 500ms) on every hover, 1px borders only,
difference-blend fixed header and custom 32px cursor (fine pointers only), asymmetrical-radius marquee cards,
word/letter mask reveals, and 30s pause-on-hover marquees. Edit tokens in the `@theme` block of `src/index.css`.

## Content notes (from your brief)

- Recruiter-era roles (Droisys, Headfield) and recruitment skills are not included anywhere.
- **CGPA 7.5 / 10** is shown as supplied, but the brief says *"verify before publishing"*. Edit or remove it in `src/data/experience.ts` (`education.cgpa`) and `src/components/Education.tsx`.
- LangChain, ChromaDB, Pinecone, RAG concepts and AI-agent basics are shown as *concept / exposure*
  (dashed chips). LangGraph is intentionally not listed.
- The four "Suggested next projects" appear in a black card labelled **Planned — not built yet** (`roadmap` in `src/data/projects.ts`); they are never presented as completed work.
- `public/Shivam_Singh_Resume.pdf` was generated from the brief's content only. Replace it with
  your own resume by dropping a PDF at the same path.
- The contact form has no backend: it opens the visitor's email app pre-filled.

## Accessibility & performance

Skip link, semantic landmarks, visible focus rings, focus-trapped/inert mobile menu closable with Esc,
`aria-current` on the active section, descriptive labels on every external link, and full
`prefers-reduced-motion` support (Lenis and GSAP are skipped; content is shown immediately).
Hero image is `fetchpriority=high` with responsive `srcset`; iframes and the About photo are lazy. The custom cursor only activates on mouse / trackpad devices.
