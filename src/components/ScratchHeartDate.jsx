import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { CalendarPlus, Gift, Heart, RotateCcw, Sparkles } from 'lucide-react'
import { useWeddingConfig } from '../context/WeddingCustomizationContext'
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

/* Golden Sparkles Rising When the Faceted Keepsake Chest Opens */
const CHEST_SPARKLES = [
  { x: '22%', y: '18%', size: 18, delay: 0.05 },
  { x: '76%', y: '20%', size: 16, delay: 0.12 },
  { x: '36%', y: '8%', size: 14, delay: 0.18 },
  { x: '62%', y: '10%', size: 20, delay: 0.22 },
  { x: '14%', y: '34%', size: 13, delay: 0.28 },
  { x: '84%', y: '32%', size: 15, delay: 0.32 },
  { x: '50%', y: '4%', size: 17, delay: 0.14 },
]

/* Big, Unique Faceted Royal Keepsake Treasure Chest — Transparent Stage (No Box Background) */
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
      aria-label={boxStage === 'closed' ? 'Open keepsake box to reveal scratch heart' : undefined}
      style={{ perspective: '1200px' }}
      className={`relative mx-auto flex h-[340px] w-full max-w-[360px] select-none items-center justify-center bg-transparent sm:h-[380px] sm:max-w-[430px] ${boxStage === 'closed' ? 'cursor-pointer' : ''
        }`}
    >
      {/* Soft Golden Aura Directly On Ivory Card (No Box Background Rectangle) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.15, scale: 0.7 }}
        animate={
          isOpening
            ? { opacity: [0.3, 0.95, 0.75], scale: [0.8, 1.25, 1.1] }
            : { opacity: [0.18, 0.35, 0.18], scale: [0.92, 1, 0.92] }
        }
        transition={
          isOpening
            ? { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
            : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
        }
        className="pointer-events-none absolute top-14 left-1/2 h-56 w-72 -translate-x-1/2 rounded-full bg-radial from-[#E9C77B]/48 via-[#D9A09F]/20 to-transparent"
      />

      {/* Twinkling Gold Sparkles Burst on Open */}
      {isOpening &&
        CHEST_SPARKLES.map((sp, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 24 24"
            initial={{ opacity: 0, scale: 0, y: 55 }}
            animate={{
              opacity: [0, 1, 0.9, 0],
              scale: [0, 1.2, 0.95, 0.35],
              y: [55, -18, -34],
            }}
            transition={{ duration: 1.45, delay: sp.delay, ease: 'easeOut' }}
            style={{ left: sp.x, top: sp.y, width: sp.size, height: sp.size }}
            className="pointer-events-none absolute z-30"
            aria-hidden="true"
          >
            <path d="M12 0 L14.8 9.2 L24 12 L14.8 14.8 L12 24 L9.2 14.8 L0 12 L9.2 9.2 Z" fill="#C6A169" />
          </motion.svg>
        ))}

      {/* Large Faceted Royal Hexagonal Keepsake Chest Base SVG */}
      <svg
        viewBox="0 0 460 360"
        className="pointer-events-none relative z-10 h-full w-full drop-shadow-[0_22px_34px_rgba(74,40,48,0.22)]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="chestFrontPanel" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF8F1" />
            <stop offset="100%" stopColor="#EFE0CE" />
          </linearGradient>
          <linearGradient id="chestSideLeft" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#DCC4AE" />
            <stop offset="100%" stopColor="#EFE0CE" />
          </linearGradient>
          <linearGradient id="chestSideRight" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E9D6C1" />
            <stop offset="100%" stopColor="#CBB096" />
          </linearGradient>
          <linearGradient id="velvetTrayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6B2D3E" />
            <stop offset="50%" stopColor="#4A1D29" />
            <stop offset="100%" stopColor="#38141D" />
          </linearGradient>
          <linearGradient id="antiqueGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5DFA8" />
            <stop offset="50%" stopColor="#C6A169" />
            <stop offset="100%" stopColor="#8F6934" />
          </linearGradient>
        </defs>

        {/* Ground Shadow & Thin Gold Floor Halo */}
        <ellipse cx="230" cy="316" rx="164" ry="22" fill="#4A3D36" fillOpacity="0.12" />
        <ellipse cx="230" cy="312" rx="176" ry="26" stroke="#C6A169" strokeWidth="1.4" strokeOpacity="0.55" strokeDasharray="6 6" />

        {/* Ornate Royal Curved Legs (4 Carved Gold Feet) */}
        <path d="M98 286 Q90 306 106 310 Q116 306 118 292 Z" fill="url(#antiqueGoldGrad)" />
        <path d="M362 286 Q370 306 354 310 Q344 306 342 292 Z" fill="url(#antiqueGoldGrad)" />
        <path d="M164 298 Q160 318 176 320 Q186 316 186 302 Z" fill="url(#antiqueGoldGrad)" />
        <path d="M296 298 Q300 318 284 320 Q274 316 274 302 Z" fill="url(#antiqueGoldGrad)" />

        {/* 3-Facet Royal Hexagon Chest Body (Left, Front, Right Panels) */}
        <polygon points="74,174 148,202 148,300 84,274" fill="url(#chestSideLeft)" stroke="#C6A169" strokeWidth="1.6" />
        <polygon points="148,202 312,202 312,304 148,304" fill="url(#chestFrontPanel)" stroke="#C6A169" strokeWidth="1.8" />
        <polygon points="312,202 386,174 376,274 312,300" fill="url(#chestSideRight)" stroke="#C6A169" strokeWidth="1.6" />

        {/* Recessed Gold Filigree Molding on Each Chest Panel */}
        <polygon points="88,192 136,210 136,282 94,264" fill="none" stroke="#B18A4B" strokeWidth="1.1" />
        <rect x="162" y="214" width="136" height="76" rx="10" fill="none" stroke="#B18A4B" strokeWidth="1.2" />
        <polygon points="324,210 372,192 366,264 324,282" fill="none" stroke="#B18A4B" strokeWidth="1.1" />

        {/* Dusty-Rose Satin Vertical Ribbon Down the Center */}
        <rect x="214" y="202" width="32" height="102" fill="#E3B3B8" fillOpacity="0.88" />
        <line x1="214" y1="202" x2="214" y2="304" stroke="#C6A169" strokeWidth="1" />
        <line x1="246" y1="202" x2="246" y2="304" stroke="#C6A169" strokeWidth="1" />

        {/* Top Open Faceted Rim & Rich Royal Velvet Interior Cushion */}
        <polygon points="74,174 148,142 312,142 386,174 312,202 148,202" fill="url(#antiqueGoldGrad)" />
        <polygon points="88,173 154,149 306,149 372,173 306,195 154,195" fill="url(#velvetTrayGrad)" />

        {/* Glowing Miniature Heart Inside Chest — Hidden Completely While Closed */}
        {isOpening && (
          <path
            d="M230 184 C230 184 210 171 210 159 C210 152 216 147 222 147 C226 147 229 150 230 153 C231 150 234 147 238 147 C244 147 250 152 250 159 C250 171 230 184 230 184 Z"
            fill="#A8C29F"
            stroke="#E9C77B"
            strokeWidth="1.4"
          />
        )}

        {/* Front Antique-Gold Diamond Royal Clasp (No Heart on Closed Exterior) */}
        <g transform="translate(230, 206)">
          <circle cx="0" cy="0" r="14" fill="url(#antiqueGoldGrad)" stroke="#7A5624" strokeWidth="1.2" />
          <polygon points="0,-7 6,0 0,7 -6,0" fill="#4A1D29" stroke="#F5DFA8" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="2" fill="#F5DFA8" />
        </g>
      </svg>

      {/* Hinged Faceted Domed Royal Lid + Big Satin Bow (Covers Rim Cleanly When Closed, Lifts Upward on Open) */}
      <motion.svg
        viewBox="0 0 360 150"
        initial={false}
        animate={
          isOpening
            ? { y: -148, x: -34, rotateZ: -22, rotateX: 30, scale: 0.9, opacity: 0 }
            : { y: 0, x: 0, rotateZ: 0, rotateX: 0, scale: 1, opacity: 1 }
        }
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-[72px] z-20 h-[142px] w-[86%] max-w-[312px] drop-shadow-[0_14px_22px_rgba(74,40,48,0.22)] sm:top-[80px] sm:h-[160px] sm:w-[366px] sm:max-w-[366px]"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lidFacetCenter" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFBF7" />
            <stop offset="100%" stopColor="#F0E0CE" />
          </linearGradient>
          <linearGradient id="lidFacetSide" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6D2BE" />
            <stop offset="100%" stopColor="#D3BA9F" />
          </linearGradient>
        </defs>

        <polygon points="18,108 92,72 268,72 342,108 268,136 92,136" fill="url(#lidFacetSide)" stroke="#C6A169" strokeWidth="1.8" />
        <polygon points="56,88 110,56 250,56 304,88 262,126 98,126" fill="url(#lidFacetCenter)" stroke="#C6A169" strokeWidth="1.6" />

        <polygon points="164,56 196,56 202,136 158,136" fill="#E3B3B8" fillOpacity="0.9" stroke="#C6A169" strokeWidth="1" />
        <polygon points="34,102 326,102 318,116 42,116" fill="#E3B3B8" fillOpacity="0.72" />

        <path
          d="M180 68 C132 18, 70 28, 92 66 C104 82, 152 76, 180 68 Z"
          fill="#F4CFD4"
          stroke="#C6A169"
          strokeWidth="1.6"
        />
        <path
          d="M180 68 C228 18, 290 28, 268 66 C256 82, 208 76, 180 68 Z"
          fill="#F4CFD4"
          stroke="#C6A169"
          strokeWidth="1.6"
        />
        <path d="M180 68 C148 36, 114 44, 124 64" stroke="#FFFDF9" strokeWidth="1.4" strokeOpacity="0.8" />
        <path d="M180 68 C212 36, 246 44, 236 64" stroke="#FFFDF9" strokeWidth="1.4" strokeOpacity="0.8" />
        <circle cx="180" cy="68" r="10" fill="#E9B8BF" stroke="#C6A169" strokeWidth="1.6" />
        <circle cx="180" cy="68" r="4" fill="#FFF8EE" />
      </motion.svg>

      {/* Tap Box to Open CTA */}
      {boxStage === 'closed' && (
        <motion.button
          type="button"
          onClick={onOpenBox}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1 z-30 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#98713B] bg-[#3D3029] px-6 py-2.5 text-[10px] font-semibold tracking-[0.22em] text-[#FFFDF8] uppercase shadow-lg"
        >
          <Gift className="h-3.5 w-3.5 text-[#E9C77B]" />
          Tap Box to Open
        </motion.button>
      )}
    </div>
  )
}

