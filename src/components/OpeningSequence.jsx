import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Sparkles } from 'lucide-react'
import { useWeddingConfig } from '../context/WeddingCustomizationContext'
import { GoldenBellButton, RoyalDiyaButton } from './InteractiveRoyalAccents'
import { TapHandHint } from './TapHandHint'

/* Subtle Crimson-Maroon Damask Pattern */
const MAROON_DAMASK_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='76' height='76' viewBox='0 0 76 76'%3E%3Cg fill='%23560719' fill-opacity='0.42'%3E%3Cpath d='M38 10 C44 20, 44 28, 38 34 C32 28, 32 20, 38 10Z'/%3E%3Cpath d='M38 66 C44 56, 44 48, 38 42 C32 48, 32 56, 38 66Z'/%3E%3Cpath d='M16 38 C24 32, 30 32, 36 38 C30 44, 24 44, 16 38Z'/%3E%3Cpath d='M60 38 C52 32, 46 32, 40 38 C46 44, 52 44, 60 38Z'/%3E%3Ccircle cx='38' cy='38' r='3.5'/%3E%3C/g%3E%3C/svg%3E")`

const MARIGOLD_PETALS = [
  { id: 'm1', left: '12%', x: '18px', dur: '7.5s', delay: '0s', size: 10, color: '#F5A623' },
  { id: 'm2', left: '24%', x: '-14px', dur: '8.4s', delay: '1.2s', size: 9, color: '#F7C948' },
  { id: 'm3', left: '76%', x: '12px', dur: '7.8s', delay: '0.6s', size: 10, color: '#E88B23' },
  { id: 'm4', left: '88%', x: '-20px', dur: '8.8s', delay: '1.8s', size: 9, color: '#F7C948' },
  { id: 'm5', left: '38%', x: '10px', dur: '9.2s', delay: '2.4s', size: 8, color: '#F5B82E' },
  { id: 'm6', left: '62%', x: '-12px', dur: '8.1s', delay: '0.9s', size: 8, color: '#F29E4C' },
]

function GoldenMandala({ className = '' }) {
  return (
    <svg viewBox="0 0 240 240" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="goldMandalaGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FCE7A2" />
          <stop offset="60%" stopColor="#DFB053" />
          <stop offset="100%" stopColor="#9A681C" />
        </radialGradient>
      </defs>
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={`outer-${i}`} transform={`rotate(${i * 30} 120 120)`}>
          <path
            d="M120 6 C135 28, 140 50, 120 76 C100 50, 105 28, 120 6Z"
            fill="url(#goldMandalaGrad)"
            stroke="#490514"
            strokeWidth="2.2"
          />
          <path
            d="M120 18 C129 34, 131 48, 120 66 C109 48, 111 34, 120 18Z"
            fill="none"
            stroke="#5E081B"
            strokeWidth="1.5"
          />
        </g>
      ))}
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={`mid-${i}`} transform={`rotate(${i * 30 + 15} 120 120)`}>
          <path
            d="M120 34 C132 52, 132 72, 120 90 C108 72, 108 52, 120 34Z"
            fill="#F6D785"
            stroke="#490514"
            strokeWidth="1.8"
          />
          <path
            d="M120 44 C126 56, 126 68, 120 80 C114 68, 114 56, 120 44Z"
            fill="#680B20"
          />
        </g>
      ))}
      <circle cx="120" cy="120" r="40" fill="#680B20" stroke="#FCE7A2" strokeWidth="2.4" />
      <circle cx="120" cy="120" r="30" fill="url(#goldMandalaGrad)" stroke="#490514" strokeWidth="1.8" />
      {Array.from({ length: 12 }).map((_, i) => (
        <circle
          key={`dot-${i}`}
          cx={120 + 21 * Math.cos((i * Math.PI) / 6)}
          cy={120 + 21 * Math.sin((i * Math.PI) / 6)}
          r="2.4"
          fill="#5E081B"
        />
      ))}
      <circle cx="120" cy="120" r="12" fill="#680B20" stroke="#FCE7A2" strokeWidth="1.8" />
      <circle cx="120" cy="120" r="4.5" fill="#FCE7A2" />
    </svg>
  )
}

