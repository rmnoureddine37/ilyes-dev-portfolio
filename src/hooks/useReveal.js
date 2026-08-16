import { useEffect, useRef } from 'react'

export function useReveal({ stagger = false } = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (stagger) {
      node.querySelectorAll('.reveal-item').forEach((item, index) => {
        item.style.setProperty('--reveal-delay', `${Math.min(index, 10) * 70}ms`)
      })
    }

    if (reduceMotion) {
      node.classList.add('is-visible')
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add('is-visible')
          observer.unobserve(node)
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -48px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [stagger])

  return ref
}
