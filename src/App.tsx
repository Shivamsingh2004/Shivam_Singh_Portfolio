import About from './components/About'
import Contact from './components/Contact'
import Cursor from './components/Cursor'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Intro from './components/Intro'
import Marquee from './components/Marquee'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Research from './components/Research'
import Skills from './components/Skills'
import { useScrollAnimations } from './hooks/useScrollAnimations'
import { useSmoothScroll } from './hooks/useSmoothScroll'

export default function App() {
  useSmoothScroll()
  useScrollAnimations()

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div
        id="scroll-progress"
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[70] h-px origin-left bg-white mix-blend-difference"
      />
      <Cursor />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <Intro />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Research />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