function CornerGoldLotus({ className = '' }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="cornerMandalaGrad" cx="0%" cy="0%" r="100%">
          <stop offset="0%" stopColor="#FCE7A2" />
          <stop offset="65%" stopColor="#D8A74A" />
          <stop offset="100%" stopColor="#9A6B22" />
        </radialGradient>
      </defs>
      {[12, 34, 56, 78].map((deg) => (
        <path
          key={`outer-${deg}`}
          transform={`rotate(${deg} 0 0)`}
          d="M0 108 C14 78, 14 52, 0 34 C-14 52, -14 78, 0 108Z"
          fill="url(#cornerMandalaGrad)"
          stroke="#490514"
          strokeWidth="1.6"
        />
      ))}
      {[23, 45, 67].map((deg) => (
        <path
          key={`inner-${deg}`}
          transform={`rotate(${deg} 0 0)`}
          d="M0 78 C10 56, 10 38, 0 24 C-10 38, -10 56, 0 78Z"
          fill="#F5D37E"
          stroke="#490514"
          strokeWidth="1.2"
        />
      ))}
      <circle cx="0" cy="0" r="34" fill="#680B20" stroke="#F5D37E" strokeWidth="2.5" />
      <circle cx="0" cy="0" r="20" fill="url(#cornerMandalaGrad)" stroke="#490514" strokeWidth="1.5" />
      <circle cx="0" cy="0" r="8" fill="#680B20" stroke="#FCE7A2" strokeWidth="1.5" />
    </svg>
  )
}

function SacredHaloMandala({ animateStart }) {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible" aria-hidden="true">
      <svg
        viewBox="0 0 420 420"
        className={`h-[130%] w-[130%] ${animateStart ? 'royal-spin-cw-slow' : ''}`}
        fill="none"
      >
        <defs>
          <radialGradient id="ganeshaMandalaGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FCE7A2" />
            <stop offset="55%" stopColor="#DFB053" />
            <stop offset="100%" stopColor="#9A681C" />
          </radialGradient>
        </defs>

        {/* Outer Ornate Crimson & Gold Ring */}
        <circle cx="210" cy="210" r="202" stroke="#6A0920" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="3 5" />
        <circle cx="210" cy="210" r="194" stroke="url(#ganeshaMandalaGold)" strokeWidth="2.4" />
        <circle cx="210" cy="210" r="186" stroke="#6A0920" strokeOpacity="0.5" strokeWidth="1" />

        {/* 24 Pointed Sacred Lotus Petals Around the Circle */}
        {Array.from({ length: 24 }).map((_, i) => (
          <g key={`p-${i}`} transform={`rotate(${i * 15} 210 210)`}>
            <path
              d="M210 10 C220 26, 220 38, 210 52 C200 38, 200 26, 210 10 Z"
              fill={i % 2 === 0 ? 'url(#ganeshaMandalaGold)' : '#7E122B'}
              fillOpacity={i % 2 === 0 ? '0.82' : '0.72'}
              stroke="#490514"
              strokeWidth="1"
            />
            <circle
              cx="210"
              cy="28"
              r="2.1"
              fill={i % 2 === 0 ? '#6A0920' : '#FCE7A2'}
            />
          </g>
        ))}

        {/* Scalloped Inner Arch Beaded Halo */}
        <circle cx="210" cy="210" r="162" stroke="#DFB053" strokeWidth="1.6" />
        {Array.from({ length: 16 }).map((_, i) => (
          <polygon
            key={`d-${i}`}
            points="210,44 214,52 210,60 206,52"
            fill="#6A0920"
            stroke="#FCE7A2"
            strokeWidth="0.9"
            transform={`rotate(${i * 22.5} 210 210)`}
          />
        ))}
      </svg>
    </div>
  )
}

