/**
 * Skills & tech stack, from the brief. Items the brief marks as concepts, basics
 * or "listed exposure" are flagged `exploring` so the site never overstates depth.
 * LangGraph is deliberately NOT listed (the brief says to add it only after hands-on use).
 */
export interface Skill {
  name: string
  /** true = concept / basics / exposure rather than day-to-day hands-on use */
  exploring?: boolean
}

export interface SkillGroup {
  title: string
  icon: 'sparkles' | 'layers' | 'code' | 'server' | 'layout' | 'database' | 'terminal' | 'book'
  skills: Skill[]
}

export const focusAreas = [
  {
    title: 'Applied AI',
    text: 'Exploring LLM-powered features, prompt design, and AI application workflows.',
    icon: 'sparkles',
  },
  {
    title: 'LLM integration',
    text: 'Connecting application interfaces and services with model APIs.',
    icon: 'zap',
  },
  {
    title: 'RAG foundations',
    text: 'Understanding retrieval-based responses and vector database concepts.',
    icon: 'layers',
  },
  {
    title: 'Full-stack foundations',
    text: 'Developing responsive interfaces and integrating REST APIs and databases.',
    icon: 'code',
  },
  {
    title: 'Engineering mindset',
    text: 'Debugging, structured problem-solving, collaboration, and continuous learning.',
    icon: 'terminal',
  },
] as const

export const skillGroups: SkillGroup[] = [
  {
    title: 'AI / GenAI',
    icon: 'sparkles',
    skills: [
      { name: 'OpenAI API' },
      { name: 'LLM integration' },
      { name: 'Generative AI' },
      { name: 'Prompt engineering' },
      { name: 'AI chatbots' },
      { name: 'RAG concepts', exploring: true },
      { name: 'AI agents (basics)', exploring: true },
    ],
  },
  {
    title: 'Frameworks & retrieval',
    icon: 'layers',
    skills: [
      { name: 'LangChain', exploring: true },
      { name: 'ChromaDB', exploring: true },
      { name: 'Pinecone', exploring: true },
      { name: 'Vector database concepts', exploring: true },
    ],
  },
  {
    title: 'Programming',
    icon: 'code',
    skills: [
      { name: 'Python' },
      { name: 'Java' },
      { name: 'JavaScript (ES6+)' },
      { name: 'TypeScript' },
      { name: 'SQL' },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Spring Boot' },
      { name: 'Spring MVC' },
      { name: 'Spring Security' },
      { name: 'Spring Data JPA' },
      { name: 'Hibernate' },
      { name: 'REST APIs' },
      { name: 'Maven' },
    ],
  },
  {
    title: 'Frontend',
    icon: 'layout',
    skills: [
      { name: 'React.js' },
      { name: 'Next.js' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Tailwind CSS' },
      { name: 'Redux Toolkit' },
      { name: 'Axios' },
    ],
  },
  {
    title: 'Databases',
    icon: 'database',
    skills: [{ name: 'MongoDB' }, { name: 'MySQL' }, { name: 'PostgreSQL' }],
  },
  {
    title: 'Tools',
    icon: 'terminal',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Docker' },
      { name: 'Postman' },
      { name: 'Vercel' },
      { name: 'Render' },
      { name: 'IntelliJ IDEA' },
      { name: 'VS Code' },
    ],
  },
  {
    title: 'Foundations',
    icon: 'book',
    skills: [
      { name: 'OOP' },
      { name: 'DSA' },
      { name: 'DBMS' },
      { name: 'Operating systems' },
      { name: 'Computer networks' },
      { name: 'MVC' },
      { name: 'SOLID' },
      { name: 'Debugging' },
      { name: 'Agile / SDLC' },
    ],
  },
]

/** Strip shown as a scrolling marquee — tools used in the projects above. */
export const marqueeTools = [
  'Next.js',
  'TypeScript',
  'React',
  'Tailwind CSS',
  'Python',
  'OpenAI API',
  'NVIDIA NIM',
  'Supabase',
  'Spring Boot',
  'Java',
  'MongoDB',
  'REST APIs',
  'Docker',
  'Vercel',
]
