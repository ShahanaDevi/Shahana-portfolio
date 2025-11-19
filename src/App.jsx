import React from 'react'
import Navbar from './components/Navbar'
import Landing from './components/Landing'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Internships from './components/Internships'
import Publications from './components/Publications'
import Awards from './components/Awards'
import Volunteering from './components/Volunteering'
import Resume from './components/Resume'
import Contact from './components/Contact'
import BackToTop from './components/BackToTop'

// Fade-in animation hook
import useScrollFadeIn from './hooks/useScrollFadeIn'

// Global styles
import './styles/App.css'
import './styles/Sections.css'
import './styles/Landing.css'
import './styles/Animations.css'

const App = () => {

  // Activate fade observer
  useScrollFadeIn()

  return (
    <>
      <Navbar />

      {/* Landing Section */}
      <section id="landing" className="section">
        <div className="section-content">
          <Landing />
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <div className="section-content">
          <About />
        </div>
      </section>

      {/* Education */}
      <section id="education" className="section">
        <div className="section-content">
          <Education />
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <div className="section-content">
          <Skills />
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <div className="section-content">
          <Projects />
        </div>
      </section>

      {/* Internships */}
      <section id="internships" className="section">
        <div className="section-content">
          <Internships />
        </div>
      </section>

      {/* Publications */}
      <section id="publications" className="section">
        <div className="section-content">
          <Publications />
        </div>
      </section>

      {/* Awards */}
      <section id="awards" className="section">
        <div className="section-content">
          <Awards />
        </div>
      </section>

      {/* Volunteering */}
      <section id="volunteering" className="section">
        <div className="section-content">
          <Volunteering />
        </div>
      </section>

      {/* Resume */}
      <section id="resume" className="section">
        <div className="section-content">
          <Resume />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <div className="section-content">
          <Contact />
        </div>
      </section>

      <BackToTop />
    </>
  )
}

export default App
