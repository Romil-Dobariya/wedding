import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import confetti from 'canvas-confetti'
import { ChevronDown, Sparkles } from 'lucide-react'
import { useWeddingConfig } from '../context/WeddingCustomizationContext'

/* Subtle Crimson-Maroon Damask Pattern */
const MAROON_DAMASK_PATTERN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='76' height='76' viewBox='0 0 76 76'%3E%3Cg fill='%23560719' fill-opacity='0.42'%3E%3Cpath d='M38 10 C44 20, 44 28, 38 34 C32 28, 32 20, 38 10Z'/%3E%3Cpath d='M38 66 C44 56, 44 48, 38 42 C32 48, 32 56, 38 66Z'/%3E%3Cpath d='M16 38 C24 32, 30 32, 36 38 C30 44, 24 44, 16 38Z'/%3E%3Cpath d='M60 38 C52 32, 46 32, 40 38 C46 44, 52 44, 60 38Z'/%3E%3Ccircle cx='38' cy='38' r='3.5'/%3E%3C/g%3E%3C/svg%3E")`

/* Multi-Layered Scalloped Indian Lotus Mandala matching reference door */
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
      {/* Outer Pointed Scalloped Lotus Petals */}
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
      {/* Middle Layered Lotus Petals */}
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
      {/* Inner Ornate Concentric Medallion */}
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

