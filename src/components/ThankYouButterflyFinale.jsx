import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Heart, Sparkles } from 'lucide-react'
import { useWeddingConfig } from '../context/WeddingCustomizationContext'
import { useReveal } from '../hooks/useReveal'
import { TapHandHint } from './TapHandHint'
import { FloatingButterfly, RoseCrestDivider, ScallopedArchFrame } from './VideoIllustrations'

const HOLD_DURATION_MS = 1350

export function ThankYouButterflyFinale({ onScrollTop }) {
  const { config } = useWeddingConfig()
  const { couple, mainWedding } = config
  const [revealRef, isVisible] = useReveal({ threshold: 0.08 })

  const [butterflies, setButterflies] = useState([])
  const [holding, setHolding] = useState(false)
  const [progress, setProgress] = useState(0) // 0..100
  const [celebrated, setCelebrated] = useState(false)

  const rafRef = useRef(null)
  const holdStartRef = useRef(0)
  const timersRef = useRef([])
  const seqRef = useRef(0)
  const completedHoldRef = useRef(false)

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      timers.forEach((id) => window.clearTimeout(id))
      timers.length = 0
    }
  }, [])

  const launchFirecrackerFinale = async () => {
    setCelebrated(true)
    try { navigator.vibrate?.([24, 40, 24, 40, 36]) } catch { /* ignore */ }

    // Rise celebratory butterflies
    seqRef.current += 1
    const id = seqRef.current
    const batch = [
      { id: `${id}-1`, left: '24%', color: '#FCE7A2' },
      { id: `${id}-2`, left: '38%', color: '#E8C5C0' },
      { id: `${id}-3`, left: '50%', color: '#F5A623' },
      { id: `${id}-4`, left: '62%', color: '#D8A6A1' },
      { id: `${id}-5`, left: '76%', color: '#FCE7A2' },
    ]
    setButterflies((prev) => [...prev.slice(-8), ...batch])
    timersRef.current.push(
      window.setTimeout(() => {
        setButterflies((prev) => prev.filter((b) => !batch.some((x) => x.id === b.id)))
      }, 4500)
    )

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return

    try {
      const { default: confetti } = await import('canvas-confetti')
      const palette = ['#FCE7A2', '#DFB053', '#F5A623', '#C81E3B', '#E88B23', '#FFFDF8', '#D9A09F']

      // Center Grand Burst
      confetti({
        particleCount: 70,
        spread: 95,
        startVelocity: 42,
        origin: { x: 0.5, y: 0.6 },
        colors: palette,
        zIndex: 220,
      })

      // Left & Right Firecracker Salvos
      timersRef.current.push(
        window.setTimeout(() => {
          confetti({
            particleCount: 55,
            angle: 60,
            spread: 70,
            origin: { x: 0.12, y: 0.68 },
            colors: palette,
            zIndex: 220,
          })
          confetti({
            particleCount: 55,
            angle: 120,
            spread: 70,
            origin: { x: 0.88, y: 0.68 },
            colors: palette,
            zIndex: 220,
          })
        }, 320)
      )

      // High Sky Golden Blossom Shower
      timersRef.current.push(
        window.setTimeout(() => {
          confetti({
            particleCount: 65,
            spread: 115,
            startVelocity: 34,
            gravity: 0.82,
            origin: { x: 0.5, y: 0.25 },
            colors: ['#F5A623', '#FCE7A2', '#F7C948', '#D9A09F', '#FFFDF8'],
            zIndex: 220,
          })
        }, 760)
      )
    } catch {
      // Ignore
    }
  }

  const stopHold = (didComplete = false) => {
    setHolding(false)
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    if (!didComplete && !completedHoldRef.current) {
      setProgress(0)
    }
  }

  const handlePressStart = (e) => {
    if (e.button > 0) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    completedHoldRef.current = false
    setHolding(true)
    setProgress(0)
    holdStartRef.current = performance.now()

    const tick = (now) => {
      const elapsed = now - holdStartRef.current
      const pct = Math.min(100, (elapsed / HOLD_DURATION_MS) * 100)
      setProgress(pct)
      if (pct >= 100) {
        completedHoldRef.current = true
        stopHold(true)
        launchFirecrackerFinale()
        return
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)
  }

  return (
    <footer
      id="thank-you"
      ref={revealRef}
      className={`royal-reveal relative overflow-hidden px-4 pt-10 pb-8 text-center sm:pt-12 sm:pb-10 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Rising Butterflies on Celebration */}
      <div className="pointer-events-none absolute inset-x-0 bottom-20 z-30 h-80 overflow-hidden" aria-hidden="true">
        {butterflies.map((b) => (
          <div
            key={b.id}
            className="animate-butterfly-rise absolute bottom-0"
            style={{ left: b.left }}
          >
            <FloatingButterfly color={b.color} className="h-8 w-10" />
          </div>
        ))}
      </div>

      <ScallopedArchFrame showTopFlower={false} className="relative z-10 pt-14 pb-10">
        <p className="text-xs font-semibold tracking-[0.3em] text-[#7A5218] uppercase">
          With Love &amp; Gratitude
        </p>
        <h2 className="gold-glitter-text mt-1 font-script text-6xl sm:text-7xl">
          Thank You
        </h2>

        <RoseCrestDivider className="my-5" />

        <p className="mx-auto max-w-md font-serif text-lg italic leading-relaxed text-[#3B0E18] sm:text-xl">
          For your love and blessings. Our celebration will not be complete without you.
        </p>

        <p className="mt-5 font-script text-5xl text-[#4A1823] sm:text-6xl">
          {couple.groomName} <span className="font-serif text-3xl italic text-[#7A1028]">&amp;</span>{' '}
          {couple.brideName}
        </p>
        <p className="mt-1.5 text-sm font-semibold text-[#6E4B1A] sm:text-base">{couple.familiesLine}</p>
        <p className="mt-1 text-xs font-semibold tracking-[0.22em] text-[#98713B] uppercase">
          {mainWedding.dateDisplay}
        </p>

        {/* Long-Press Fill-Up Celebration Button */}
        <div className="relative mt-9 flex flex-col items-center">
          <div className="relative inline-flex w-full max-w-[320px] flex-col items-center">
            {!celebrated && !holding && (
              <TapHandHint
                className="pointer-events-none absolute -bottom-7 left-1/2 z-30 -translate-x-1/2"
              />
            )}

            <button
              type="button"
              onPointerDown={handlePressStart}
              onPointerUp={() => stopHold(false)}
              onPointerLeave={() => stopHold(false)}
              onPointerCancel={() => stopHold(false)}
              onContextMenu={(e) => e.preventDefault()}
              aria-label="Long press to show your greetings and launch celebration fireworks"
              className="relative w-full touch-none select-none overflow-hidden rounded-full border-2 border-[#6A0920] bg-[#FFF8EB] px-6 py-4 text-xs font-bold tracking-[0.14em] text-[#4A1823] uppercase shadow-[0_12px_28px_rgba(106,9,32,0.22)] transition-transform active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB053]"
            >
              {/* Animated Crimson-Gold Progress Fill Layer */}
              <span
                aria-hidden="true"
                style={{
                  transform: `scaleX(${progress / 100})`,
                  transformOrigin: 'left center',
                }}
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#6A0920] via-[#9E1334] to-[#C69244]"
              />

              <span
                className={`relative z-10 inline-flex items-center justify-center gap-2 transition-colors duration-200 ${
                  progress > 48 ? 'text-[#FCE7A2]' : 'text-[#4A1823]'
                }`}
              >
                {celebrated ? (
                  <Sparkles className="h-4 w-4 shrink-0" />
                ) : (
                  <Heart className={`h-4 w-4 shrink-0 ${progress > 48 ? 'fill-[#FCE7A2]' : 'fill-[#7A1028] text-[#7A1028]'}`} />
                )}
                <span>
                  {holding
                    ? `Sending Greetings… ${Math.round(progress)}%`
                    : celebrated
                      ? 'Long Press to Celebrate Again'
                      : 'Long Press to Show Your Greetings'}
                </span>
              </span>
            </button>
          </div>

          {/* Joyful Celebration Banner Revealed After Full Hold */}
          {celebrated && (
            <div className="celebration-banner-in mt-5 rounded-2xl border-2 border-[#DFB053] bg-gradient-to-r from-[#6A0920] via-[#8E0E2C] to-[#560719] px-6 py-4 text-center shadow-[0_14px_30px_rgba(106,9,32,0.28)]">
              <p className="text-sm font-bold tracking-[0.22em] text-[#FCE7A2]">
                ॥ शुभ विवाह ॥
              </p>
              <p className="mt-1 font-serif text-base italic text-[#FFF8E8] sm:text-lg">
                Thank you for showering {couple.groomName} &amp; {couple.brideName} with your heartfelt greetings!
              </p>
            </div>
          )}

          {!celebrated && (
            <p className="mt-2.5 font-serif text-sm italic text-[#6E4B1A]">
              Press &amp; hold until the bar fills for a celebration surprise
            </p>
          )}
        </div>

        <div className="mt-7 flex items-center justify-center">
          <button
            type="button"
            onClick={() => (onScrollTop ? onScrollTop() : window.scrollTo({ top: 0, behavior: 'smooth' }))}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DFB053]/80 bg-[#6A0920] px-6 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#FCE7A2] uppercase shadow-xs transition hover:bg-[#560719] active:scale-95"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#FCE7A2]" />
            Back to Top
          </button>
        </div>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 opacity-90" aria-hidden="true">
          <svg viewBox="0 0 220 54" className="h-12 w-48" fill="none">
            <path d="M16 32 Q65 10 110 28 Q155 10 204 32" stroke="#85A17A" strokeWidth="1.4" />
            {[46, 78, 110, 142, 174].map((x, idx) => {
              const y = idx === 2 ? 27 : idx === 1 || idx === 3 ? 21 : 24
              return (
                <g key={x}>
                  <circle cx={x} cy={y} r={idx === 2 ? 7 : 5} fill={idx % 2 === 0 ? '#F4D5D8' : '#FFFDF8'} stroke="#C6A169" strokeWidth="1" />
                  <circle cx={x} cy={y} r="2" fill="#D8AF68" />
                </g>
              )
            })}
          </svg>
          <div className="flex items-center justify-center gap-2">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C6A169]" />
            <span className="font-serif text-sm font-semibold italic tracking-[0.2em] text-[#7A5218]">
              {couple.monogram}
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C6A169]" />
          </div>
        </div>
      </ScallopedArchFrame>
    </footer>
  )
}