/* Dedicated Mounted Scratch-Heart Component — Always paints sage foil on mount BEFORE revealing date */
function EmergedScratchHeart({ mainWedding, revealed, onReveal }) {
  const canvasRef = useRef(null)
  const boxRef = useRef(null)
  const drawingRef = useRef(false)
  const hasScratchedRef = useRef(false)
  const paintedSizeRef = useRef({ w: 0, h: 0 })
  const checkCountRef = useRef(0)
  const revealedRef = useRef(revealed)
  const [foilReady, setFoilReady] = useState(false)

  useEffect(() => {
    revealedRef.current = revealed
  }, [revealed])

  const paintSageHeart = useCallback((force = false) => {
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

    const grad = ctx.createLinearGradient(0, 0, w, h)
    grad.addColorStop(0, '#8FA58A')
    grad.addColorStop(0.5, '#7A9276')
    grad.addColorStop(1, '#6A8266')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)

    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.42)' : 'rgba(232,208,155,0.55)'
      ctx.beginPath()
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.8 + 0.6, 0, Math.PI * 2)
      ctx.fill()
    }

    ctx.restore()
    setFoilReady(true)
  }, [])

  useEffect(() => {
    paintSageHeart()
    const raf = requestAnimationFrame(() => paintSageHeart())
    const ro = typeof ResizeObserver !== 'undefined' && boxRef.current
      ? new ResizeObserver(() => {
        if (!revealedRef.current) paintSageHeart()
      })
      : null
    if (ro && boxRef.current) ro.observe(boxRef.current)
    return () => {
      cancelAnimationFrame(raf)
      ro?.disconnect()
    }
  }, [paintSageHeart])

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
    const normalized = Math.min(100, Math.round((Math.max(0, raw - 0.38) / 0.62) * 100))
    if (normalized >= 42) onReveal()
  }, [onReveal])

  const scratchAt = (cx, cy) => {
    if (revealedRef.current) return
    const canvas = canvasRef.current
    if (!canvas) return
    hasScratchedRef.current = true
    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.save()
    traceHeart(ctx, rect.width, rect.height)
    ctx.clip()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.beginPath()
    ctx.arc(cx - rect.left, cy - rect.top, 28, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()

    checkCountRef.current += 1
    if (checkCountRef.current % 10 === 0) measureScratch()
  }

  return (
    <div
      ref={boxRef}
      className="relative mx-auto aspect-[400/360] w-full max-w-[320px] sm:max-w-[370px]"
    >
      <svg
        viewBox="0 0 400 360"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full drop-shadow-[0_14px_28px_rgba(122,107,98,0.18)]"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="videoHeartClip" clipPathUnits="objectBoundingBox">
            <path d={HEART_CLIP_NORMALIZED} />
          </clipPath>
        </defs>
        <path d={HEART_PATH_D} fill="#FFFDF8" stroke="#C6A169" strokeWidth="2" />
      </svg>

      <div
        className="absolute inset-0 z-10 overflow-hidden"
        style={{ clipPath: 'url(#videoHeartClip)' }}
      >
        {/* Wedding Date Underneath — Only visible after sage foil has painted cleanly */}
        <div
          className={`relative flex h-full w-full flex-col items-center justify-center px-10 pb-8 text-center transition-opacity duration-200 ${foilReady || revealed ? 'opacity-100' : 'opacity-0'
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

        {/* Sage-Green Scratch Canvas Foil Overlay */}
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            if (revealed) return
            drawingRef.current = true
            e.currentTarget.setPointerCapture?.(e.pointerId)
            scratchAt(e.clientX, e.clientY)
          }}
          onPointerMove={(e) => {
            if (!drawingRef.current || revealed) return
            scratchAt(e.clientX, e.clientY)
          }}
          onPointerUp={() => {
            drawingRef.current = false
            measureScratch()
          }}
          onPointerCancel={() => {
            drawingRef.current = false
          }}
          aria-label="Scratch the sage green heart to reveal the wedding date"
          className={`absolute inset-0 z-20 touch-none cursor-crosshair transition-opacity duration-500 ${revealed ? 'pointer-events-none opacity-0' : 'opacity-100'
            }`}
        />

        {/* Clean Text Prompt on Top of Unscratched Sage Heart (Hand Symbol Removed) */}
        {!revealed && (
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center pb-3">
            <span className="rounded-full bg-white/20 px-3.5 py-1 text-[10px] font-semibold tracking-[0.22em] text-white uppercase">
              Scratch Heart
            </span>
          </div>
        )}
      </div>
    </div>
  )
}

export function ScratchHeartDate() {
  // 'closed' -> 'opening' -> 'opened'
  const [boxStage, setBoxStage] = useState('closed')
  const [revealed, setRevealed] = useState(false)
  const openTimerRef = useRef(null)
  const { config } = useWeddingConfig()
  const { mainWedding } = config

  useEffect(() => {
    return () => {
      if (openTimerRef.current) window.clearTimeout(openTimerRef.current)
    }
  }, [])

  const handleOpenBox = () => {
    if (boxStage !== 'closed') return
    setBoxStage('opening')
    try { navigator.vibrate?.(16) } catch { /* ignore */ }

    try {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!prefersReduced) {
        confetti({
          particleCount: 44,
          spread: 78,
          origin: { y: 0.58 },
          colors: ['#FFF8EE', '#F4CFD4', '#C6A169', '#8FA58A'],
          zIndex: 200,
        })
      }
    } catch {
      // Ignore
    }

    if (openTimerRef.current) window.clearTimeout(openTimerRef.current)
    openTimerRef.current = window.setTimeout(() => {
      setBoxStage('opened')
    }, 450)
  }

  const handleReplayBox = () => {
    setRevealed(false)
    setBoxStage('closed')
  }

  const completeReveal = useCallback(() => {
    setRevealed((prev) => {
      if (prev) return prev
      try { navigator.vibrate?.([16, 40, 22]) } catch { /* ignore */ }
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (!prefersReduced) {
        confetti({
          particleCount: 55,
          spread: 85,
          origin: { y: 0.55 },
          colors: ['#8FA58A', '#D9A09F', '#E9D9C4', '#B69054', '#FFFDF8'],
          zIndex: 200,
        })
      }
      return true
    })
  }, [])

  return (
    <section
      id="save-the-date"
      className="relative overflow-hidden bg-transparent px-4 py-12 sm:px-6 sm:py-16"
    >
      <ScallopedArchFrame>
        <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.34em] text-[#B69054] uppercase">
          <Sparkles className="h-3 w-3" />
          Save The Date
        </p>
        <h2 className="mt-2 font-script text-4xl text-[#4A3D36] sm:text-5xl">
          {boxStage === 'opened' ? 'Scratch to Reveal' : 'Open the Royal Chest'}
        </h2>
        <p className="mt-1.5 text-xs font-medium tracking-[0.12em] text-[#7A6B62]">
          {boxStage === 'closed'
            ? 'Tap the keepsake treasure box to bring out the heart'
            : boxStage === 'opening'
              ? 'Opening the keepsake chest...'
              : revealed
                ? 'Our special day is officially unveiled!'
                : 'Scratch the heart that emerged to reveal our wedding date'}
        </p>

        {/* Unified Interactive Stage: Closed Box -> Box Opens & Heart Rises Out Above Open Chest */}
        <div className="relative mx-auto mt-5 flex min-h-[370px] w-full max-w-[440px] items-center justify-center sm:min-h-[410px]">
          {/* Keepsake Box Stays Visible Underneath as Lid Opens & Heart Rises Out */}
          <motion.div
            animate={
              boxStage === 'opened'
                ? { y: 112, scale: 0.66, opacity: 0.72 }
                : { y: 0, scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="w-full"
          >
            <FacetedKeepsakeChest boxStage={boxStage} onOpenBox={handleOpenBox} />
          </motion.div>

          {/* Heart Emerges Out From Inside the Open Box & Waits to Be Scratched */}
          <AnimatePresence>
            {boxStage === 'opened' && (
              <motion.div
                key="emerged-heart"
                initial={{ opacity: 0, scale: 0.16, y: 145 }}
                animate={{ opacity: 1, scale: 1, y: -18 }}
                exit={{ opacity: 0, scale: 0.2, y: 120 }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-x-0 top-0 z-30 flex flex-col items-center"
              >
                <EmergedScratchHeart
                  mainWedding={mainWedding}
                  revealed={revealed}
                  onReveal={completeReveal}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-4 font-serif text-base italic text-[#7A6B62]">
          We can&apos;t wait to celebrate with you
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <a
            href={config.getGoogleCalendarUrl({
              name: 'Wedding Ceremony',
              isoStart: mainWedding.isoDate,
              isoEnd: `${mainWedding.isoDate.slice(0, 10)}T23:59:00+05:30`,
              venue: mainWedding.venueName,
            })}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#7B8E6E] px-7 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#FFFDF8] uppercase shadow-sm transition hover:bg-[#6A7C5E]"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            Save The Date
          </a>

          {boxStage === 'opened' && (
            <button
              type="button"
              onClick={handleReplayBox}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6A169] bg-[#FFFDF8] px-5 py-2.5 text-[10px] font-semibold tracking-[0.18em] text-[#4A3D36] uppercase shadow-xs transition hover:border-[#98713B]"
            >
              <RotateCcw className="h-3 w-3 text-[#98713B]" />
              Replay Box
            </button>
          )}
        </div>
      </ScallopedArchFrame>
    </section>
  )
}
