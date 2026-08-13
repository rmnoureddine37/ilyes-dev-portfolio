import WindowFrame from './WindowFrame.jsx'

export default function ProjectCard({ project, onSelect }) {
  const previewSrc =
    project.type === 'devweb'
      ? project.images?.[0] ?? '/images/placeholder.png'
      : project.workflows?.[0]?.screenshot ?? '/images/placeholder.png'

  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group w-full text-left transition duration-300 hover:-translate-y-1 focus-visible:outline-offset-4"
      aria-label={`Open case study: ${project.title}`}
    >
      <WindowFrame
        title={`${project.slug}.case`}
        className="h-full transition group-hover:border-accent/50"
        bodyClassName="p-0"
      >
        <img
          src={previewSrc}
          alt={`${project.title} preview screenshot`}
          loading="lazy"
          decoding="async"
          className="aspect-[16/10] w-full object-cover object-top"
        />

        <div className="space-y-3 border-t border-hairline p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-bold text-white">{project.title}</h3>
            <span className="shrink-0 font-mono text-[10px] tracking-wide text-accent uppercase">
              {project.type === 'devweb' ? 'web' : 'auto'}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-muted">{project.oneLiner}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.techStack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="rounded border border-hairline bg-card-2 px-2 py-0.5 font-mono text-[10px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </WindowFrame>
    </button>
  )
}
