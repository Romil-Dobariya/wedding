import { useEffect, useRef, useState } from 'react'

/**
 * Luxury Gold Tapping-Hand Interactive Hint:
 * Supports subtle gestures:
 * - mode="tap" (bobbing finger + expanding golden ripple ring)
 * - mode="scratch" (gliding back-and-forth across gold foil)
 * - mode="swipe" (gliding left-right across photo pages)
 * - mode="slide-x" (bold horizontal left-right drag cue for opening doors)
 * - mode="pull" (pulling outward on the sacred scroll thread)
 */
export function TapHandHint({
  label = '',
  mode = 'tap',
  tone = 'gold',
  className = '',
  compact = false,
}) {
  const isLight = tone === 'light'
  const animClass =
    mode === 'scratch'
      ? 'tap-hand-scratch'
      : mode === 'swipe'
        ? 'tap-hand-swipe'
        : mode === 'slide-x'
          ? 'tap-hand-slide-x'
          : mode === 'pull'
            ? 'tap-hand-pull'
            : 'tap-hand-icon'

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none inline-flex flex-col items-center select-none ${className}`}
    >
      <span className="relative flex items-center justify-center">
        {mode === 'tap' && (
          <span
            className={`tap-ripple-ring absolute left-1/2 top-1/2 rounded-full border-2 ${
              compact ? 'h-7 w-7' : 'h-9 w-9'
            } ${isLight ? 'border-[#FCE7A2]/90' : 'border-[#C6A169]/90'}`}
          />
        )}
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className={`${animClass} relative z-10 ${compact ? 'h-6 w-6' : 'h-7 w-7'}`}
        >
          {/* Delicate Pointing Hand Silhouette */}
          <path
            d="M16 5.5 C16 4.1 17.1 3 18.5 3 C19.9 3 21 4.1 21 5.5 V15.2 L23 14.3 C24.3 13.7 25.8 14.4 26.2 15.8 L26.5 16.5 L28 16 C29.3 15.6 30.6 16.4 30.9 17.7 L31.2 19.3 C31.8 22.8 30.5 27.2 27.6 29.8 C25.9 31.3 23.8 32 21.4 32 H16.8 C13.8 32 11.4 30.4 9.7 27.5 L6.2 21.5 C5.4 20.1 6 18.3 7.4 17.6 C8.7 17 10.2 17.4 11 18.6 L13.8 22.4 V15.2 V5.5 Z"
            fill={isLight ? '#FFF8E2' : '#FFFDF8'}
            stroke={isLight ? '#7A5218' : '#713B48'}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle
            cx="18.5"
            cy="5.5"
            r="1.3"
            fill={isLight ? '#DFB053' : '#98713B'}
          />
        </svg>
      </span>
      {label && (
        <span
          className={`mt-1 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[8px] font-semibold tracking-[0.18em] uppercase shadow-xs ${
            isLight
              ? 'border-[#F5D37E]/80 bg-[#490514]/88 text-[#FCE7A2]'
              : 'border-[#C6A169]/75 bg-[#FFFDF8]/95 text-[#713B48]'
          }`}
        >
          {label}
        </span>
      )}
    </span>
  )
}

/**
 * Global Subtle Tap-Anywhere Golden Ripple Layer:
 * Whenever a guest taps or clicks anywhere on the invitation, emits a delicate
 * expanding antique-gold ring (capped to 4 concurrent rings, pure CSS GPU).
 */
export function TapRippleLayer() {
  const [ripples, setRipples] = useState([])
  const seqRef = useRef(0)
  const timersRef = useRef([])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined

    const handlePointerDown = (e) => {
      if (e.button > 0) return
      seqRef.current += 1
      const id = seqRef.current
      const x = e.clientX
      const y = e.clientY
      setRipples((prev) => [...prev.slice(-3), { id, x, y }])
      const tid = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id))
      }, 640)
      timersRef.current.push(tid)
    }

    document.addEventListener('pointerdown', handlePointerDown, { passive: true })
    const timers = timersRef.current
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      timers.forEach((t) => window.clearTimeout(t))
      timers.length = 0
    }
  }, [])

  if (ripples.length === 0) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[250] overflow-hidden">
      {ripples.map((r) => (
        <span
          key={r.id}
          style={{ left: r.x, top: r.y }}
          className="global-gold-ripple fixed h-9 w-9 rounded-full border border-[#C6A169]/85 bg-radial from-[#E9C77B]/25 to-transparent"
        />
      ))}
    </div>
  )
}