function ViewportWatercolorRoses({ animateStart }) {
  const roseSrcSet = `${import.meta.env.BASE_URL}images/watercolor-rose-corner-sm.webp 480w, ${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp 900w`
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      <img
        src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
        srcSet={roseSrcSet}
        sizes="(max-width: 640px) 180px, 340px"
        width={900}
        height={900}
        alt=""
        fetchPriority="high"
        decoding="async"
        style={{
          opacity: animateStart ? 0.55 : 0,
          transition: 'opacity 0.9s ease 0.25s',
        }}
        className="absolute left-0 top-0 h-44 w-44 object-contain object-left-top sm:h-72 sm:w-72"
      />
      <img
        src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
        srcSet={roseSrcSet}
        sizes="(max-width: 640px) 180px, 340px"
        width={900}
        height={900}
        alt=""
        fetchPriority="high"
        decoding="async"
        style={{
          opacity: animateStart ? 0.55 : 0,
          transform: 'rotate(180deg)',
          transition: 'opacity 0.9s ease 0.3s',
        }}
        className="absolute bottom-0 right-0 h-44 w-44 object-contain object-left-top sm:h-72 sm:w-72"
      />
    </div>
  )
}

function RoyalMaroonMandalaDoors({ stage, onOpen }) {
  const isOpening = stage === 'door_opening' || stage === 'hero_revealed'
  const [dragProgress, setDragProgress] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const dragStartRef = useRef(null)

  const handlePointerDown = (e) => {
    if (isOpening || e.button > 0) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    dragStartRef.current = e.clientX
    setIsDragging(true)
  }

  const handlePointerMove = (e) => {
    if (isOpening || dragStartRef.current === null) return
    const delta = Math.abs(e.clientX - dragStartRef.current)
    const width = Math.max(200, window.innerWidth * 0.36)
    const progress = Math.min(0.85, delta / width)
    setDragProgress(progress)
    if (progress >= 0.32) {
      dragStartRef.current = null
      setIsDragging(false)
      onOpen()
    }
  }

  const handlePointerEnd = () => {
    if (isOpening) return
    const shouldOpen = dragProgress >= 0.24
    dragStartRef.current = null
    setIsDragging(false)
    setDragProgress(0)
    if (shouldOpen) onOpen()
  }

  const showPrompt = !isOpening && !isDragging

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      style={{
        perspective: '1800px',
        opacity: stage === 'hero_revealed' ? 0 : 1,
        transition: 'opacity 0.65s ease',
      }}
      className="fixed inset-0 z-[120] touch-none cursor-grab overflow-hidden bg-[#1D0208] active:cursor-grabbing"
    >
      {/* Sacred Warm Saffron-Gold Darshan Glow Behind Doors */}
      <div
        aria-hidden="true"
        style={{
          opacity: isOpening ? 1 : dragProgress * 1.4,
          transition: isDragging ? 'none' : 'opacity 0.65s ease-out',
          background:
            'radial-gradient(circle at 60% 50%, rgba(255, 242, 194, 0.96) 0%, rgba(245, 166, 35, 0.48) 30%, rgba(106, 9, 32, 0.05) 72%)',
        }}
        className="pointer-events-none absolute inset-0 z-[5]"
      />

      {/* Right Palace Door (drag-only, no tap-to-open) */}
      <div
        style={{
          transformOrigin: 'right center',
          transformStyle: 'preserve-3d',
          background: 'radial-gradient(circle at 75% 50%, #9E1334 0%, #6A0920 55%, #3C0310 100%)',
          transform: isOpening
            ? 'translate3d(105%, 0, 0) rotateY(24deg)'
            : isDragging
              ? `translate3d(${dragProgress * 65}%, 0, 0) rotateY(${dragProgress * 16}deg)`
              : 'translate3d(0%, 0, 0) rotateY(0deg)',
          opacity: isOpening ? 0 : 1,
          transition: isDragging
            ? 'none'
            : 'transform 0.92s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.72s ease 0.16s',
        }}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden will-change-transform"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: MAROON_DAMASK_PATTERN, backgroundSize: '76px 76px' }}
        />

        <div className="royal-spin-cw pointer-events-none absolute right-[-22%] top-1/2 h-[260px] w-[260px] -translate-y-1/2 sm:right-[-4%] sm:h-[480px] sm:w-[480px]">
          <GoldenMandala className="h-full w-full" />
        </div>

        <CornerGoldLotus className="pointer-events-none absolute right-0 top-0 h-16 w-16 -scale-x-100 sm:h-28 sm:w-28" />
        <CornerGoldLotus className="pointer-events-none absolute bottom-0 right-0 h-16 w-16 scale-x-[-1] scale-y-[-1] sm:h-28 sm:w-28" />
      </div>

      {/* Left Palace Door (drag-only, no tap-to-open) */}
      <div
        style={{
          transformOrigin: 'left center',
          transformStyle: 'preserve-3d',
          transform: isOpening
            ? 'translate3d(-105%, 0, 0) rotateY(-26deg)'
            : isDragging
              ? `translate3d(${-dragProgress * 65}%, 0, 0) rotateY(${-dragProgress * 18}deg)`
              : 'translate3d(0%, 0, 0) rotateY(0deg)',
          opacity: isOpening ? 0 : 1,
          transition: isDragging
            ? 'none'
            : 'transform 0.92s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.72s ease 0.16s',
        }}
        className="pointer-events-none absolute inset-0 z-20 will-change-transform"
      >
        <svg viewBox="0 0 400 800" preserveAspectRatio="none" className="h-full w-full sm:hidden" aria-hidden="true">
          <defs>
            <radialGradient id="crimsonDoorGradMob" cx="35%" cy="50%" r="70%">
              <stop offset="0%" stopColor="#C41942" />
              <stop offset="55%" stopColor="#8E0E2C" />
              <stop offset="100%" stopColor="#4F0517" />
            </radialGradient>
            <pattern id="damaskPatMob" width="44" height="44" patternUnits="userSpaceOnUse">
              <path
                d="M22 5 C26 11, 26 16, 22 20 C18 16, 18 11, 22 5Z M22 39 C26 33, 26 28, 22 24 C18 28, 18 33, 22 39Z M8 22 C13 18, 17 18, 20 22 C17 26, 13 26, 8 22Z M36 22 C31 18, 27 18, 24 22 C27 26, 31 26, 36 22Z"
                fill="#5A071A"
                fillOpacity="0.45"
              />
            </pattern>
            <linearGradient id="goldEdgeGradMob" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FCE7A2" />
              <stop offset="50%" stopColor="#D8A74A" />
              <stop offset="100%" stopColor="#A67424" />
            </linearGradient>
          </defs>
          <path d="M0 0 L220 0 C290 200, 260 560, 320 800 L0 800 Z" fill="url(#crimsonDoorGradMob)" />
          <path d="M0 0 L220 0 C290 200, 260 560, 320 800 L0 800 Z" fill="url(#damaskPatMob)" />
          <path d="M220 0 C290 200, 260 560, 320 800" fill="none" stroke="url(#goldEdgeGradMob)" strokeWidth="6" />
        </svg>

        <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="hidden h-full w-full sm:block" aria-hidden="true">
          <defs>
            <radialGradient id="crimsonDoorGrad" cx="40%" cy="50%" r="65%">
              <stop offset="0%" stopColor="#C41942" />
              <stop offset="55%" stopColor="#8E0E2C" />
              <stop offset="100%" stopColor="#4F0517" />
            </radialGradient>
            <pattern id="damaskPat" width="56" height="56" patternUnits="userSpaceOnUse">
              <path
                d="M28 6 C33 14, 33 20, 28 25 C23 20, 23 14, 28 6Z M28 50 C33 42, 33 36, 28 31 C23 36, 23 42, 28 50Z M10 28 C16 23, 21 23, 25 28 C21 33, 16 33, 10 28Z M46 28 C40 23, 35 23, 31 28 C35 33, 40 33, 46 28Z"
                fill="#5A071A"
                fillOpacity="0.45"
              />
            </pattern>
            <linearGradient id="goldEdgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FCE7A2" />
              <stop offset="50%" stopColor="#D8A74A" />
              <stop offset="100%" stopColor="#A67424" />
            </linearGradient>
          </defs>
          <path d="M0 0 L615 0 C745 140, 720 410, 845 600 L0 600 Z" fill="url(#crimsonDoorGrad)" />
          <path d="M0 0 L615 0 C745 140, 720 410, 845 600 L0 600 Z" fill="url(#damaskPat)" />
          <path d="M615 0 C745 140, 720 410, 845 600" fill="none" stroke="url(#goldEdgeGrad)" strokeWidth="8" />
        </svg>

        <CornerGoldLotus className="pointer-events-none absolute left-0 top-0 h-16 w-16 sm:h-28 sm:w-28" />
        <CornerGoldLotus className="pointer-events-none absolute bottom-0 left-0 h-16 w-16 -scale-y-100 sm:h-28 sm:w-28" />
      </div>

      {/* Ornate Golden Mandala Seal + Horizontal Slide Hand Cue */}
      <div
        style={{
          opacity: isOpening ? 0 : 1,
          transform: isOpening ? 'scale(1.3) rotate(120deg)' : 'scale(1) rotate(0deg)',
          transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease',
        }}
        className="pointer-events-none fixed inset-0 z-30"
      >
        <div
          aria-hidden="true"
          className="absolute left-[67%] top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center sm:left-[72%]"
        >
          <div className="relative h-32 w-32 sm:h-48 sm:w-48">
            <div className="royal-spin-ccw h-full w-full">
              <GoldenMandala className="h-full w-full" />
            </div>
            {showPrompt && (
              <TapHandHint
                mode="slide-x"
                tone="light"
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              />
            )}
          </div>
        </div>
      </div>

      {/* Bottom-Center Unveil Instruction — vanishes immediately when dragging or unveiling */}
      <div
        style={{
          opacity: showPrompt ? 1 : 0,
          transform: showPrompt ? 'translate(-50%, 0)' : 'translate(-50%, 10px)',
          transition: 'opacity 0.18s ease, transform 0.22s ease',
        }}
        className="pointer-events-none fixed bottom-[max(2.25rem,env(safe-area-inset-bottom))] left-1/2 z-40 w-[90vw] max-w-[300px] text-center"
      >
        <span className="inline-flex items-center justify-center gap-2 rounded-full border border-[#F5D37E] bg-[#490514]/95 px-5 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-[#FCE7A2] uppercase shadow-[0_10px_28px_rgba(0,0,0,0.4)]">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FCE7A2]" />
          Drag Left or Right to Unveil
        </span>
      </div>
    </div>
  )
}

