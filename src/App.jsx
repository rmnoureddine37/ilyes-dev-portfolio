import { useState } from 'react'
import Hero from './components/Hero.jsx'
import ProjectGrid from './components/ProjectGrid.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import Process from './components/Process.jsx'
import Skills from './components/Skills.jsx'
import ContactCTA from './components/ContactCTA.jsx'
import Footer from './components/Footer.jsx'
import { siteConfig } from './data/projects.js'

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

      <header className="fixed inset-x-0 top-0 z-40 border-b border-hairline/40 bg-navy/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a
            href="#top"
            className="font-mono text-sm font-medium tracking-tight text-white transition-colors hover:text-accent"
          >
            {siteConfig.handle}
          </a>
          <nav className="flex items-center gap-4 sm:gap-6" aria-label="Primary">
            <a
              href="#work"
              className="hidden font-mono text-xs text-muted transition-colors hover:text-white sm:inline"
            >
              Work
            </a>
            <a
              href="#process"
              className="hidden font-mono text-xs text-muted transition-colors hover:text-white sm:inline"
            >
              Process
            </a>
            <a
              href="#contact"
              className="rounded-md border border-hairline bg-card px-3 py-1.5 font-mono text-xs text-white transition-colors hover:border-accent hover:text-accent"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <div id="top">
          <Hero />
        </div>
        <ProjectGrid onSelectProject={setActiveProject} />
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
