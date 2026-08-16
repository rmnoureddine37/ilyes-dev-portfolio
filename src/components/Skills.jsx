import { siteConfig } from '../data/projects.js'
import { useReveal } from '../hooks/useReveal.js'
import WindowFrame from './WindowFrame.jsx'

export default function Skills() {
  const ref = useReveal({ stagger: true })

  return (
    <section id="skills" className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-28">
      <div
        className="pointer-events-none absolute right-0 bottom-10 h-48 w-48 dot-grid opacity-40"
        aria-hidden="true"
      />

      <div ref={ref} className="reveal reveal-stagger relative mx-auto max-w-6xl">
        <p className="mb-3 text-[11px] tracking-[0.22em] text-violet uppercase sm:text-xs">
          SKILLS
        </p>
        <h2 className="mb-8 text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-tight text-white sm:mb-10">
          Tools in the <span className="text-accent">stack</span>
        </h2>

        <WindowFrame title="skills.json" bodyClassName="p-4 sm:p-6">
          <p className="mb-4 text-xs text-muted">
            <span className="text-accent">const</span> stack = [
          </p>
          <div className="flex flex-wrap gap-2">
            {siteConfig.skills.map((skill) => (
              <span
                key={skill}
                className="reveal-item rounded border border-hairline bg-card-2 px-3 py-1.5 text-xs text-muted transition duration-300 hover:border-accent/50 hover:text-white hover:shadow-[0_0_16px_-6px_rgba(93,169,255,0.55)]"
              >
                &ldquo;{skill}&rdquo;
              </span>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted">];</p>
        </WindowFrame>
      </div>
    </section>
  )
}
