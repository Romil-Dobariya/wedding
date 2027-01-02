import { useEffect, useRef, useState } from 'react'
import { WEDDING_CONFIG } from '../config/weddingConfig'
import { useReveal } from '../hooks/useReveal'
import { RoseCrestDivider, ScallopedArchFrame } from './VideoIllustrations'

function getLeft(iso) {
  const diff = new Date(iso).getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function FlipCard3D({ label, shortLabel, value }) {
  const formatted = String(value).padStart(2, '0')
  const [tapKey, setTapKey] = useState(0)

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => {
        setTapKey((k) => k + 1)
        try { navigator.vibrate?.(8) } catch { /* ignore */ }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setTapKey((k) => k + 1)
        }
      }}
      style={{ perspective: '900px' }}
      className="relative min-w-0 cursor-pointer select-none transition-transform duration-200 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A169]"
    >
      <div
        key={tapKey}
        className={`relative ${tapKey > 0 ? 'royal-card-tap' : ''}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-x-1 -bottom-1.5 top-2 rounded-2xl border border-[#DFC7B0]/70 bg-[#EFE4D3] shadow-sm"
        />

        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#C6A169]/80 border-t-[#E9C77B] bg-gradient-to-b from-[#6A0920] via-[#540719] to-[#3B0512] px-1 py-4 text-[#FFFDF8] shadow-[0_12px_26px_rgba(73,5,20,0.28)] sm:px-2 sm:py-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 top-[44%] h-px bg-gradient-to-r from-transparent via-[#E9C77B]/40 to-transparent"
          />

          <div className="relative h-12 w-full overflow-hidden sm:h-16" style={{ perspective: '600px' }}>
            <span
              key={formatted}
              className="royal-flap-in absolute inset-0 flex items-center justify-center font-serif text-4xl leading-none font-bold tabular-nums text-[#FFFDF8] sm:text-6xl"
            >
              {formatted}
            </span>
          </div>

          <span className="mt-1.5 w-full truncate text-center text-[9px] font-semibold tracking-[0.06em] text-[#FCE7A2] uppercase sm:hidden">
            {shortLabel}
          </span>
          <span className="mt-1.5 hidden w-full truncate text-center text-[10px] font-semibold tracking-[0.12em] text-[#FCE7A2] uppercase sm:block">
            {label}
          </span>
        </div>
      </div>
    </div>
  )
}

function CountdownUnitsGrid({ isoDate, sectionRef }) {
  const [time, setTime] = useState(() => getLeft(isoDate))

  useEffect(() => {
    let intervalId = null
    let inView = true

    const syncTick = () => setTime(getLeft(isoDate))
    const startTimer = () => {
      if (intervalId !== null) return
      syncTick()
      intervalId = window.setInterval(syncTick, 1000)
    }
    const stopTimer = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId)
        intervalId = null
      }
    }

    const updateActivity = () => {
      if (document.visibilityState === 'visible' && inView) startTimer()
      else stopTimer()
    }

    let io
    if (typeof IntersectionObserver !== 'undefined' && sectionRef.current) {
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting
          updateActivity()
        },
        { rootMargin: '120px 0px' }
      )
      io.observe(sectionRef.current)
    }

    document.addEventListener('visibilitychange', updateActivity)
    updateActivity()

    return () => {
      stopTimer()
      io?.disconnect()
      document.removeEventListener('visibilitychange', updateActivity)
    }
  }, [isoDate, sectionRef])

  const units = [
    { label: 'DAYS', shortLabel: 'DAYS', value: time.days },
    { label: 'HOURS', shortLabel: 'HRS', value: time.hours },
    { label: 'MINUTES', shortLabel: 'MINS', value: time.minutes },
    { label: 'SECONDS', shortLabel: 'SECS', value: time.seconds },
  ]

  return (
    <div className="mt-6 grid grid-cols-4 gap-2 sm:gap-4" aria-live="off">
      {units.map((u) => (
        <FlipCard3D key={u.label} label={u.label} shortLabel={u.shortLabel} value={u.value} />
      ))}
    </div>
  )
}

export function OurForeverCountdown() {
  const sectionRef = useRef(null)
  const [revealRef, isVisible] = useReveal({ threshold: 0.1 })

  return (
    <section
      id="countdown"
      ref={(el) => {
        sectionRef.current = el
        revealRef.current = el
      }}
      className={`royal-reveal relative overflow-hidden bg-transparent px-4 py-14 text-center sm:px-6 sm:py-18 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Slowly Rotating Celestial Halo (pure CSS) */}
      <div
        aria-hidden="true"
        className="royal-spin-cw-slow pointer-events-none absolute left-1/2 top-1/2 z-0 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 opacity-60 sm:h-[580px] sm:w-[580px]"
      >
        <svg viewBox="0 0 240 240" className="h-full w-full" fill="none">
          <circle cx="120" cy="120" r="108" stroke="#C6A169" strokeOpacity="0.4" strokeWidth="0.9" strokeDasharray="4 6" />
          <circle cx="120" cy="120" r="92" stroke="#98713B" strokeOpacity="0.28" strokeWidth="0.8" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <polygon
              key={deg}
              points="120,6 122.5,13 120,20 117.5,13"
              fill="#C6A169"
              fillOpacity="0.45"
              transform={`rotate(${deg} 120 120)`}
            />
          ))}
        </svg>
      </div>

      <div className="relative z-10">
        <ScallopedArchFrame className="!max-w-xl pt-14 pb-12">
          <p className="text-xs font-semibold tracking-[0.28em] text-[#7A5218] uppercase">
            Counting Down To
          </p>

          <h2 className="gold-glitter-text mt-1 font-script text-5xl sm:text-6xl">
            Our Forever
          </h2>

          <RoseCrestDivider className="my-4" />

          <CountdownUnitsGrid
            isoDate={WEDDING_CONFIG.mainWedding.isoDate}
            sectionRef={sectionRef}
          />

          <p className="mt-6 font-serif text-lg italic text-[#6E4B1A]">
            Until we say &ldquo;I do&rdquo;
          </p>
        </ScallopedArchFrame>
      </div>
    </section>
  )
}
