import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import About from './components/About'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Interests from './components/Interests'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import ScrollToTop from './components/ScrollToTop'
import Skills from './components/Skills'
import ScrollProgress from './components/ScrollProgress'
import FloatingSocials from './components/FloatingSocials'

export default function App() {
  const [ready, setReady] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <Loader onDone={() => setReady(true)} />
      <a href="#main" className="sr-only z-[60] rounded-full bg-wine px-5 py-3 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero ready={ready} />
        <About />
        <Education />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <Interests />
        <Contact />
      </main>
      <Footer />
      <FloatingSocials />
      <ScrollToTop />
    </MotionConfig>
  )
}
