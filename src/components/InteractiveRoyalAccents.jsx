import { useEffect, useRef, useState } from 'react'
import { Heart, Mail } from 'lucide-react'
import { TapHandHint } from './TapHandHint'

/**
 * Pure React + CSS Tap-to-Interact Royal Indian Wedding Charms.
 * Zero Framer Motion / GSAP — 100% GPU CSS transforms & automatic timer cleanup.
 */

export function GoldenBellButton({ className = '' }) {
  const [ringCount, setRingCount] = useState(0)
  const [sparkles, setSparkles] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleRing = () => {
    setRingCount((c) => c + 1)
    setSparkles(true)
    try { navigator.vibrate?.(12) } catch { /* ignore */ }
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setSparkles(false), 740)
  }

  return (
    <button
      type="button"
      onClick={handleRing}
      aria-label="Tap golden temple bell to chime"
      title="Tap to ring the auspicious bell"
      className={`group relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C6A46B]/75 bg-[#FAF7F0]/95 shadow-xs transition hover:border-[#98713B] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] ${className}`}
    >
      <svg
        key={ringCount}
        viewBox="0 0 36 36"
        className={`h-6 w-6 ${ringCount > 0 ? 'royal-bell-swing' : ''}`}
        fill="none"
      >
        <path d="M18 3 V7" stroke="#98713B" strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M11 23 C11 14, 13.5 8, 18 8 C22.5 8, 25 14, 25 23 L28 27 H8 Z"
          fill="#E5C072"
          stroke="#8E6526"
          strokeWidth="1.4"
        />
        <line x1="12" y1="19" x2="24" y2="19" stroke="#8E6526" strokeWidth="1" strokeOpacity="0.65" />
        <circle cx="18" cy="29.5" r="2.6" fill="#98713B" />
      </svg>

      {sparkles && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0">
          {[
            { sx: '-14px', sy: '-12px' },
            { sx: '14px', sy: '-12px' },
            { sx: '-15px', sy: '8px' },
            { sx: '15px', sy: '8px' },
          ].map((pt, i) => (
            <span
              key={i}
              style={{ '--sx': pt.sx, '--sy': pt.sy }}
              className="royal-spark-burst absolute left-1/2 top-1/2 h-1.5 w-1.5 bg-[#E9C77B]"
            />
          ))}
        </span>
      )}
    </button>
  )
}

export function InteractiveFlowerButton({ className = '', color = '#E3A8A8' }) {
  const [tapCount, setTapCount] = useState(0)
  const [petals, setPetals] = useState([])
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  const handleBloom = () => {
    const next = tapCount + 1
    setTapCount(next)
    setPetals([
      { id: `${next}-1`, px: '-18px', py: '22px', pr: '-65deg' },
      { id: `${next}-2`, px: '18px', py: '20px', pr: '70deg' },
      { id: `${next}-3`, px: '-9px', py: '30px', pr: '-40deg' },
      { id: `${next}-4`, px: '10px', py: '28px', pr: '45deg' },
    ])
    if (timerRef.current) window.clearTimeout(timerRef.current)
    timerRef.current = window.setTimeout(() => setPetals([]), 880)
  }

  return (
    <button
      type="button"
      onClick={handleBloom}
      aria-label="Tap flower to release petals"
      title="Tap to release petals"
      className={`relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D9B9B6]/80 bg-[#FAF7F0]/95 shadow-xs transition hover:border-[#98713B] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] ${className}`}
    >
      <svg
        key={tapCount}
        viewBox="0 0 36 36"
        className={`h-6 w-6 ${tapCount > 0 ? 'royal-flower-spin' : ''}`}
        fill="none"
      >
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="18"
            cy="10"
            rx="4.2"
            ry="7"
            fill={color}
            fillOpacity="0.88"
            stroke="#98713B"
            strokeWidth="0.6"
            transform={`rotate(${deg} 18 18)`}
          />
        ))}
        <circle cx="18" cy="18" r="4" fill="#F2D07A" stroke="#98713B" strokeWidth="0.8" />
      </svg>

      {petals.map((p) => (
        <span
          key={p.id}
          aria-hidden="true"
          style={{ backgroundColor: color, '--px': p.px, '--py': p.py, '--pr': p.pr }}
          className="royal-petal-drop pointer-events-none absolute left-1/2 top-1/2 h-2 w-3 rounded-full"
        />
      ))}
    </button>
  )
}

export function RoyalDiyaButton({ className = '' }) {
  const [lit, setLit] = useState(true)

  const handleToggle = () => {
    setLit((prev) => !prev)
    try { navigator.vibrate?.(10) } catch { /* ignore */ }
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={lit}
      aria-label={lit ? 'Tap diya to soften flame' : 'Tap diya to light auspicious flame'}
      title={lit ? 'Tap diya' : 'Tap to light diya'}
      className={`relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C6A46B]/75 bg-[#FAF7F0]/95 shadow-xs transition hover:border-[#98713B] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] ${className}`}
    >
      {lit && (
        <span
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 210, 102, 0.55) 0%, rgba(255, 166, 77, 0.16) 52%, transparent 74%)',
          }}
          className="pointer-events-none absolute -inset-2 rounded-full"
        />
      )}

      <svg viewBox="0 0 40 40" className="relative z-10 h-7 w-7" fill="none">
        {lit && (
          <path
            d="M20 7 C24 12, 24.5 16.5, 20 20 C15.5 16.5, 16 12, 20 7 Z"
            fill="#F9A825"
            className="royal-flame-flicker"
          />
        )}
        {lit && (
          <path d="M20 12 C21.8 14.5, 22 17, 20 18.8 C18 17, 18.2 14.5, 20 12 Z" fill="#FFF3B0" />
        )}
        <ellipse cx="20" cy="23" rx="11" ry="4" fill="#98713B" />
        <path
          d="M8 23 C9 30, 14 33, 20 33 C26 33, 31 30, 32 23 Q20 27, 8 23 Z"
          fill="#C69244"
          stroke="#6E491B"
          strokeWidth="1.2"
        />
        <ellipse cx="20" cy="23" rx="8.5" ry="2.2" fill="#E9C77B" fillOpacity="0.8" />
      </svg>
    </button>
  )
}

