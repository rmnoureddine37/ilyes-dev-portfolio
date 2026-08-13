import { siteConfig } from '../data/projects.js'
import WindowFrame from './WindowFrame.jsx'

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24">
      <div
        className="pointer-events-none absolute right-0 bottom-8 h-40 w-40 dot-grid dot-grid-corner opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <p className="mb-2 font-mono text-xs tracking-widest text-violet uppercase">
          Skills
        </p>
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Tools in the <span className="text-accent">stack</span>
        </h2>

        <WindowFrame title="skills.json" bodyClassName="p-4 sm:p-5">
          <div className="flex flex-wrap gap-2">
            {siteConfig.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-hairline bg-card-2 px-3 py-1.5 font-mono text-xs text-muted transition hover:border-accent/60 hover:text-white"
              >
                {skill}
              </span>
            ))}
          </div>
        </WindowFrame>
      </div>
    </section>
  )
}
