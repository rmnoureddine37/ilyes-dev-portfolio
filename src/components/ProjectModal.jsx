import { useEffect, useId, useRef, useState } from 'react'
import WindowFrame from './WindowFrame.jsx'

function Gallery({ images, title }) {
  const [index, setIndex] = useState(0)
  const [failed, setFailed] = useState({})
  const total = images?.length ?? 0

  if (!total) {
    return (
      <div className="flex min-h-[120px] items-center justify-center bg-card-2 text-sm text-muted">
        {title}.preview unavailable
      </div>
    )
  }

  const currentFailed = failed[index]

  return (
    <div className="relative overflow-hidden rounded-md border border-hairline bg-card-2">
      {currentFailed ? (
        <div className="flex min-h-[120px] items-center justify-center text-sm text-muted">
          {title} · image {index + 1}
        </div>
      ) : (
        <img
          src={images[index]}
          alt={`${title} screenshot ${index + 1}`}
          className="mx-auto block h-auto w-auto max-w-full"
          loading="lazy"
          onError={() => setFailed((prev) => ({ ...prev, [index]: true }))}
        />
      )}
      {total > 1 ? (
        <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + total) % total)}
            className="rounded border border-hairline bg-navy-deep/90 px-2.5 py-1 text-[10px] text-white backdrop-blur"
            aria-label="Previous image"
          >
            prev
          </button>
          <span className="rounded border border-hairline bg-navy-deep/90 px-2.5 py-1 text-[10px] text-muted backdrop-blur">
            {index + 1}/{total}
          </span>
          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % total)}
            className="rounded border border-hairline bg-navy-deep/90 px-2.5 py-1 text-[10px] text-white backdrop-blur"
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
      <h3 className="text-[11px] tracking-[0.18em] text-accent uppercase">{label}</h3>
      <p className="font-body text-sm leading-relaxed text-muted sm:text-base">{children}</p>
    </section>
  )
}

function MiniWindow({ title, src, alt }) {
  const [failed, setFailed] = useState(false)

  return (
    <WindowFrame title={title} className="w-full" bodyClassName="p-0">
      {failed ? (
        <div className="flex min-h-[80px] items-center justify-center bg-card-2 px-3 text-center text-xs text-muted">
          {title}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="mx-auto block h-auto w-auto max-w-full"
          onError={() => setFailed(true)}
        />
      )}
    </WindowFrame>
  )
}

export default function ProjectModal({ project, onClose }) {
  const titleId = useId()
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const isOpen = Boolean(project)

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = dialogRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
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
        className="animate-backdrop-in absolute inset-0 bg-navy-deep/85 backdrop-blur-sm"
        aria-label="Close project details"
        onClick={onClose}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-modal-in relative z-10 flex h-full w-full max-w-3xl flex-col sm:h-auto sm:max-h-[90vh]"
      >
        <WindowFrame
          title={project.fileLabel}
          className="flex h-full flex-col rounded-none border-0 sm:rounded-lg sm:border"
          bodyClassName="flex min-h-0 flex-1 flex-col"
        >
          <div className="flex items-start justify-between gap-4 border-b border-hairline px-4 py-3 sm:px-5">
            <div>
              <p className="text-[10px] tracking-[0.18em] text-violet uppercase">
                {isDevWeb ? 'Dev Web' : 'AI Automation'}
              </p>
              <h2
                id={titleId}
                className="text-xl font-bold tracking-tight text-white sm:text-2xl"
              >
                {project.title}
              </h2>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} live site (opens in new tab)`}
                  className="hero-cta-primary inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-navy-deep uppercase sm:px-3.5 sm:text-[11px]"
                >
                  <span>Live site</span>
                  <span className="hero-cta-mark" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : null}
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="rounded border border-hairline bg-card-2 px-2.5 py-1.5 text-xs text-muted transition hover:border-accent/50 hover:text-white"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-4 sm:p-5">
            {isDevWeb ? (
              <>
                <Gallery images={project.images} title={project.title} />
                <SectionBlock label="Problem">{project.problem}</SectionBlock>
                <SectionBlock label="Solution">{project.solution}</SectionBlock>
                <div className="space-y-2">
                  <h3 className="text-[11px] tracking-[0.18em] text-accent uppercase">
                    Tech stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-hairline bg-card-2 px-2 py-1 text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <>
                <SectionBlock label="Problem">{project.problem}</SectionBlock>
                <SectionBlock label="Solution">{project.solution}</SectionBlock>

                <div className="space-y-3">
                  <h3 className="text-[11px] tracking-[0.18em] text-accent uppercase">
                    Workflows
                  </h3>
                  <div className="flex flex-col gap-3">
                    {(project.workflows ?? []).map((flow, index) => (
                      <MiniWindow
                        key={`${flow.name}-${index}`}
                        title={flow.name}
                        src={flow.screenshot}
                        alt={`${project.title} — ${flow.name}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-[11px] tracking-[0.18em] text-accent uppercase">
                    Results
                  </h3>
                  <div className="flex flex-col gap-3">
                    {(project.results ?? []).map((result, index) => (
                      <MiniWindow
                        key={`${result.label}-${index}`}
                        title={result.label}
                        src={result.screenshot}
                        alt={`${project.title} — ${result.label}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-[11px] tracking-[0.18em] text-accent uppercase">
                    Tech stack
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-hairline bg-card-2 px-2 py-1 text-[11px] text-muted"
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
