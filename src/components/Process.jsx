import { siteConfig } from '../data/projects.js'
import { useReveal } from '../hooks/useReveal.js'
import WindowFrame from './WindowFrame.jsx'

export default function Process() {
  const ref = useReveal({ stagger: true })

  return (
    <section id="process" className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline to-transparent"
        aria-hidden="true"
      />

      <div ref={ref} className="reveal reveal-stagger mx-auto max-w-6xl">
        <p className="mb-3 text-[11px] tracking-[0.22em] text-violet uppercase sm:text-xs">
          PROCESS
        </p>
        <h2 className="mb-10 max-w-xl text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-tight text-white sm:mb-12">
          How the work <span className="text-accent">gets done</span>
        </h2>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.processSteps.map((step) => (
            <li key={step.id} className="reveal-item">
              <WindowFrame
                title={step.file}
                className="h-full transition duration-300 hover:border-accent/40 hover:shadow-[0_20px_60px_-36px_rgba(93,169,255,0.35)]"
                bodyClassName="space-y-3 p-4 sm:p-5"
              >
                <p className="text-xs text-accent">
                  <span className="text-muted">$</span> {step.command}
                </p>
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  {step.label}
                </h3>
                <p className="font-body text-sm leading-relaxed text-muted">
                  {step.description}
                </p>
                <p className="text-[11px] text-terminal-green">✓ complete</p>
              </WindowFrame>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