export function HeartbeatAccent({ className = '' }) {
  const [pulseKey, setPulseKey] = useState(0)

  const handleTap = () => {
    setPulseKey((k) => k + 1)
    try { navigator.vibrate?.(12) } catch { /* ignore */ }
  }

  return (
    <button
      type="button"
      onClick={handleTap}
      aria-label="Send a little love"
      title="Tap heart"
      className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D9B9B6]/80 bg-[#FAF7F0]/95 shadow-xs transition hover:border-[#713B48] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#713B48] ${className}`}
    >
      <span key={pulseKey} className={pulseKey > 0 ? 'royal-heartbeat inline-flex' : 'inline-flex'}>
        <Heart className="h-4.5 w-4.5 fill-[#9E4F5E] text-[#713B48]" />
      </span>
    </button>
  )
}

export function RoyalMessageEnvelope({ groomName, brideName, familiesLine }) {
  const [open, setOpen] = useState(false)
  const [interacted, setInteracted] = useState(false)

  const toggle = () => {
    setInteracted(true)
    setOpen((o) => !o)
    try { navigator.vibrate?.(12) } catch { /* ignore */ }
  }

  return (
    <div className="mx-auto mt-6 w-full max-w-[300px]">
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-label={open ? 'Close family note envelope' : 'Open wax-sealed family note envelope'}
        style={{ perspective: '900px' }}
        className="group relative mx-auto block h-36 w-full cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B]"
      >
        <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#C6A46B] bg-gradient-to-b from-[#FAF1DF] to-[#EFE1C6] shadow-[0_14px_30px_rgba(89,64,79,0.16)]">
          {/* Emerging Note Card Inside */}
          <div
            style={{
              transform: open ? 'translateY(0) scale(1)' : 'translateY(34px) scale(0.94)',
              opacity: open ? 1 : 0,
              transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease',
            }}
            className="absolute inset-x-3 inset-y-2.5 z-10 flex flex-col items-center justify-center rounded-lg border border-[#C6A46B]/80 bg-[#FFFDF8] px-3 py-2 text-center shadow-sm"
          >
            <p className="text-[8px] font-semibold tracking-[0.24em] text-[#98713B] uppercase">
              A Personal Note
            </p>
            <p className="mt-1 font-serif text-[13px] italic leading-snug text-[#59404F]">
              &ldquo;Your love, laughter &amp; blessings are the greatest gift we could ever receive.&rdquo;
            </p>
            <p className="mt-1.5 text-[9px] font-semibold tracking-[0.14em] text-[#713B48] uppercase">
              — {groomName} &amp; {brideName}
            </p>
          </div>

          <svg viewBox="0 0 300 144" className="pointer-events-none absolute inset-0 z-0 h-full w-full" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 144 L150 68 L300 144 Z" fill="#E9D6B5" stroke="#C6A46B" strokeWidth="1" />
            <path d="M0 0 L150 76 L0 144 Z" fill="#F2E2C5" stroke="#C6A46B" strokeWidth="0.8" />
            <path d="M300 0 L150 76 L300 144 Z" fill="#F2E2C5" stroke="#C6A46B" strokeWidth="0.8" />
          </svg>

          {!open && (
            <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-1.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#E9C77B] bg-[#713B48] text-[#FCE7A2] shadow-md transition-transform duration-300 group-hover:scale-110">
                <Mail className="h-4 w-4" />
              </span>
              <span className="rounded-full bg-[#FFFDF8]/92 px-3 py-0.5 text-[9px] font-semibold tracking-[0.18em] text-[#713B48] uppercase shadow-xs">
                Tap Note Envelope
              </span>
            </div>
          )}
        </div>

        {/* 3D Animated Top Triangular Envelope Flap */}
        <div
          aria-hidden="true"
          style={{
            transformOrigin: 'top center',
            transformStyle: 'preserve-3d',
            transform: open ? 'rotateX(-168deg)' : 'rotateX(0deg)',
            transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[56%]"
        >
          <svg viewBox="0 0 300 80" className="h-full w-full" preserveAspectRatio="none">
            <path d="M0 0 L150 78 L300 0 Z" fill="#E6CFA5" stroke="#C6A46B" strokeWidth="1.2" />
          </svg>
        </div>

        {/* Tapping Hand Hint on Unopened Envelope */}
        {!open && !interacted && (
          <TapHandHint compact className="absolute -bottom-3 right-6 z-40" />
        )}
      </button>
      <p className="mt-2 text-[9px] tracking-[0.16em] text-[#80603C] uppercase">
        {open ? `${familiesLine} • Tap to close` : 'Sealed with love'}
      </p>
    </div>
  )
}
