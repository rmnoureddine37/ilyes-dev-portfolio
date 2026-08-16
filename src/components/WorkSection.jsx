import { getProjectsByType } from '../data/projects.js'
import { useReveal } from '../hooks/useReveal.js'
import ProjectGrid from './ProjectGrid.jsx'

function Subsection({ id, label, projects, onSelectProject }) {
  const ref = useReveal({ stagger: true })

  return (
    <div id={id} ref={ref} className="reveal reveal-stagger scroll-mt-24">
      <div className="mb-6 flex items-baseline justify-between gap-4 sm:mb-8">
        <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          <span className="text-accent">~/</span>
          {label}
        </h3>
        <p className="shrink-0 text-[11px] tracking-wide text-muted">
          {String(projects.length).padStart(2, '0')} files
        </p>
      </div>
      <ProjectGrid projects={projects} onSelectProject={onSelectProject} />
    </div>
  )
}

export default function WorkSection({ onSelectProject }) {
  const headerRef = useReveal()
  const webProjects = getProjectsByType('devweb')
  const automationProjects = getProjectsByType('automation')

  return (
    <section id="work" className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-24 left-0 h-56 w-56 dot-grid opacity-35"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <div ref={headerRef} className="reveal mb-14 max-w-2xl sm:mb-16">
          <p className="mb-3 text-[11px] tracking-[0.22em] text-violet uppercase sm:text-xs">
            SELECTED WORK
          </p>
          <h2 className="text-[clamp(1.85rem,5vw,3.25rem)] font-bold leading-[1.05] tracking-tight text-white">
            Built to run in{' '}
            <span className="text-accent glow-text-accent">production</span>
          </h2>
          <p className="font-body mt-5 max-w-lg text-base leading-relaxed text-muted">
            Web platforms first, then the automations that keep them moving —
            one continuous body of work.
          </p>
        </div>

        <div className="space-y-20 sm:space-y-24">
          <Subsection
            id="dev-web"
            label="Web Development"
            projects={webProjects}
            onSelectProject={onSelectProject}
          />

          <div
            className="h-px w-full bg-gradient-to-r from-transparent via-hairline to-transparent"
            aria-hidden="true"
          />

          <Subsection
            id="automation"
            label="AI Automation"
            projects={automationProjects}
            onSelectProject={onSelectProject}
          />
        </div>
      </div>
    </section>
  )
}
