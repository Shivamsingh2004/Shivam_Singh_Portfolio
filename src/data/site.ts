/**
 * Single source of truth for personal details and external links.
 * Every URL here was supplied in the Shivam_Singh_AI_Focused_Portfolio_Brief.docx.
 * `npm run check:links` reads this file and the other data files to test them.
 */
export const profile = {
  name: 'Shivam Singh',
  firstName: 'Shivam',
  role: 'AI & Full-Stack Developer',
  roleLong: 'AI / Generative AI Developer | Software Engineer',
  tagline:
    'A developer portfolio centered on building practical AI-powered applications, integrating LLMs into software, and combining AI capabilities with strong full-stack foundations.',
  positioning:
    'Computer Science graduate focused on applied AI, Generative AI, LLM integration, and full-stack application development.',
  coreThemes: ['Python', 'OpenAI API', 'LLMs', 'RAG', 'LangChain', 'React.js', 'Java / Spring Boot', 'APIs'],
  headline: 'Building intelligent applications with AI and modern software engineering.',
  intro:
    'I’m a Computer Science and Engineering graduate interested in applied AI and Generative AI. I build software experiences using modern web technologies and explore ways to integrate large language models into real-world applications. My interests include LLM integration, retrieval-augmented generation, AI-powered workflows, and full-stack development.',
  availability:
    'Open to AI Developer, Generative AI Developer, Junior LLM Engineer, and Software Developer opportunities.',
  location: 'Noida, Uttar Pradesh, India',
  email: 'shivamgovindsingh1@gmail.com',
  phone: '+91 9730704061',
  phoneHref: 'tel:+919730704061',
  github: 'https://github.com/Shivamsingh2004',
  linkedin: 'https://www.linkedin.com/in/shivamsingh2004/',
  resume: '/Shivam_Singh_Resume.pdf',
} as const

export const about = {
  paragraphs: [
    'My focus is on building useful software that brings AI capabilities into everyday workflows. I have worked with frontend and backend technologies and have explored AI integrations using OpenAI APIs, LangChain, and RAG concepts.',
    'I enjoy understanding a problem, designing an application around it, integrating the right APIs, and improving the experience through iteration.',
  ],
  facts: [
    { label: 'Based in', value: 'Noida, India' },
    { label: 'Degree', value: 'B.Tech, Computer Science & Engineering' },
    { label: 'University', value: 'Noida International University' },
    { label: 'Looking for', value: 'AI / GenAI & Software roles' },
  ],
} as const

/** Navigation per the brief: Home · About · AI Projects · Skills · Experience · Research · Education · Contact */
export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'AI Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'research', label: 'Research' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const

export type SectionId = (typeof navItems)[number]['id']
