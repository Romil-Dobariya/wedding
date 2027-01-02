import { useCallback, useEffect, useRef, useState } from 'react'
import { CalendarPlus, Heart, Sparkles } from 'lucide-react'
import { useWeddingConfig } from '../context/WeddingCustomizationContext'
import { useReveal } from '../hooks/useReveal'
import { TapHandHint } from './TapHandHint'
import { ScallopedArchFrame } from './VideoIllustrations'

const HEART_PATH_D =
  'M 200 330 C 200 330 22 224 22 118 C 22 58 72 18 128 18 C 162 18 186 38 200 62 C 214 38 238 18 272 18 C 328 18 378 58 378 118 C 378 224 200 330 200 330 Z'

const HEART_CLIP_NORMALIZED =
  'M 0.5 0.9167 C 0.5 0.9167 0.055 0.6222 0.055 0.3278 C 0.055 0.1611 0.18 0.05 0.32 0.05 C 0.405 0.05 0.465 0.1056 0.5 0.1722 C 0.535 0.1056 0.595 0.05 0.68 0.05 C 0.82 0.05 0.945 0.1611 0.945 0.3278 C 0.945 0.6222 0.5 0.9167 0.5 0.9167 Z'

function traceHeart(ctx, w, h) {
  const sx = w / 400
  const sy = h / 360
  ctx.beginPath()
  ctx.moveTo(200 * sx, 330 * sy)
  ctx.bezierCurveTo(200 * sx, 330 * sy, 22 * sx, 224 * sy, 22 * sx, 118 * sy)
  ctx.bezierCurveTo(22 * sx, 58 * sy, 72 * sx, 18 * sy, 128 * sx, 18 * sy)
  ctx.bezierCurveTo(162 * sx, 18 * sy, 186 * sx, 38 * sy, 200 * sx, 62 * sy)
  ctx.bezierCurveTo(214 * sx, 38 * sy, 238 * sx, 18 * sy, 272 * sx, 18 * sy)
  ctx.bezierCurveTo(328 * sx, 18 * sy, 378 * sx, 58 * sy, 378 * sx, 118 * sy)
  ctx.bezierCurveTo(378 * sx, 224 * sy, 200 * sx, 330 * sy, 200 * sx, 330 * sy)
  ctx.closePath()
}

const CHEST_SPARKLES = [
  { x: '22%', y: '18%', size: 18, delay: '0.05s' },
  { x: '76%', y: '20%', size: 16, delay: '0.12s' },
  { x: '36%', y: '8%', size: 14, delay: '0.18s' },
  { x: '62%', y: '10%', size: 20, delay: '0.22s' },
  { x: '14%', y: '34%', size: 13, delay: '0.28s' },
  { x: '84%', y: '32%', size: 15, delay: '0.32s' },
  { x: '50%', y: '4%', size: 17, delay: '0.14s' },
]

