import { useEffect, useId, useRef, useState } from 'react'
import WindowFrame from './WindowFrame.jsx'

function Gallery({ images, title }) {
  const [index, setIndex] = useState(0)
  const total = images?.length ?? 0

  if (!total) {
    return (
      <img
        src="/images/placeholder.png"
        alt={`${title} placeholder`}
        className="aspect-[16/9] w-full object-cover"
        loading="lazy"
      />
    )
  }

  return (
    <div className="relative">
      <img
        src={images[index]}
        alt={`${title} screenshot ${index + 1}`}
        className="aspect-[16/9] w-full object-cover object-top"
        loading="lazy"
      />
      {total > 1 ? (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + total) % total)}
            className="rounded-md border border-hairline bg-navy/80 px-2 py-1 font-mono text-[10px] text-white backdrop-blur"
            aria-label="Previous image"
          >
            prev
          </button>
          <span className="rounded-md border border-hairline bg-navy/80 px-2 py-1 font-mono text-[10px] text-muted backdrop-blur">
            {index + 1}/{total}
          </span>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % total)}
            className="rounded-md border border-hairline bg-navy/80 px-2 py-1 font-mono text-[10px] text-white backdrop-blur"
            aria-label="Next image"
          >
            next
          </button>
        </div>
      ) : null}
    </div>
  )
}

function SectionBlock({ label, children }) {
  return (
    <section className="space-y-2">
      <h3 className="font-mono text-xs tracking-widest text-accent uppercase">
        {label}
      </h3>
      <p className="text-sm leading-relaxed text-muted sm:text-base">{children}</p>
    </section>
  )
}

function MiniWindow({ title, src, alt }) {
  return (
    <WindowFrame
      title={title}
      className="min-w-[240px] shrink-0 sm:min-w-[280px]"
      bodyClassName="p-0"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="aspect-[16/10] w-full object-cover object-top"
      />
    </WindowFrame>
  )
}

export default function ProjectModal({ project, onClose }) {
  const titleId = useId()
  const closeRef = useRef(null)
  const isOpen = Boolean(project)

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  if (!project) return null

  const isDevWeb = project.type === 'devweb'

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-center sm:items-center sm:p-6"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-navy/80 backdrop-blur-sm"
        aria-label="Close project details"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-modal-in relative z-10 flex h-full w-full max-w-3xl flex-col sm:h-auto sm:max-h-[90vh]"
      >
        <WindowFrame
          title={`${project.slug}.case`}
          className="flex h-full flex-col rounded-none border-0 sm:rounded-xl sm:border"
          bodyClassName="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex items-start justify-between gap-4 border-b border-hairline px-4 py-3 sm:px-5">
            <div>
              <p className="font-mono text-[10px] tracking-widest text-violet uppercase">
                {isDevWeb ? 'Dev Web' : 'AI Automation'}
              </p>
              <h2 id={titleId} className="text-xl font-bold text-white sm:text-2xl">
                {project.title}
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="rounded-md border border-hairline bg-card-2 px-2.5 py-1.5 font-mono text-xs text-muted transition hover:text-white"
              aria-label="Close"
            >
              ✕
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-4 sm:p-5">
            {isDevWeb ? (
              <>
                <Gallery images={project.images} title={project.title} />
                <SectionBlock label="Problem">{project.problem}</SectionBlock>
                <SectionBlock label="Solution">{project.solution}</SectionBlock>
                <div className="space-y-2">
                  <h3 className="font-mono text-xs tracking-widest text-accent uppercase">
                    Tech stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-hairline bg-card-2 px-2 py-1 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                {project.liveLink ? (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-navy transition hover:brightness-110"
                  >
                    Visit live site
                  </a>
                ) : null}
              </>
            ) : (
              <>
                <SectionBlock label="Problem">{project.problem}</SectionBlock>
                <SectionBlock label="Solution">{project.solution}</SectionBlock>

                <div className="space-y-3">
                  <h3 className="font-mono text-xs tracking-widest text-accent uppercase">
                    Workflows
                  </h3>
                  <div className="scroll-x-quiet -mx-1 flex gap-3 overflow-x-auto px-1 pb-2">
                    {project.workflows.map((flow) => (
                      <MiniWindow
                        key={flow.name}
                        title={flow.name}
                        src={flow.screenshot}
                        alt={`${project.title} — ${flow.name}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-mono text-xs tracking-widest text-accent uppercase">
                    Results
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.results.map((result) => (
                      <MiniWindow
                        key={result.label}
                        title={result.label}
                        src={result.screenshot}
                        alt={`${project.title} — ${result.label}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-mono text-xs tracking-widest text-accent uppercase">
                    Tech stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-hairline bg-card-2 px-2 py-1 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </WindowFrame>
      </div>
    </div>
  )
}
