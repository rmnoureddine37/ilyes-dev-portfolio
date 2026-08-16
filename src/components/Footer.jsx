import { siteConfig } from '../data/projects.js'
import { useReveal } from '../hooks/useReveal.js'

export default function Footer() {
  const year = new Date().getFullYear()
  const ref = useReveal()

  return (
    <footer className="relative overflow-hidden border-t border-hairline px-4 py-10 sm:px-6">
      <div
        className="pointer-events-none absolute inset-0 dot-grid opacity-30"
        aria-hidden="true"
      />
      <div
        ref={ref}
        className="reveal relative mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <p className="text-sm tracking-tight text-white">{siteConfig.handle}</p>
          <p className="mt-1 text-[11px] text-muted">
            © {year} · exit code 0
          </p>
        </div>
        <p className="text-xs tracking-wide text-muted">
          Web platforms · AI automation · Algeria
        </p>
      </div>
    </footer>
  )
}
