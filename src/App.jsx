import React from 'react'
import Navbar                from './components/Navbar'
import Hero                  from './components/Hero'
import About                 from './components/About'
import Projects              from './components/Projects'
import Skills                from './components/Skills'
import Contact               from './components/Contact'
import Footer                from './components/Footer'
import WaveSection           from './components/WaveSection'
import ThemeToggle           from './components/ThemeToggle'
import ParticleWaveBackground from './components/ParticleWaveBackground'

function App() {
  return (
    <>
      {/* Fixed wave particle canvas — visible from About section downward */}
      <ParticleWaveBackground />

      <Navbar />
      <ThemeToggle />

      <main>
        {/* Hero has its own Three.js canvas + a solid bg block so the
            particle wave behind it stays hidden in this section only */}
        <Hero />

        <WaveSection />
        <About />
        <WaveSection flip={true} />
        <Projects />
        <WaveSection />
        <Skills />
        <WaveSection flip={true} />
        <Contact />
      </main>

      <Footer />
    </>
  )
}

export default App