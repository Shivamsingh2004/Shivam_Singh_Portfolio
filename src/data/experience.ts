export interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  points: string[]
  tech: string[]
  link?: { label: string; href: string }
}

/** Development-related experience only, as specified in the brief. */
export const experience: ExperienceItem[] = [
  {
    role: 'Web Development Intern',
    company: 'Alcronix',
    period: 'July 2025 – September 2025',
    location: 'New Delhi, India',
    points: [
      'Collaborated remotely with senior engineering teams on web platform design and development.',
      'Worked on hands-on technical projects to strengthen practical web development skills.',
      'Followed security and confidentiality practices while working with client infrastructure.',
    ],
    tech: ['Java', 'Spring Boot', 'React.js', 'MongoDB', 'REST APIs'],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Better Fly Management Solution',
    period: 'January 2025 – March 2025',
    location: 'Delhi, India',
    points: [
      'Developed responsive user interfaces using HTML, CSS, JavaScript, and React.',
      'Integrated APIs in collaboration with backend developers.',
      'Worked on responsiveness, page performance, and cross-browser compatibility.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    link: { label: 'Visit BFMS', href: 'https://www.bfms.co.in/' },
  },
]

export const education = {
  degree: 'B.Tech — Computer Science and Engineering',
  school: 'Noida International University, Greater Noida',
  period: '2022 – 2026',
  cgpa: '7.5 / 10',
}

export const research = {
  title: 'AI-Driven Delay-Tolerant Satellite Networking for Interplanetary Communication',
  venue: 'Journal of Scientific Innovation & Advanced Research (JSIAR)',
  date: 'May 2025',
  href: 'https://jsiar.com/JSIAR-A-25-04222.html',
}

export const achievement = {
  title: '1st place — 24-hour university hackathon',
  text: 'Won first place for a Carbon Footprint Calculator.',
}

export const credentials = [
  'Samsung Innovation Campus — Full Stack Development Training',
  'Meta Professional Certificate',
  'Coursera credentials',
  'HackerRank skill certificate',
  'Agentic AI Certified Foundations Associate',
]
