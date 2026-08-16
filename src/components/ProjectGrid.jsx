import ProjectCard from './ProjectCard.jsx'

export default function ProjectGrid({ projects, onSelectProject }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <div key={project.slug} className="reveal-item">
          <ProjectCard
            project={project}
            onSelect={onSelectProject}
          />
        </div>
      ))}
    </div>
  )
}
