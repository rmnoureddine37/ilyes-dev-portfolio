import { siteConfig } from '../data/projects.js'

function FloatingBadge({ label, className }) {
  return (
    <div
      className={`absolute flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-card-2 font-mono text-[10px] text-accent shadow-lg ${className}`}
      aria-hidden="true"
    >
      {label}
    </div>
  )
}

export default function Hero() {
  const { hero, whatsappUrl } = siteConfig

  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-28 sm:px-6 sm:pb-28 sm:pt-36">
      <div
        className="pointer-events-none absolute -right-8 top-16 h-64 w-64 dot-grid dot-grid-corner opacity-70 sm:h-80 sm:w-80"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-8 left-0 h-40 w-40 rounded-full border border-dashed border-hairline/60 opacity-40 sm:left-10"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl">
        <p className="animate-fade-up mb-5 font-mono text-xs tracking-widest text-accent uppercase">
          Algeria · Web + Automation
        </p>

        <h1 className="animate-fade-up max-w-4xl text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          {hero.headline}{' '}
          <span className="text-accent">{hero.headlineAccent}</span>{' '}
          {hero.headlineRest}
        </h1>

        <p className="animate-fade-up-delay mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          {hero.subheadline}
        </p>

        <div className="animate-fade-up-delay mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#work"
            className="inline-flex items-center justify-center rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-navy transition hover:brightness-110"
          >
            See the work
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg border border-hairline bg-card px-5 py-3 text-sm font-medium text-white transition hover:border-accent hover:text-accent"
          >
            Message on WhatsApp
          </a>
        </div>

        <div className="relative mt-16 hidden h-28 max-w-lg md:block" aria-hidden="true">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 420 110"
            fill="none"
          >
            <path
              d="M40 70 C120 20, 180 100, 250 55 S360 40, 390 75"
              stroke="currentColor"
              strokeDasharray="4 6"
              className="text-hairline"
            />
          </svg>
          <FloatingBadge label="API" className="left-2 top-10" />
          <FloatingBadge label="n8n" className="left-[42%] top-2 text-violet" />
          <FloatingBadge label="SQL" className="right-4 bottom-2" />
        </div>
      </div>
    </section>
  )
}
