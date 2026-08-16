import { useState } from 'react'
import WindowFrame from './WindowFrame.jsx'

function PreviewFallback({ title }) {
  return (
    <div className="flex aspect-[16/10] w-full flex-col justify-between bg-card-2 p-4">
      <div className="flex gap-1.5">
        <span className="h-1.5 w-8 rounded-sm bg-hairline" />
        <span className="h-1.5 w-12 rounded-sm bg-hairline/70" />
      </div>
      <div className="space-y-2">
        <div className="h-2 w-[66%] rounded-sm bg-accent/25" />
        <div className="h-2 w-1/2 rounded-sm bg-hairline" />
        <div className="h-2 w-3/4 rounded-sm bg-hairline/60" />
      </div>
      <p className="text-[10px] tracking-wide text-muted/70">{title}.preview</p>
    </div>
  )
}

export default function ProjectCard({ project, onSelect }) {
  const [imgFailed, setImgFailed] = useState(false)
  const previewSrc = project.cardImage

  const typeLabel = project.type === 'devweb' ? 'devweb' : 'automation'
  const showImage = Boolean(previewSrc) && !imgFailed

  return (
    <button
      type="button"
      id={`project-${project.slug}`}
      data-slug={project.slug}
      onClick={() => onSelect(project)}
      className="project-card group w-full scroll-mt-28 text-left transition duration-300 ease-out hover:-translate-y-1 focus-visible:outline-offset-4"
      aria-label={`Open case study: ${project.title}`}
    >
      <WindowFrame
        title={project.fileLabel}
        className="h-full transition duration-300 group-hover:border-accent/50 group-hover:shadow-[0_28px_80px_-32px_rgba(93,169,255,0.4)]"
        bodyClassName="p-0"
      >
        <div className="relative overflow-hidden border-b border-hairline">
          {showImage ? (
            <img
              src={previewSrc}
              alt={`${project.title} preview`}
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
              onError={() => setImgFailed(true)}
            />
          ) : (
            <PreviewFallback title={project.slug} />
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-70"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
              {project.title}
            </h3>
            <span className="shrink-0 text-[10px] tracking-[0.14em] text-accent uppercase">
              {typeLabel}
            </span>
          </div>
          <p className="font-body text-sm leading-relaxed text-muted">
            {project.oneLiner}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-hairline bg-card-2 px-2 py-0.5 text-[10px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="pt-2">
            <span className="project-card-cta" aria-hidden="true">
              <span className="project-card-cta-idle">VIEW CASE →</span>
              <span className="project-card-cta-hover">OPEN CASE STUDY ↗</span>
            </span>
          </div>
        </div>
      </WindowFrame>
    </button>
  )
}