/* Animated Dark Ornate Royal Circle + Centered Triple-Gold Jewel-Filigree Hexagon (Zero Leaves) */
function AnimatedHexagonFloralFrame({ animateStart, reducedMotion = false }) {
  const hexOuter = '300,68 501,184 501,416 300,532 99,416 99,184'
  const hexMid = '300,79 491,189.5 491,410.5 300,521 109,410.5 109,189.5'
  const hexInner = '300,90 482,195 482,405 300,510 118,405 118,195'
  const hexVertices = [
    [300, 68],
    [501, 184],
    [501, 416],
    [300, 532],
    [99, 416],
    [99, 184],
  ]

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible" aria-hidden="true">
      {/* True 1:1 Aspect-Square SVG: Dark Ornate Designed Circle enclosing the Hexagon */}
      <svg viewBox="0 0 600 600" className="h-full w-full overflow-visible" fill="none">
        <defs>
          <radialGradient id="darkRoyalCircleGrad" cx="50%" cy="50%" r="50%">
            <stop offset="76%" stopColor="#5C3F18" />
            <stop offset="90%" stopColor="#875E24" />
            <stop offset="100%" stopColor="#422C0F" />
          </radialGradient>
          <linearGradient id="circleGoldRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9E3A6" />
            <stop offset="50%" stopColor="#D6AA57" />
            <stop offset="100%" stopColor="#8E6526" />
          </linearGradient>
        </defs>

        {/* Subtle Dark Ambient Halo Behind Circle */}
        <motion.circle
          cx="300"
          cy="300"
          r="294"
          fill="#986D2A"
          fillOpacity="0.18"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={animateStart ? { scale: 1, opacity: 1 } : { scale: 0.85, opacity: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        />

        {/* Rotating Dark Royal Ornamental Circle Band */}
        <motion.g
          style={{ transformOrigin: '300px 300px' }}
          initial={{ scale: 0.88, rotate: -30, opacity: 0 }}
          animate={
            animateStart
              ? reducedMotion
                ? { scale: 1, rotate: 0, opacity: 1 }
                : { scale: 1, rotate: 330, opacity: 1 }
              : { scale: 0.88, rotate: -30, opacity: 0 }
          }
          transition={{
            scale: { duration: reducedMotion ? 0.2 : 1.05, delay: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: reducedMotion ? 0.2 : 0.85, delay: reducedMotion ? 0 : 0.2 },
            rotate: reducedMotion ? { duration: 0 } : { duration: 72, repeat: Infinity, ease: 'linear' },
          }}
        >
          {/* Dark Espresso/Bronze Ring Body (r=248 to r=290) */}
          <path
            d="M300 10 A290 290 0 1 1 299.9 10 Z M300 52 A248 248 0 1 0 300.1 52 Z"
            fill="url(#darkRoyalCircleGrad)"
            fillRule="evenodd"
          />

          {/* Outer & Inner Metallic Gold Rims */}
          <circle cx="300" cy="300" r="290" stroke="url(#circleGoldRim)" strokeWidth="2.8" />
          <circle cx="300" cy="300" r="283" stroke="#E9C77B" strokeWidth="0.9" strokeOpacity="0.7" />
          <circle cx="300" cy="300" r="254" stroke="#E9C77B" strokeWidth="0.9" strokeOpacity="0.65" />
          <circle cx="300" cy="300" r="248" stroke="url(#circleGoldRim)" strokeWidth="2.4" />

          {/* Delicate Inner Dashed Gold Filigree Ring */}
          <circle cx="300" cy="300" r="241" stroke="#98713B" strokeWidth="1.1" strokeDasharray="4 6" />

          {/* 24 Scalloped Royal Gold Arch Beads Along the Dark Circle */}
          {Array.from({ length: 24 }).map((_, i) => {
            const deg = i * 15
            return (
              <g key={`bead-${deg}`} transform={`rotate(${deg} 300 300)`}>
                <circle cx="300" cy="31" r={i % 2 === 0 ? '3.4' : '1.9'} fill="#E9C77B" fillOpacity={i % 2 === 0 ? '0.92' : '0.65'} />
                <path
                  d="M289 48 Q300 38 311 48"
                  stroke="#C6A169"
                  strokeWidth="1"
                  strokeOpacity="0.7"
                />
              </g>
            )
          })}

          {/* 12 Ornate Diamond-Starburst Medallions Around the Dark Circle */}
          {Array.from({ length: 12 }).map((_, i) => {
            const deg = i * 30
            return (
              <g key={`medallion-${deg}`} transform={`rotate(${deg} 300 300)`}>
                <polygon
                  points="300,17 307,31 300,45 293,31"
                  fill="#6E4C1B"
                  stroke="#F9E3A6"
                  strokeWidth="1.3"
                />
                <circle cx="300" cy="31" r="2.2" fill="#FFFDF8" />
              </g>
            )
          })}
        </motion.g>

        {/* Centered Triple-Gold Jewel-Filigree Hexagon Strictly Inside the Dark Circle */}
        <motion.g
          style={{ transformOrigin: '300px 300px' }}
          initial={{ scale: 1.35, rotate: -120, opacity: 0 }}
          animate={animateStart ? { scale: 1, rotate: 0, opacity: 1 } : { scale: 1.35, rotate: -120, opacity: 0 }}
          transition={{ duration: 1.2, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Outer Antique Gold Hexagon */}
          <polygon
            points={hexOuter}
            stroke="#98713B"
            strokeWidth="3"
            fill="#FFFDF9"
            fillOpacity="0.96"
          />
          {/* Middle Champagne Dashed Filigree */}
          <polygon
            points={hexMid}
            stroke="#C6A169"
            strokeWidth="1.2"
            strokeDasharray="7 5"
          />
          {/* Inner Animated Path-Traced Gold Frame */}
          <motion.polygon
            points={hexInner}
            stroke="#B18A4B"
            strokeWidth="1.7"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={animateStart ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.35, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* 6 Diamond Corner Jewels */}
          {hexVertices.map(([cx, cy], idx) => (
            <motion.g
              key={idx}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
              initial={{ scale: 0, opacity: 0 }}
              animate={animateStart ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{ duration: 0.45, delay: 0.78 + idx * 0.08 }}
            >
              <polygon
                points={`${cx},${cy - 9} ${cx + 8},${cy} ${cx},${cy + 9} ${cx - 8},${cy}`}
                fill="#6E4C1B"
                stroke="#F9E3A6"
                strokeWidth="1.6"
              />
              <circle cx={cx} cy={cy} r="2.3" fill="#FFFDF8" />
            </motion.g>
          ))}
        </motion.g>
      </svg>
    </div>
  )
}

/* Full-Viewport Top-Left & Bottom-Right Watercolor Ivory Roses (matching reference image) */
function ViewportWatercolorRoses({ animateStart }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Soft watercolor wash (no heavy blur filter) */}
      <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-radial from-[#F2EAE0]/70 via-[#F2EAE0]/25 to-transparent" />
      <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-radial from-[#F2EAE0]/70 via-[#F2EAE0]/25 to-transparent" />

      {/* Top-Left Real Watercolor Ivory Rose Bouquet — Optimized Transparent WebP */}
      <motion.img
        src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
        width={900}
        height={900}
        alt=""
        fetchPriority="high"
        decoding="async"
        initial={{ scale: 0.45, x: -40, y: -40, opacity: 0 }}
        animate={animateStart ? { scale: 1, x: 0, y: 0, opacity: 1 } : { scale: 0.45, x: -40, y: -40, opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-0 top-0 h-52 w-52 object-contain object-left-top will-change-transform sm:h-[420px] sm:w-[420px] md:h-[500px] md:w-[500px]"
      />

      {/* Bottom-Right Real Watercolor Ivory Rose Bouquet — Optimized Transparent WebP */}
      <motion.img
        src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
        width={900}
        height={900}
        alt=""
        fetchPriority="high"
        decoding="async"
        initial={{ scale: 0.45, x: 40, y: 40, opacity: 0, rotate: 180 }}
        animate={
          animateStart
            ? { scale: 1, x: 0, y: 0, opacity: 1, rotate: 180 }
            : { scale: 0.45, x: 40, y: 40, opacity: 0, rotate: 180 }
        }
        transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 right-0 h-52 w-52 object-contain object-left-top will-change-transform sm:h-[420px] sm:w-[420px] md:h-[500px] md:w-[500px]"
      />
    </div>
  )
}

/* Kept Unchanged: Royal Crimson-Maroon Damask Curved Door & Golden Mandala */
function RoyalMaroonMandalaDoors({ stage, onOpen, reducedMotion = false }) {
  const isOpening = stage === 'door_opening' || stage === 'hero_revealed'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: stage === 'hero_revealed' ? 0 : 1 }}
      transition={{ duration: 0.7 }}
      style={{ perspective: '1800px' }}
      className="fixed inset-0 z-[120] overflow-hidden bg-[#1D0208]"
    >
      <motion.div
        initial={{ x: '15%', opacity: 0 }}
        animate={isOpening ? { x: '105%', rotateY: 24, opacity: 0 } : { x: '0%', rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{
          transformOrigin: 'right center',
          transformStyle: 'preserve-3d',
          background: 'radial-gradient(circle at 75% 50%, #9E1334 0%, #6A0920 55%, #3C0310 100%)',
        }}
        onClick={onOpen}
        className="absolute inset-0 z-10 cursor-pointer overflow-hidden will-change-transform"
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: MAROON_DAMASK_PATTERN, backgroundSize: '76px 76px' }}
        />

        <motion.div
          initial={{ scale: reducedMotion ? 1 : 0.75, rotate: reducedMotion ? 0 : -30 }}
          animate={reducedMotion ? { scale: 1, rotate: 0 } : { scale: 1, rotate: 360 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  scale: { duration: 1.0, ease: [0.22, 1, 0.36, 1] },
                  rotate: { duration: 60, repeat: Infinity, ease: 'linear' },
                }
          }
          className="pointer-events-none absolute right-[-22%] top-1/2 h-[260px] w-[260px] -translate-y-1/2 will-change-transform sm:right-[-4%] sm:h-[480px] sm:w-[480px]"
        >
          <GoldenMandala className="h-full w-full" />
        </motion.div>

        <CornerGoldLotus className="pointer-events-none absolute right-0 top-0 h-16 w-16 -scale-x-100 sm:h-28 sm:w-28" />
        <CornerGoldLotus className="pointer-events-none absolute bottom-0 right-0 h-16 w-16 scale-x-[-1] scale-y-[-1] sm:h-28 sm:w-28" />
      </motion.div>

      <motion.div
        initial={{ x: '-35%', opacity: 0 }}
        animate={isOpening ? { x: '-105%', rotateY: -26, opacity: 0 } : { x: '0%', rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
        onClick={onOpen}
        className="absolute inset-0 z-20 cursor-pointer will-change-transform"
      >
        <svg
          viewBox="0 0 400 800"
          preserveAspectRatio="none"
          className="h-full w-full sm:hidden"
          aria-hidden="true"
        >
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

        <svg
          viewBox="0 0 1000 600"
          preserveAspectRatio="none"
          className="hidden h-full w-full sm:block"
          aria-hidden="true"
        >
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
      </motion.div>

      {/* Smaller Ornate Golden Mandala Positioned Directly ON the Curved Golden Seam */}
      <motion.div
        animate={isOpening ? { opacity: 0, scale: 1.35, rotate: 160 } : { opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-0 z-30"
      >
        <button
          type="button"
          onClick={onOpen}
          aria-label="Tap mandala to open royal wedding doors"
          className="pointer-events-auto absolute left-[67%] top-1/2 flex -translate-x-1/2 -translate-y-1/2 touch-manipulation cursor-pointer flex-col items-center transition-transform active:scale-95 focus:outline-none sm:left-[72%]"
        >
          <motion.div
            animate={reducedMotion ? undefined : { rotate: -360 }}
            transition={reducedMotion ? undefined : { duration: 28, repeat: Infinity, ease: 'linear' }}
            className="h-32 w-32 will-change-transform sm:h-48 sm:w-48"
          >
            <GoldenMandala className="h-full w-full" />
          </motion.div>

          <motion.span
            animate={{ opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            className="mt-4 -ml-16 inline-flex max-w-[210px] items-center justify-center gap-1.5 rounded-full border border-[#F5D37E] bg-[#490514] px-4 py-2 text-[9px] font-semibold tracking-[0.16em] text-[#FCE7A2] uppercase shadow-xl transition hover:scale-105 sm:ml-0 sm:max-w-[240px] sm:px-5"
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#FCE7A2]" />
            Touch Mandala to Unveil Our Story
          </motion.span>
        </button>
      </motion.div>
    </motion.div>
  )
}

export function OpeningSequence({ isIntroDone, onFinishIntro }) {
  // 'doors' -> 'door_opening' -> 'hero_revealed'
  const [stage, setStage] = useState('doors')
  const { config } = useWeddingConfig()
  const { couple } = config
  const reducedMotion = useReducedMotion()
  const timersRef = useRef([])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      timers.length = 0
    }
  }, [])

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), { stiffness: 180, damping: 20 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), { stiffness: 180, damping: 20 })

  const handleCardPointerMove = (e) => {
    if (reducedMotion || e.pointerType !== 'mouse') return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handleCardMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const handleShowerBlessings = () => {
    if (reducedMotion) return
    try {
      confetti({
        particleCount: 38,
        spread: 84,
        origin: { y: 0.55 },
        colors: ['#FFFDF8', '#E9D9C4', '#D8B878', '#9BA987'],
        zIndex: 200,
      })
    } catch {
      // Ignore
    }
  }

  const handleOpenDoors = () => {
    if (stage !== 'doors') return
    setStage('door_opening')

    if (!reducedMotion) {
      timersRef.current.push(window.setTimeout(handleShowerBlessings, 220))
    }

    // Let the 0.85s 3D doors finish swinging open cleanly before revealing scroll section below
    timersRef.current.push(
      window.setTimeout(() => {
        setStage('hero_revealed')
        onFinishIntro()
      }, reducedMotion ? 120 : 840)
    )
  }

  const animActive = stage !== 'doors'

  return (
    <section
      id="welcome"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-transparent pt-16 pb-28 text-center sm:pb-32"
    >
      {/* Full-Viewport Top-Left & Bottom-Right Watercolor Ivory Roses (matching reference image) */}
      <ViewportWatercolorRoses animateStart={animActive} />

      {/* ═══ AFTER DOOR OPENS: DARK ORNATE CIRCLE ENCLOSING HEXAGONAL GOLD FRAME ═══ */}
      <div style={{ perspective: '1300px' }} className="relative z-10 mx-auto flex w-full max-w-[380px] flex-col items-center justify-center px-2 sm:max-w-[660px] sm:px-4">
        <motion.div
          onPointerMove={handleCardPointerMove}
          onPointerLeave={handleCardMouseLeave}
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          className="relative flex aspect-square w-[min(92vw,365px)] flex-col items-center justify-center px-10 py-10 sm:w-[590px] sm:px-20 sm:py-16"
        >
          <AnimatedHexagonFloralFrame animateStart={animActive} reducedMotion={reducedMotion} />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={animActive ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.95 }}
            transition={{ duration: 0.9, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full flex-col items-center"
          >
            {/* Golden Interlocked Rings Crest */}
            <svg viewBox="0 0 64 36" className="mb-2 h-6 w-11 sm:mb-3 sm:h-8 sm:w-14" fill="none" aria-hidden="true">
              <circle cx="24" cy="20" r="11" stroke="#C6A169" strokeWidth="2" />
              <circle cx="40" cy="20" r="11" stroke="#B69054" strokeWidth="2" />
              <path d="M32 3 L34 8 L39 10 L34 12 L32 17 L30 12 L25 10 L30 8 Z" fill="#D8B878" />
            </svg>

            <p className="text-[8px] font-semibold tracking-[0.24em] text-[#8E6526] uppercase sm:text-[11px] sm:tracking-[0.32em]">
              Together With Their Families
            </p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={animActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.65, delay: 0.7 }}
              style={{ textShadow: '0 2px 10px rgba(214, 170, 87, 0.5)' }}
              className="mt-2 font-script text-[clamp(2.35rem,8.5vw,5.2rem)] leading-[0.95] text-[#4E3412] sm:mt-4"
            >
              {couple.groomName}
            </motion.h1>

            <span className="my-1 font-serif text-lg italic text-[#C49444] sm:my-1.5 sm:text-2xl">&amp;</span>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={animActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.65, delay: 0.85 }}
              style={{ textShadow: '0 2px 10px rgba(214, 170, 87, 0.5)' }}
              className="font-script text-[clamp(2.35rem,8.5vw,5.2rem)] leading-[0.95] text-[#4E3412]"
            >
              {couple.brideName}
            </motion.h1>
          </motion.div>
        </motion.div>

        {/* Action Options Cleanly Below the Circular Hexagon Frame (Zero Overlap With Borders) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={animActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.75, delay: 1.25 }}
          className="relative z-20 mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-8"
        >
          <motion.button
            type="button"
            onClick={handleShowerBlessings}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ backgroundColor: 'var(--pill-tint)' }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#B1843B] px-5 py-2.5 text-[10px] font-semibold tracking-[0.2em] text-[#5C3F18] uppercase shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#986D2A]" />
            Sparkle
          </motion.button>

          {isIntroDone && (
            <motion.a
              href="#invitation"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#F5DFA8]/75 bg-gradient-to-r from-[#8B6123] via-[#A97B34] to-[#744F19] px-6 py-2.5 text-[10px] font-semibold tracking-[0.22em] text-[#FFFDF7] uppercase shadow-md"
            >
              Enter Celebration
              <ChevronDown className="h-3.5 w-3.5 text-[#FCE5A6]" />
            </motion.a>
          )}
        </motion.div>
      </div>

      {/* ═══ STAGE 1 & 2: ROYAL CRIMSON-MAROON DAMASK & GOLDEN MANDALA DOORS (UNCHANGED) ═══ */}
      {stage !== 'hero_revealed' && (
        <RoyalMaroonMandalaDoors stage={stage} onOpen={handleOpenDoors} reducedMotion={reducedMotion} />
      )}
    </section>
  )
}