function FacetedKeepsakeChest({ boxStage, onOpenBox }) {
  const isOpening = boxStage !== 'closed'

  return (
    <div
      onClick={boxStage === 'closed' ? onOpenBox : undefined}
      role={boxStage === 'closed' ? 'button' : undefined}
      tabIndex={boxStage === 'closed' ? 0 : undefined}
      onKeyDown={(e) => {
        if (boxStage === 'closed' && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          onOpenBox()
        }
      }}
      aria-label={boxStage === 'closed' ? 'Open royal velvet keepsake box to reveal gold scratch heart' : undefined}
      style={{ perspective: '1100px' }}
      className={`relative mx-auto flex h-[250px] w-full max-w-[300px] select-none items-center justify-center bg-transparent sm:h-[285px] sm:max-w-[340px] ${
        boxStage === 'closed' ? 'cursor-pointer' : ''
      }`}
    >
      {/* Zero-Blur Soft Golden Aura */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-10 left-1/2 h-44 w-60 rounded-full bg-radial from-[#E9C77B]/50 via-[#D9A09F]/18 to-transparent ${
          isOpening ? 'opacity-80 -translate-x-1/2 scale-110 transition-all duration-700' : 'royal-aura-breathe'
        }`}
      />

      {isOpening &&
        CHEST_SPARKLES.map((sp, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            style={{ left: sp.x, top: sp.y, width: sp.size, height: sp.size, animationDelay: sp.delay }}
            className="royal-chest-sparkle pointer-events-none absolute z-30"
            aria-hidden="true"
          >
            <path d="M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z" fill="#C6A169" />
          </svg>
        ))}

      {/* Redesigned Royal Crimson-Maroon Velvet & Antique-Gold Jewelry Box */}
      <svg
        viewBox="0 0 360 270"
        className="pointer-events-none relative z-10 h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="velvetBase" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8E0E2C" />
            <stop offset="65%" stopColor="#5E081C" />
            <stop offset="100%" stopColor="#3B0411" />
          </linearGradient>
          <linearGradient id="velvetInside" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A0716" />
            <stop offset="100%" stopColor="#26030B" />
          </linearGradient>
          <linearGradient id="royalBoxGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCE7A2" />
            <stop offset="50%" stopColor="#DFB053" />
            <stop offset="100%" stopColor="#8E6526" />
          </linearGradient>
        </defs>

        {/* Ground Shadow */}
        <ellipse cx="180" cy="238" rx="134" ry="18" fill="#3B0411" fillOpacity="0.18" />

        {/* Rounded Square Royal Velvet Box Body */}
        <rect x="52" y="114" width="256" height="114" rx="16" fill="url(#velvetBase)" stroke="url(#royalBoxGold)" strokeWidth="4" />

        {/* Decorative Inner Gold Foil Piping */}
        <rect x="64" y="126" width="232" height="90" rx="10" fill="none" stroke="#DFB053" strokeWidth="1.2" strokeOpacity="0.72" />

        {/* Vertical Antique-Gold Satin Ribbon */}
        <rect x="162" y="114" width="36" height="114" fill="url(#royalBoxGold)" fillOpacity="0.92" />
        <line x1="162" y1="114" x2="162" y2="228" stroke="#490514" strokeWidth="1" />
        <line x1="198" y1="114" x2="198" y2="228" stroke="#490514" strokeWidth="1" />

        {/* Four Corner Royal Gold Brackets */}
        <path d="M52 138 V126 Q52 114 64 114 H76" stroke="#FCE7A2" strokeWidth="3.5" fill="none" />
        <path d="M308 138 V126 Q308 114 296 114 H284" stroke="#FCE7A2" strokeWidth="3.5" fill="none" />
        <path d="M52 204 V216 Q52 228 64 228 H76" stroke="#FCE7A2" strokeWidth="3.5" fill="none" />
        <path d="M308 204 V216 Q308 228 296 228 H284" stroke="#FCE7A2" strokeWidth="3.5" fill="none" />

        {/* Open Velvet Cushion Interior Rim */}
        <rect x="46" y="102" width="268" height="24" rx="10" fill="url(#royalBoxGold)" />
        <rect x="58" y="106" width="244" height="15" rx="6" fill="url(#velvetInside)" />

        {/* Center Gold Diamond Medallion Clasp */}
        <g transform="translate(180, 128)">
          <circle cx="0" cy="0" r="15" fill="url(#royalBoxGold)" stroke="#490514" strokeWidth="1.6" />
          <polygon points="0,-7.5 6.5,0 0,7.5 -6.5,0" fill="#6A0920" stroke="#FCE7A2" strokeWidth="1" />
        </g>
      </svg>

      {/* Hinged Matching Crimson-Velvet Domed Lid & Gold Bow */}
      <svg
        viewBox="0 0 320 112"
        style={{
          transform: isOpening
            ? 'translate3d(-26px, -118px, 0) rotateZ(-20deg) rotateX(26deg) scale(0.9)'
            : 'translate3d(0, 0, 0) rotateZ(0deg) rotateX(0deg) scale(1)',
          opacity: isOpening ? 0 : 1,
          transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.55s ease',
        }}
        className="pointer-events-none absolute top-[34px] z-20 h-[96px] w-[86%] max-w-[268px] sm:top-[38px] sm:h-[112px] sm:w-[300px] sm:max-w-[300px]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lidVelvet" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A61436" />
            <stop offset="100%" stopColor="#5C071B" />
          </linearGradient>
        </defs>
        <rect x="20" y="54" width="280" height="46" rx="14" fill="url(#lidVelvet)" stroke="#DFB053" strokeWidth="3.5" />
        <rect x="140" y="54" width="40" height="46" fill="#DFB053" fillOpacity="0.92" />
        {/* Sculpted Satin Gold Gift Bow */}
        <path d="M160 54 C118 10, 72 24, 96 52 C110 64, 140 58, 160 54 Z" fill="#FCE7A2" stroke="#8E6526" strokeWidth="1.6" />
        <path d="M160 54 C202 10, 248 24, 224 52 C210 64, 180 58, 160 54 Z" fill="#FCE7A2" stroke="#8E6526" strokeWidth="1.6" />
        <circle cx="160" cy="52" r="10" fill="#6A0920" stroke="#FCE7A2" strokeWidth="2" />
      </svg>

      {boxStage === 'closed' && (
        <div className="pointer-events-none absolute left-1/2 top-[56%] z-30 -translate-x-1/2 -translate-y-1/2">
          <TapHandHint tone="light" />
        </div>
      )}
    </div>
  )
}

function EmergedScratchHeart({ mainWedding, revealed, onReveal }) {
  const canvasRef = useRef(null)
  const boxRef = useRef(null)
  const drawingRef = useRef(false)
  const hasScratchedRef = useRef(false)
  const paintedSizeRef = useRef({ w: 0, h: 0 })
  const checkCountRef = useRef(0)
  const sparkSeqRef = useRef(0)
  const sparkTimersRef = useRef([])
  const revealedRef = useRef(revealed)
  const [foilReady, setFoilReady] = useState(false)
  const [scratchPct, setScratchPct] = useState(0)
  const [isTouching, setIsTouching] = useState(false)
  const [started, setStarted] = useState(false)
  const [sparkles, setSparkles] = useState([])

  useEffect(() => {
    revealedRef.current = revealed
  }, [revealed])

  useEffect(() => {
    const timers = sparkTimersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      timers.length = 0
    }
  }, [])

  const spawnSparkle = useCallback((x, y) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    sparkSeqRef.current += 1
    const id = sparkSeqRef.current
    const sx = `${Math.round((Math.random() - 0.5) * 34)}px`
    const sy = `${Math.round(-10 - Math.random() * 24)}px`
    const size = 6 + Math.random() * 6
    setSparkles((prev) => [...prev.slice(-9), { id, x, y, sx, sy, size }])
    const tid = window.setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== id))
    }, 580)
    sparkTimersRef.current.push(tid)
  }, [])

  const paintGoldHeart = useCallback((force = false) => {
    const canvas = canvasRef.current
    const box = boxRef.current
    if (!canvas || !box) return

    const w = box.clientWidth
    const h = box.clientHeight
    if (w <= 0 || h <= 0) return
    if (
      !force &&
      (hasScratchedRef.current ||
        (Math.abs(paintedSizeRef.current.w - w) <= 2 &&
          Math.abs(paintedSizeRef.current.h - h) <= 2))
    ) {
      return
    }
    paintedSizeRef.current = { w, h }
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    canvas.width = Math.floor(w * dpr)
    canvas.height = Math.floor(h * dpr)
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`

    const ctx = canvas.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, w, h)

    ctx.save()
    traceHeart(ctx, w, h)
    ctx.clip()

    // Antique Metallic Gold Foil Base
    const grad = ctx.createLinearGradient(0, 0, w, h)
    grad.addColorStop(0, '#D7B26A')
    grad.addColorStop(0.24, '#F5DF9F')
    grad.addColorStop(0.48, '#C89B49')
    grad.addColorStop(0.72, '#F0D388')
    grad.addColorStop(1, '#9E712C')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)

    // Brushed Metallic Grain
    ctx.strokeStyle = 'rgba(255, 249, 224, 0.22)'
    ctx.lineWidth = 0.8
    for (let y = 0; y < h; y += 3) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(w, y + (y % 6 === 0 ? 1.5 : -1))
      ctx.stroke()
    }

    // Engraved Royal Floral Filigree
    const cx = w * 0.5
    const cy = h * 0.44
    const r = Math.min(w, h) * 0.28
    ctx.strokeStyle = 'rgba(116, 76, 22, 0.34)'
    ctx.lineWidth = 1.1
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([4, 4])
    ctx.beginPath()
    ctx.arc(cx, cy, Math.min(w, h) * 0.33, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])

    ctx.fillStyle = 'rgba(255, 248, 220, 0.46)'
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4
      ctx.beginPath()
      ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2.2, 0, Math.PI * 2)
      ctx.fill()
    }

    for (let i = 0; i < 85; i++) {
      ctx.fillStyle =
        i % 3 === 0
          ? 'rgba(255, 253, 242, 0.55)'
          : i % 3 === 1
            ? 'rgba(222, 178, 92, 0.42)'
            : 'rgba(128, 86, 26, 0.22)'
      ctx.beginPath()
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.6 + 0.4, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.restore()
    setFoilReady(true)
  }, [])

  useEffect(() => {
    paintGoldHeart()
    const raf = requestAnimationFrame(() => paintGoldHeart())
    const ro = typeof ResizeObserver !== 'undefined' && boxRef.current
      ? new ResizeObserver(() => {
          if (!revealedRef.current) paintGoldHeart()
        })
      : null
    if (ro && boxRef.current) ro.observe(boxRef.current)
    return () => {
      cancelAnimationFrame(raf)
      ro?.disconnect()
    }
  }, [paintGoldHeart])

  const measureScratch = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas || revealedRef.current) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let cleared = 0
    let total = 0
    for (let i = 3; i < data.length; i += 128) {
      total += 1
      if (data[i] < 128) cleared += 1
    }
    const raw = total > 0 ? cleared / total : 0
    const normalized = Math.min(100, Math.round((Math.max(0, raw - 0.36) / 0.58) * 100))
    setScratchPct(normalized)
    if (normalized >= 65) onReveal()
  }, [onReveal])

  const scratchAt = (cx, cy) => {
    if (revealedRef.current) return
    const canvas = canvasRef.current
    if (!canvas) return
    if (!started) setStarted(true)
    hasScratchedRef.current = true
    const rect = canvas.getBoundingClientRect()
    const lx = cx - rect.left
    const ly = cy - rect.top
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.save()
    traceHeart(ctx, rect.width, rect.height)
    ctx.clip()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(lx, ly, 26, 0, Math.PI * 2)
    ctx.fill()
    ctx.lineWidth = 4
    ctx.strokeStyle = 'rgba(0,0,0,0.85)'
    ctx.beginPath()
    ctx.moveTo(lx - 14, ly - 6)
    ctx.lineTo(lx + 14, ly + 6)
    ctx.stroke()
    ctx.restore()

    checkCountRef.current += 1
    if (checkCountRef.current % 3 === 0) spawnSparkle(lx, ly)
    if (checkCountRef.current % 8 === 0) measureScratch()
  }

  return (
    <div
      ref={boxRef}
      className="relative mx-auto aspect-[400/360] w-full max-w-[320px] sm:max-w-[370px]"
    >
      <svg viewBox="0 0 400 360" className="pointer-events-none absolute inset-0 z-0 h-full w-full" aria-hidden="true">
        <defs>
          <clipPath id="videoHeartClip" clipPathUnits="objectBoundingBox">
            <path d={HEART_CLIP_NORMALIZED} />
          </clipPath>
        </defs>
        <path d={HEART_PATH_D} fill="#FFFDF8" stroke="#C6A169" strokeWidth="2.2" />
      </svg>

      <div className="absolute inset-0 z-10 overflow-hidden" style={{ clipPath: 'url(#videoHeartClip)' }}>
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center px-10 pb-8 text-center transition-opacity duration-200 ${
            foilReady || revealed ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {revealed && (
            <>
              <Heart className="absolute left-[22%] top-[24%] h-3.5 w-3.5 fill-[#D9A09F] text-[#D9A09F]" />
              <Heart className="absolute right-[22%] top-[28%] h-3.5 w-3.5 fill-[#D9A09F] text-[#D9A09F]" />
              <Heart className="absolute left-[26%] bottom-[32%] h-3 w-3 fill-[#E8B8B6] text-[#E8B8B6]" />
              <Heart className="absolute right-[26%] bottom-[32%] h-3 w-3 fill-[#E8B8B6] text-[#E8B8B6]" />
            </>
          )}
          <p className="text-[10px] font-semibold tracking-[0.28em] text-[#7A6B62] uppercase">
            {mainWedding.dayOfWeek}
          </p>
          <p className="my-1 font-serif text-5xl font-bold leading-none text-[#4A3D36] sm:text-6xl">
            {mainWedding.dayNumber}
          </p>
          <p className="font-script text-3xl text-[#B69054] sm:text-4xl">
            {mainWedding.monthName}
          </p>
          <p className="text-xs font-semibold tracking-[0.28em] text-[#7A6B62]">
            {mainWedding.year}
          </p>
        </div>

        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            if (revealed) return
            drawingRef.current = true
            setIsTouching(true)
            e.currentTarget.setPointerCapture?.(e.pointerId)
            scratchAt(e.clientX, e.clientY)
          }}
          onPointerMove={(e) => {
            if (!drawingRef.current || revealed) return
            scratchAt(e.clientX, e.clientY)
          }}
          onPointerUp={() => {
            drawingRef.current = false
            setIsTouching(false)
            measureScratch()
          }}
          onPointerCancel={() => {
            drawingRef.current = false
            setIsTouching(false)
          }}
          aria-label="Scratch the antique gold-foil heart to reveal the wedding date"
          className={`absolute inset-0 z-20 touch-none cursor-crosshair transition-opacity duration-500 ${
            revealed ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}
        />

        {!revealed && isTouching && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-25 bg-gradient-to-tr from-transparent via-[#FFFDF2]/42 to-transparent"
          />
        )}

        {sparkles.map((sp) => (
          <span
            key={sp.id}
            aria-hidden="true"
            style={{ left: sp.x, top: sp.y, width: sp.size, height: sp.size, '--sx': sp.sx, '--sy': sp.sy }}
            className="royal-spark-burst pointer-events-none absolute z-30 bg-[#FFF6D4]"
          />
        ))}

        {!revealed && (
          <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center gap-1 pb-4">
            {!started && <TapHandHint mode="scratch" compact />}
            <span className="rounded-full border border-[#FFF8E2]/65 bg-[#5E3E14]/65 px-3.5 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#FFF8E2] uppercase shadow-xs">
              {scratchPct > 0 ? `Scratching ${scratchPct}%` : 'Scratch Gold Heart'}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export function ScratchHeartDate() {
  const [boxStage, setBoxStage] = useState('closed')
  const [revealed, setRevealed] = useState(false)
  const openTimerRef = useRef(null)
  const { config } = useWeddingConfig()
  const { mainWedding } = config
  const [revealRef, isVisible] = useReveal({ threshold: 0.1 })

  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current)
    }
  }, [])

  const fireConfetti = async (count = 44) => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    try {
      const { default: confetti } = await import('canvas-confetti')
      confetti({
        particleCount: count,
        spread: 80,
        origin: { y: 0.56 },
        colors: ['#FFF8EE', '#F4CFD4', '#C6A169', '#8FA58A'],
        zIndex: 200,
      })
    } catch {
      // Ignore
    }
  }

  const handleOpenBox = () => {
    if (boxStage !== 'closed') return
    setBoxStage('opening')
    try { navigator.vibrate?.(16) } catch { /* ignore */ }
    fireConfetti(40)
    if (openTimerRef.current) window.clearTimeout(openTimerRef.current)
    openTimerRef.current = window.setTimeout(() => {
      setBoxStage('opened')
    }, 420)
  }

  const completeReveal = useCallback(() => {
    setRevealed((prev) => {
      if (prev) return prev
      try { navigator.vibrate?.([16, 40, 22]) } catch { /* ignore */ }
      fireConfetti(54)
      return true
    })
  }, [])

  return (
    <section
      id="save-the-date"
      ref={revealRef}
      className={`royal-reveal relative overflow-hidden bg-transparent px-4 py-12 sm:px-6 sm:py-16 ${isVisible ? 'is-visible' : ''}`}
    >
      <ScallopedArchFrame>
        <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.3em] text-[#98713B] uppercase">
          <Sparkles className="h-3.5 w-3.5" />
          Save The Date
        </p>
        <h2 className="mt-2 font-script text-5xl text-[#4A1823] sm:text-6xl">
          {boxStage === 'opened' ? 'Scratch to Reveal' : 'Open the Royal Chest'}
        </h2>
        <p className="mt-2 text-sm font-medium tracking-[0.06em] text-[#6E4B1A]">
          {boxStage === 'closed'
            ? 'Tap the keepsake chest to bring out the golden heart'
            : boxStage === 'opening'
              ? 'Opening the keepsake chest...'
              : revealed
                ? 'Our special day is officially unveiled!'
                : 'Scratch the antique gold foil to reveal our wedding date'}
        </p>

        <div className="relative mx-auto mt-1 flex min-h-[270px] w-full max-w-[380px] items-center justify-center sm:mt-2 sm:min-h-[310px]">
          <div
            style={{
              transform: boxStage === 'opened' ? 'translateY(96px) scale(0.64)' : 'translateY(0) scale(1)',
              opacity: boxStage === 'opened' ? 0.72 : 1,
              transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease',
            }}
            className="w-full"
          >
            <FacetedKeepsakeChest boxStage={boxStage} onOpenBox={handleOpenBox} />
          </div>

          {boxStage === 'opened' && (
            <div
              style={{ animationDelay: '0.02s' }}
              className="royal-reveal-scale is-visible absolute inset-x-0 top-0 z-30 flex flex-col items-center -translate-y-4"
            >
              <EmergedScratchHeart
                mainWedding={mainWedding}
                revealed={revealed}
                onReveal={completeReveal}
              />
            </div>
          )}
        </div>

        <p className="mt-4 font-serif text-base italic text-[#7A6B62]">
          We can&apos;t wait to celebrate with you
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={config.getGoogleCalendarUrl({
              name: 'Wedding Ceremony',
              isoStart: mainWedding.isoDate,
              isoEnd: `${mainWedding.isoDate.slice(0, 10)}T23:59:00+05:30`,
              venue: mainWedding.venueName,
            })}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#DFB053] bg-gradient-to-r from-[#6A0920] via-[#8E0E2C] to-[#560719] px-7 py-3 text-xs font-semibold tracking-[0.18em] text-[#FCE7A2] uppercase shadow-[0_12px_28px_rgba(106,9,32,0.32)] transition hover:scale-[1.03] hover:brightness-110 active:scale-95"
          >
            <CalendarPlus className="h-4 w-4 text-[#FCE7A2]" />
            Save the Date on Calendar
          </a>
        </div>
      </ScallopedArchFrame>
    </section>
  )
}
