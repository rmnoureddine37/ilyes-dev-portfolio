import { siteConfig } from '../data/projects.js'

export default function Footer() {
  return (
    <footer className="relative border-t border-hairline px-4 py-10 sm:px-6">
      <div
        className="pointer-events-none absolute right-4 bottom-0 h-24 w-32 dot-grid dot-grid-corner-bl opacity-50"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-sm text-white">{siteConfig.handle}</p>
        <p className="font-mono text-xs text-muted">
          Web platforms · AI automation · Algeria
        </p>
      </div>
    </footer>
  )
}
