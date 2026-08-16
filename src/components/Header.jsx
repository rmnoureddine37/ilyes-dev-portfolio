import { useEffect, useId, useState } from 'react'
import { siteConfig } from '../data/projects.js'

const NAV_LINKS = [
  { href: '#top', label: 'home/' },
  { href: '#work', label: 'work/' },
  { href: '#process', label: 'process/' },
  { href: '#skills', label: 'skills/' },
  { href: '#contact', label: 'contact/' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const menuId = useId()

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (event) => {
      if (event.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const closeMenu = () => setOpen(false)

  return (
    <header className="header-enter fixed inset-x-0 top-0 z-40 border-b border-hairline/60 bg-navy-deep/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          className="text-sm font-medium tracking-tight text-white transition-colors hover:text-accent"
          onClick={closeMenu}
        >
          {siteConfig.handle}
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.filter((link) => link.href !== '#top').map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                link.href === '#contact'
                  ? 'rounded-md border border-hairline bg-card px-3 py-1.5 text-xs tracking-wide text-white transition-colors hover:border-accent hover:text-accent'
                  : 'text-xs tracking-wide text-muted transition-colors hover:text-white'
              }
              style={
                link.href === '#contact'
                  ? { boxShadow: '0 0 16px -8px rgba(93, 169, 255, 0.4)' }
                  : undefined
              }
            >
              {link.href === '#contact' ? 'contact' : link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline bg-card text-white transition-colors hover:border-accent hover:text-accent md:hidden"
          style={{ boxShadow: open ? '0 0 18px -6px rgba(93, 169, 255, 0.55)' : undefined }}
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="relative block h-3.5 w-4" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-0.5 w-4 origin-center rounded-full bg-current transition duration-300 ${
                open ? 'translate-y-[6px] rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-[6px] h-0.5 w-4 rounded-full bg-current transition duration-300 ${
                open ? 'scale-x-0 opacity-0' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-[12px] h-0.5 w-4 origin-center rounded-full bg-current transition duration-300 ${
                open ? '-translate-y-[6px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {open ? (
        <>
          <button
            type="button"
            className="animate-backdrop-in fixed inset-0 top-14 z-30 bg-navy-deep/70 backdrop-blur-[2px] md:hidden"
            aria-label="Close menu"
            onClick={closeMenu}
          />
          <nav
            id={menuId}
            className="animate-menu-in absolute inset-x-0 top-full z-40 border-b border-hairline/80 bg-navy/95 shadow-[0_18px_40px_-24px_rgba(93,169,255,0.45)] backdrop-blur-md md:hidden"
            aria-label="Mobile"
          >
            <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
              <p className="mb-2 font-mono text-[10px] tracking-widest text-accent/80">
                {'// nav'}
              </p>
              <ul className="flex flex-col gap-0.5">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="flex items-center gap-2 rounded-md px-3 py-3 text-sm tracking-wide text-muted transition-colors hover:bg-card hover:text-accent"
                      onClick={closeMenu}
                    >
                      <span className="text-accent/70" aria-hidden="true">
                        ›
                      </span>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </>
      ) : null}
    </header>
  )
}
