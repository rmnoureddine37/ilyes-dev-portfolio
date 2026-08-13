import { useState } from 'react'
import { getProjectsByType } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'

const TABS = [
  { id: 'devweb', label: 'Dev Web' },
  { id: 'automation', label: 'AI Automation' },
]

export default function ProjectGrid({ onSelectProject }) {
  const [activeTab, setActiveTab] = useState('devweb')
  const visibleProjects = getProjectsByType(activeTab)

  return (
    <section id="work" className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24">
      <div
        className="pointer-events-none absolute top-10 left-0 h-48 w-48 dot-grid opacity-50"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 font-mono text-xs tracking-widest text-violet uppercase">
              Selected work
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built to run in <span className="text-accent">production</span>
            </h2>
          </div>

          <div
            className="inline-flex rounded-lg border border-hairline bg-card p-1"
            role="tablist"
            aria-label="Project category"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-md px-4 py-2 font-mono text-xs transition ${
                    isActive
                      ? 'bg-card-2 text-white'
                      : 'text-muted hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