export function OpeningSequence({ isIntroDone, onFinishIntro }) {
  const [stage, setStage] = useState('doors')
  const { config } = useWeddingConfig()
  const { couple } = config
  const timersRef = useRef([])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      timers.length = 0
    }
  }, [])

  const triggerBlessingPetals = async () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    try {
      const { default: confetti } = await import('canvas-confetti')
      confetti({
        particleCount: 42,
        spread: 92,
        origin: { y: 0.45 },
        colors: ['#F5A623', '#FCE7A2', '#E88B23', '#D9A09F', '#FFFDF8'],
        zIndex: 200,
      })
    } catch {
      // Ignore
    }
  }

  const handleOpenDoors = () => {
    if (stage !== 'doors') return
    setStage('door_opening')
    try { navigator.vibrate?.(16) } catch { /* ignore */ }
    timersRef.current.push(window.setTimeout(triggerBlessingPetals, 240))
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('hero_revealed')
        onFinishIntro()
      }, 880)
    )
  }

  const animActive = stage !== 'doors'
  const ganeshaSrcSet = `${import.meta.env.BASE_URL}images/lord-ganesha-sm.webp 480w, ${import.meta.env.BASE_URL}images/lord-ganesha.webp 800w`

  return (
    <section
      id="welcome"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFF9ED] via-[#FBF0DA] to-[#F4E3C2] px-4 pt-12 pb-20 text-center sm:pt-14 sm:pb-24"
    >
      <ViewportWatercolorRoses animateStart={animActive} />

      {/* Gentle Floating Sacred Marigold Petals */}
      {animActive && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] overflow-hidden">
          {MARIGOLD_PETALS.map((p) => (
            <span
              key={p.id}
              style={{
                left: p.left,
                top: '4%',
                width: p.size,
                height: p.size * 0.72,
                backgroundColor: p.color,
                '--md-x': p.x,
                '--md-dur': p.dur,
                '--md-delay': p.delay,
              }}
              className="marigold-drift absolute rounded-full opacity-80"
            />
          ))}
        </div>
      )}

      {/* ═══ SACRED LORD GANESHA DARSHAN ENTRY PAGE ═══ */}
      <div
        className={`relative z-10 mx-auto flex w-full max-w-xl flex-col items-center ${
          animActive ? 'ganesha-darshan-enter' : 'opacity-0'
        }`}
      >
        {/* Sacred Sanskrit Invocation */}
        <p className="text-base font-bold tracking-[0.22em] text-[#7A1028] sm:text-xl">
          ॥ श्री गणेशाय नमः ॥
        </p>

        {/* Central Lord Ganesha Portrait Inside Sacred Lotus Mandala Arch */}
        <div className="relative mt-4 flex h-[270px] w-[270px] items-center justify-center sm:mt-5 sm:h-[340px] sm:w-[340px]">
          {/* Soft Radiant Golden Halo */}
          <div
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 224, 128, 0.72) 0%, rgba(223, 176, 83, 0.28) 46%, transparent 72%)',
            }}
            className="sacred-halo-pulse pointer-events-none absolute -inset-5 rounded-full"
          />

          <SacredHaloMandala animateStart={animActive} />

          {/* Ornate Rotating Crimson-Maroon & Gold Double Frame Around Upright Lord Ganesha */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -inset-2 z-10 rounded-full border-[4px] border-dashed border-[#DFB053] shadow-[0_0_0_2px_#6A0920] ${
              animActive ? 'ganesha-frame-spin' : ''
            }`}
          />

          <div className="relative z-10 h-full w-full overflow-hidden rounded-full border-[4px] border-[#6A0920] bg-[#FFF8E8] p-1.5 shadow-[0_18px_42px_rgba(106,9,32,0.28),inset_0_0_0_2px_#DFB053]">
            <div className="h-full w-full overflow-hidden rounded-full border-2 border-[#DFB053]">
              <img
                src={`${import.meta.env.BASE_URL}images/lord-ganesha.webp`}
                srcSet={ganeshaSrcSet}
                sizes="(max-width: 640px) 270px, 340px"
                width={800}
                height={800}
                alt="Lord Ganesha seated on a sacred lotus — ॥ श्री गणेशाय नमः ॥"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Sacred Shloka */}
        <p className="mt-5 max-w-md font-serif text-base font-medium leading-relaxed text-[#4A1823] sm:text-lg">
          {couple.shloka}
        </p>

        {/* Decorative Royal Divider */}
        <div className="my-3.5 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-[1px] w-14 bg-gradient-to-r from-transparent to-[#98713B]" />
          <span className="h-2.5 w-2.5 rotate-45 border border-[#6A0920] bg-[#DFB053]" />
          <span className="h-[1px] w-14 bg-gradient-to-l from-transparent to-[#98713B]" />
        </div>

        <p className="text-xs font-semibold tracking-[0.22em] text-[#7A5218] uppercase sm:text-sm">
          With the Divine Blessings of Lord Ganesha
        </p>

        {/* Auspicious Couple Blessing Line */}
        <h1
          style={{ textShadow: '0 2px 10px rgba(214, 170, 87, 0.4)' }}
          className="mt-2 font-script text-5xl leading-[1.08] text-[#4A1823] sm:text-6xl"
        >
          {couple.groomName} <span className="font-serif text-3xl italic text-[#7A1028]">&amp;</span>{' '}
          {couple.brideName}
        </h1>

        {/* Flanking Auspicious Diya, CTA & Temple Bell */}
        <div className="mt-6 flex items-center justify-center gap-3.5 sm:gap-5">
          <RoyalDiyaButton />

          {isIntroDone && (
            <a
              href="#invitation"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#DFB053] bg-gradient-to-r from-[#6A0920] via-[#8E0E2C] to-[#560719] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-[#FCE7A2] uppercase shadow-lg transition hover:scale-105 active:scale-95"
            >
              View Invitation
              <ChevronDown className="h-4 w-4 text-[#FCE7A2]" />
            </a>
          )}

          <GoldenBellButton />
        </div>
      </div>

      {stage !== 'hero_revealed' && (
        <RoyalMaroonMandalaDoors stage={stage} onOpen={handleOpenDoors} />
      )}
    </section>
  )
}
