import { useCallback, useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { FloralDecorations } from './FloralDecorations'
import { FloatingPetals } from './FloatingPetals'

function HangingOrnament({ side = 'left', isHovered }) {
  return (
    <motion.svg
      viewBox="0 0 64 116"
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 0.85, y: 0 }}
      transition={{ duration: 0.42, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className={`inv-pendant-sway pointer-events-none absolute top-7 z-[4] h-20 w-10 sm:top-9 sm:h-24 sm:w-12 ${
        side === 'left' ? 'left-6 sm:left-14' : 'right-6 sm:right-14'
      }`}
      style={{ animationDelay: side === 'right' ? '-2.4s' : '0s' }}
    >
      <line x1="32" y1="0" x2="32" y2="34" stroke="#98713B" strokeWidth="1" strokeOpacity="0.65" />
      {/* Gold filigree bezel */}
      <polygon
        points="32,30 39,38 32,46 25,38"
        fill={isHovered ? '#E9C77B' : '#F5EBDD'}
        stroke="#98713B"
        strokeWidth="1"
      />
      {/* Delicate Mughal floral bell */}
      <path
        d="M14 66 C18 46, 46 46, 50 66 Z"
        fill="#D8B4B0"
        fillOpacity="0.82"
        stroke="#98713B"
        strokeWidth="0.9"
      />
      <circle cx="24" cy="60" r="3.6" fill="#FBF8EF" fillOpacity="0.9" />
      <circle cx="32" cy="57" r="4.2" fill="#F5EBDD" stroke="#98713B" strokeOpacity="0.45" strokeWidth="0.7" />
      <circle cx="40" cy="60" r="3.6" fill="#FBF8EF" fillOpacity="0.9" />
      {/* Hanging pearl strands */}
      {[20, 32, 44].map((x, idx) => (
        <g key={x}>
          <line x1={x} y1="66" x2={x} y2={idx === 1 ? 98 : 84} stroke="#98713B" strokeWidth="0.8" strokeOpacity="0.6" />
          <circle cx={x} cy={idx === 1 ? 101 : 87} r={idx === 1 ? 2.6 : 2} fill="#FBF8EF" stroke="#98713B" strokeWidth="0.8" />
        </g>
      ))}
    </motion.svg>
  )
}

/**
 * Royal Arch Stationery Container:
 * - Preserves tall Rajasthani/Mughal arch silhouette on desktop & responsive arch on mobile
 * - Animated outer gold arch drawing reveal
 * - Interactive metallic light-following border sheen on pointer hover
 * - Corner floral parallax + subtle floating petals + golden completion sweep
 */
export function InvitationFrame({ children }) {
  const cardRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const rawGlareX = useMotionValue(50)
  const rawGlareY = useMotionValue(30)
  const glareX = useSpring(rawGlareX, { stiffness: 120, damping: 24 })
  const glareY = useSpring(rawGlareY, { stiffness: 120, damping: 24 })

  const metallicRim = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(214, 177, 112, 0.34), rgba(152, 113, 59, 0.1) 45%, transparent 72%)`

  const handlePointerMove = useCallback(
    (e) => {
      if (!cardRef.current || e.pointerType === 'touch') return
      const rect = cardRef.current.getBoundingClientRect()
      const nx = (e.clientX - rect.left) / rect.width - 0.5
      const ny = (e.clientY - rect.top) / rect.height - 0.5
      pointerX.set(nx)
      pointerY.set(ny)
      rawGlareX.set(((e.clientX - rect.left) / rect.width) * 100)
      rawGlareY.set(((e.clientY - rect.top) / rect.height) * 100)
    },
    [pointerX, pointerY, rawGlareX, rawGlareY]
  )

  const handlePointerEnter = useCallback((e) => {
    if (e.pointerType !== 'touch') setIsHovered(true)
  }, [])

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false)
    pointerX.set(0)
    pointerY.set(0)
  }, [pointerX, pointerY])

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="inv-card-surface relative mx-auto w-full max-w-2xl overflow-hidden rounded-t-[170px] rounded-b-[28px] border border-[#98713B]/55 px-5 pt-16 pb-12 text-center sm:rounded-t-[235px] sm:rounded-b-[36px] sm:px-14 sm:pt-20 sm:pb-14"
    >
      {/* Cotton paper texture overlay */}
      <div aria-hidden="true" className="inv-paper-grain pointer-events-none absolute inset-0 z-[1]" />

      {/* Cursor-following subtle metallic reflection on outer arch rim */}
      <motion.div
        aria-hidden="true"
        style={{ background: metallicRim, opacity: isHovered ? 1 : 0 }}
        className="pointer-events-none absolute inset-0 z-[2] transition-opacity duration-300"
      />

      {/* Animated SVG Drawing Outer & Inner Gold Arch Border */}
      <svg
        viewBox="0 0 600 840"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id="invArchGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D6B170" />
            <stop offset="50%" stopColor="#98713B" />
            <stop offset="100%" stopColor="#80603C" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 10 812 L 10 260 C 10 92, 140 12, 300 12 C 460 12, 590 92, 590 260 L 590 812 Q 590 828 574 828 L 26 828 Q 10 828 10 812 Z"
          stroke="url(#invArchGoldGrad)"
          strokeWidth="2.2"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M 22 802 L 22 264 C 22 108, 146 26, 300 26 C 454 26, 578 108, 578 264 L 578 802 Q 578 814 566 814 L 34 814 Q 22 814 22 802 Z"
          stroke="#98713B"
          strokeOpacity="0.42"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 0.62, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>

      {/* Top Apex Interactive Gold Diamond Ornament */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: isHovered ? 1.16 : 1 }}
        transition={{ duration: 0.32, delay: 0.12 }}
        className="pointer-events-none absolute left-1/2 top-4 z-[6] flex -translate-x-1/2 items-center gap-2"
      >
        <span className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[#98713B]/70" />
        <span className="h-3 w-3 rotate-45 border border-[#98713B] bg-[#FBF8EF] shadow-[0_0_8px_rgba(152,113,59,0.28)]" />
        <span className="h-[1px] w-6 bg-gradient-to-l from-transparent to-[#98713B]/70" />
      </motion.div>

      {/* Hanging Floral Bell Chandeliers */}
      <HangingOrnament side="left" isHovered={isHovered} />
      <HangingOrnament side="right" isHovered={isHovered} />

      {/* Interactive Corner Florals (Upper-Left + Delayed Lower-Right) */}
      <FloralDecorations pointerX={pointerX} pointerY={pointerY} isHovered={isHovered} />

      {/* Subtle Floating Petals */}
      <FloatingPetals />

      {/* Step 5 Golden Completion Sweep Across Card */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[7] overflow-hidden">
        <div className="inv-light-sweep-run h-full w-1/3 bg-gradient-to-r from-transparent via-[#FFFDF7]/55 to-transparent" />
      </div>

      {/* Invitation Card Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  )
}
