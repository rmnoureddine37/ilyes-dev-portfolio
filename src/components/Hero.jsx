import { useEffect, useRef } from 'react'
import { siteConfig } from '../data/projects.js'
import { scrollToWork } from '../lib/scroll.js'
import BackgroundNodes from './BackgroundNodes.jsx'

export default function Hero() {
  const { hero, whatsappUrl } = siteConfig
  const accent = hero.headlineAccent
  const accentIndex = hero.headline.indexOf(accent)
  const before = accentIndex >= 0 ? hero.headline.slice(0, accentIndex) : hero.headline
  const after = accentIndex >= 0 ? hero.headline.slice(accentIndex + accent.length) : ''
  const nodesLayerRef = useRef(null)

  useEffect(() => {
    const layer = nodesLayerRef.current
    if (!layer) return undefined
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 640)
        layer.style.transform = `translate3d(0, ${y * 0.07}px, 0)`
        layer.style.opacity = String(Math.max(0.42, 1 - y / 980))
      })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <section
      className="hero-section relative overflow-hidden bg-navy-deep px-4 pt-28 pb-28 sm:px-6 sm:pt-36 sm:pb-32 lg:pt-40 lg:pb-36"
      aria-labelledby="hero-heading"
    >
      <div
        ref={nodesLayerRef}
        className="hero-nodes-layer pointer-events-none absolute inset-0 hidden lg:block"
      >
        <BackgroundNodes />
      </div>

      <div
        className="hero-ambient pointer-events-none absolute -left-[8%] top-[8%] h-[min(58vw,22rem)] w-[min(72vw,32rem)] rounded-full bg-[radial-gradient(circle,rgba(93,169,255,0.16)_0%,rgba(93,169,255,0.05)_42%,transparent_70%)] blur-3xl lg:-left-[12%] lg:top-[4%] lg:h-[min(72vw,30rem)] lg:w-[min(86vw,42rem)] lg:bg-[radial-gradient(circle,rgba(93,169,255,0.2)_0%,rgba(93,169,255,0.06)_38%,transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[6%] top-[16%] hidden h-[min(42vw,20rem)] w-[min(42vw,20rem)] rounded-full bg-[radial-gradient(circle,rgba(155,140,255,0.12)_0%,transparent_68%)] blur-3xl lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 opacity-[0.12] sm:h-48 sm:w-48 lg:h-72 lg:w-72 lg:opacity-[0.34]"
        aria-hidden="true"
      >
        <div className="dot-grid h-full w-full" />
      </div>
      <div
        className="hero-window-corner pointer-events-none absolute left-4 top-24 hidden h-44 w-44 sm:left-6 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-hairline to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <div className="max-w-[36rem] lg:max-w-[39rem]">
          <p className="hero-enter hero-enter-1 mb-4 font-mono text-[11px] tracking-[0.24em] text-violet uppercase sm:mb-5 sm:text-xs">
            {hero.eyebrow}
          </p>

          {hero.status ? (
            <p className="hero-enter hero-enter-2 mb-6 inline-flex items-center gap-2 rounded-md border border-hairline bg-card/50 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-muted uppercase sm:mb-7 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-terminal-green shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
              {hero.status}
            </p>
          ) : null}

          <h1 id="hero-heading" className="hero-headline hero-enter hero-enter-3">
            {before}
            {accentIndex >= 0 ? (
              <span className="text-accent glow-text-accent">{accent}</span>
            ) : null}
            {after}
          </h1>

          <div className="hero-subheadline hero-enter hero-enter-4 mt-6 max-w-[32rem] text-[0.975rem] leading-[1.65] sm:mt-7 sm:text-lg">
            <p>{hero.subheadline}</p>
            {hero.subheadlineMore ? (
              <p className="mt-3">{hero.subheadlineMore}</p>
            ) : null}
          </div>

          <div className="hero-enter hero-enter-5 mt-10 sm:mt-12">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch sm:gap-3.5">
              <button
                type="button"
                onClick={() => scrollToWork()}
                className="hero-cta-primary inline-flex min-h-[3.4rem] items-center justify-center gap-3 rounded-md px-7 font-mono text-sm font-semibold tracking-tight text-navy-deep sm:min-w-[13rem]"
              >
                {hero.primaryCta}
                <span className="hero-cta-mark" aria-hidden="true">
                  →
                </span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message on WhatsApp"
                className="hero-cta-secondary inline-flex min-h-[3.4rem] items-center justify-center gap-3 rounded-md px-7 font-mono text-sm font-medium tracking-tight sm:min-w-[15rem]"
              >
                <span className="hero-cta-node" aria-hidden="true" />
                {hero.secondaryCta}
              </a>
            </div>
            {hero.ctaCaption ? (
              <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-muted uppercase sm:text-[11px]">
                {hero.ctaCaption}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
