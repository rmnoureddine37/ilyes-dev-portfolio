import { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import WorkSection from './components/WorkSection.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import Process from './components/Process.jsx'
import Skills from './components/Skills.jsx'
import ContactCTA from './components/ContactCTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [activeProject, setActiveProject] = useState(null)

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <Header />

      <main id="main">
        <div id="top">
          <Hero />
        </div>
        <WorkSection onSelectProject={setActiveProject} />
        <Process />
        <Skills />
        <ContactCTA />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </div>
  )
}
