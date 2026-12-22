/**
 * Projects, in display order. AI SAM leads, followed by the other AI work.
 * Descriptions are taken from the brief; nothing here is invented.
 *
 * Links: a project only shows a button when a URL was supplied for it.
 *  - Task Manager: the brief says "Confirm repository URL before publishing",
 *    so it has no GitHub button until you add `code` below.
 *  - The research paper has no source code, so it has a "Read paper" link only.
 *
 * Live windows: every card with a `live` link shows that site in a small embedded
 * window. A site that forbids embedding (X-Frame-Options / CSP frame-ancestors) will
 * show blank there; the "open live" arrow and Live Demo button always work.
 */
export type ProjectCategory = 'AI / GenAI' | 'Full-Stack' | 'Frontend' | 'Research' | 'Web Platform'

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  title: string
  kicker: string
  category: ProjectCategory
  featured?: boolean
  summary: string
  highlights: string[]
  stack: string[]
  live?: ProjectLink
  code?: ProjectLink
  /** Gradient used for the generated preview. */
  accent: [string, string]
  /** Short note shown under the buttons. */
  note?: string
}

export const projects: Project[] = [
  {
    id: 'ai-sam',
    title: 'AI SAM',
    kicker: 'AI Chat & Research Assistant',
    category: 'AI / GenAI',
    featured: true,
    summary:
      'An AI chat and research assistant built with Next.js, TypeScript, Tailwind CSS and NVIDIA NIM APIs, deployed on Vercel.',
    highlights: [
      'Streaming responses through server-side API routes, keeping API keys off the client, with automatic model selection and fallback.',
      'Research mode with numbered citations, plus document Q&A across PDF, DOCX, XLSX and CSV files.',
      'Voice input, browser-based chat history and optional Supabase email authentication in a responsive UI.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'NVIDIA NIM APIs', 'Supabase', 'Vercel'],
    live: { label: 'Live Demo', href: 'https://ai-sam-six.vercel.app/' },
    code: { label: 'GitHub', href: 'https://github.com/Shivamsingh2004/AI-SAM' },
    accent: ['#5b8cff', '#8b5cf6'],
  },
  {
    id: 'resume-intellect',
    title: 'ResumeIntellect',
    kicker: 'AI Resume Analyzer',
    category: 'AI / GenAI',
    featured: true,
    summary:
      'An AI-powered resume analysis experience designed to evaluate resume content, skill alignment, and formatting, and present improvement suggestions.',
    highlights: [
      'Evaluates resume content, skill alignment and formatting.',
      'Presents clear improvement suggestions to the user.',
      'Built as a React frontend with AI integration.',
    ],
    stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'AI integration'],
    live: { label: 'Live Demo', href: 'https://ai-resume-frontend-eosin-phi.vercel.app/' },
    code: { label: 'GitHub', href: 'https://github.com/Shivamsingh2004/Ai-resume-frontend' },
    accent: ['#22d3ee', '#5b8cff'],
  },
  {
    id: 'delay-tolerant-networking',
    title: 'AI-Driven Delay-Tolerant Satellite Networking',
    kicker: 'Research Publication · JSIAR · May 2025',
    category: 'Research',
    summary:
      'Published research exploring an AI-driven routing framework for Delay-Tolerant Networks in interplanetary communication, including intelligent data transmission and network optimization.',
    highlights: [
      'Published in the Journal of Scientific Innovation & Advanced Research (JSIAR), May 2025.',
    ],
    stack: [
      'Artificial Intelligence',
      'Delay-Tolerant Networks',
      'Satellite networking',
      'Interplanetary communication',
    ],
    live: { label: 'Read Paper', href: 'https://jsiar.com/JSIAR-A-25-04222.html' },
    accent: ['#8b5cf6', '#22d3ee'],
    note: 'Research publication — no source repository.',
  },
  {
    id: 'task-manager',
    title: 'Task Manager',
    kicker: 'Full-Stack Application',
    category: 'Full-Stack',
    summary:
      'A task-management and productivity application with user authentication, task organization, priority/status tracking, and workflow features.',
    highlights: [
      'Demonstrates software engineering and REST API integration.',
      'User authentication with task organization and priority/status tracking.',
    ],
    stack: ['React.js', 'REST API', 'Authentication', 'Tailwind CSS'],
    live: { label: 'Live Demo', href: 'https://task-frontend-xi-kohl.vercel.app/login' },
    accent: ['#34d399', '#22d3ee'],
    note: 'The demo opens on the sign-in page.',
  },
  {
    id: 'cineverse',
    title: 'Cineverse',
    kicker: 'Frontend / API Integration',
    category: 'Frontend',
    summary:
      'An interactive movie discovery interface featuring media browsing, movie details, and a responsive user experience.',
    highlights: ['Media browsing with movie detail views.', 'Responsive layout powered by REST API data.'],
    stack: ['React.js', 'JavaScript', 'REST APIs', 'Tailwind CSS'],
    live: { label: 'Live Demo', href: 'https://cineverse-frontend-theta.vercel.app/' },
    code: { label: 'GitHub', href: 'https://github.com/Shivamsingh2004/cineverse-frontend' },
    accent: ['#f472b6', '#8b5cf6'],
  },
  {
    id: 'spylt',
    title: 'Spylt',
    kicker: 'Web Application',
    category: 'Frontend',
    summary: 'A modern, product-focused web experience with responsive layouts and interactive sections.',
    highlights: ['Responsive layouts across screen sizes.', 'Interactive, product-focused sections.'],
    stack: ['React.js', 'Tailwind CSS', 'JavaScript', 'Vercel'],
    live: { label: 'Live Demo', href: 'https://spylt-flax.vercel.app/' },
    code: { label: 'GitHub', href: 'https://github.com/Shivamsingh2004/Spylt' },
    accent: ['#fb923c', '#f472b6'],
  },
  {
    id: 'bfms',
    title: 'BFMS',
    kicker: 'Better Fly Management Solution · Web Platform',
    category: 'Web Platform',
    summary: 'A web platform for workforce, HR, and talent-management workflows.',
    highlights: [
      'My contribution: responsive user interfaces and API integration as Frontend Developer Intern (Jan–Mar 2025).',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'React'],
    live: { label: 'Live Site', href: 'https://www.bfms.co.in/' },
    code: { label: 'GitHub', href: 'https://github.com/Shivamsingh2004/BFMS' },
    accent: ['#5b8cff', '#34d399'],
  },
]

/**
 * Future ideas from the brief: "These are future portfolio ideas, not completed projects."
 * They are shown on the site under a clear "Planned — not built yet" label.
 */
export const roadmap = [
  {
    title: 'RAG Knowledge Assistant',
    text: 'Upload PDFs, chunk and embed documents, retrieve relevant passages, answer with citations, and evaluate retrieval quality.',
  },
  {
    title: 'AI Support Ticket Classifier',
    text: 'Classify incoming tickets, summarize context, recommend responses, and expose a REST API.',
  },
  {
    title: 'LLM Evaluation Dashboard',
    text: 'Compare model responses against a small test set using accuracy, relevance, latency, and cost measures.',
  },
  {
    title: 'Agentic Workflow Demo',
    text: 'Build a bounded multi-step agent with tool calling, clear permissions, logs, and human approval for consequential actions.',
  },
] as const
