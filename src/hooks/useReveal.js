import { useEffect, useRef, useState } from 'react'

/**
 * Lightweight pure-React IntersectionObserver hook for one-shot scroll reveals.
 * Replaces Framer Motion's whileInView with zero animation-library overhead.
 */
export function useReveal({ threshold = 0.12, rootMargin = '0px 0px -24px 0px', once = true } = {}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return true
    if (typeof IntersectionObserver === 'undefined') return true
    return false
  })

  useEffect(() => {
    if (visible && once) return undefined
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once, visible])

  return [ref, visible]
}
