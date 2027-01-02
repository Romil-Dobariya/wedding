import { useCallback, useRef, useState } from 'react'
import { FloralDecorations } from './FloralDecorations'
import { FloatingPetals } from './FloatingPetals'

function HangingOrnament({ side = 'left', isHovered }) {
  return (
    <svg
      viewBox="0 0 64 116"
      fill="none"
      aria-hidden="true"
      className={`inv-pendant-sway pointer-events-none absolute top-7 z-[4] h-20 w-10 opacity-85 sm:top-9 sm:h-24 sm:w-12 ${
        side === 'left' ? 'left-6 sm:left-14' : 'right-6 sm:right-14'
      }`}
      style={{ animationDelay: side === 'right' ? '-2.4s' : '0s' }}
    >
      <line x1="32" y1="0" x2="32" y2="34" stroke="#98713B" strokeWidth="1" strokeOpacity="0.65" />
      <polygon
        points="32,30 39,38 32,46 25,38"
        fill={isHovered ? '#E9C77B' : '#F5EBDD'}
        stroke="#98713B"
        strokeWidth="1"
      />
      <path d="M14 66 C18 46, 46 46, 50 66 Z" fill="#D8B4B0" fillOpacity="0.82" stroke="#98713B" strokeWidth="0.9" />
      <circle cx="24" cy="60" r="3.6" fill="#FBF8EF" fillOpacity="0.9" />
      <circle cx="32" cy="57" r="4.2" fill="#F5EBDD" stroke="#98713B" strokeOpacity="0.45" strokeWidth="0.7" />
      <circle cx="40" cy="60" r="3.6" fill="#FBF8EF" fillOpacity="0.9" />
      {[20, 32, 44].map((x, idx) => (
        <g key={x}>
          <line x1={x} y1="66" x2={x} y2={idx === 1 ? 98 : 84} stroke="#98713B" strokeWidth="0.8" strokeOpacity="0.6" />
          <circle cx={x} cy={idx === 1 ? 101 : 87} r={idx === 1 ? 2.6 : 2} fill="#FBF8EF" stroke="#98713B" strokeWidth="0.8" />
        </g>
      ))}
    </svg>
  )
}

export function InvitationFrame({ children }) {
  const cardRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [pointer, setPointer] = useState({ nx: 0, ny: 0, gx: 50, gy: 30 })

  const handlePointerMove = useCallback((e) => {
    if (!cardRef.current || e.pointerType === 'touch') return
    const rect = cardRef.current.getBoundingClientRect()
    const rx = (e.clientX - rect.left) / rect.width
    const ry = (e.clientY - rect.top) / rect.height
    setPointer({ nx: rx - 0.5, ny: ry - 0.5, gx: rx * 100, gy: ry * 100 })
  }, [])

  const handlePointerEnter = useCallback((e) => {
    if (e.pointerType !== 'touch') setIsHovered(true)
  }, [])

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false)
    setPointer({ nx: 0, ny: 0, gx: 50, gy: 30 })
  }, [])

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className="inv-card-surface royal-reveal is-visible relative mx-auto w-full max-w-2xl overflow-hidden rounded-t-[170px] rounded-b-[28px] border border-[#98713B]/55 px-5 pt-16 pb-12 text-center sm:rounded-t-[235px] sm:rounded-b-[36px] sm:px-14 sm:pt-20 sm:pb-14"
    >
      <div aria-hidden="true" className="inv-paper-grain pointer-events-none absolute inset-0 z-[1]" />

      {/* Cursor-following subtle metallic reflection on desktop hover */}
      <div
        aria-hidden="true"
        style={{
          background: `radial-gradient(360px circle at ${pointer.gx}% ${pointer.gy}%, rgba(214, 177, 112, 0.3), rgba(152, 113, 59, 0.08) 45%, transparent 72%)`,
          opacity: isHovered ? 1 : 0,
        }}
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
        <path
          d="M 10 812 L 10 260 C 10 92, 140 12, 300 12 C 460 12, 590 92, 590 260 L 590 812 Q 590 828 574 828 L 26 828 Q 10 828 10 812 Z"
          stroke="url(#invArchGoldGrad)"
          strokeWidth="2.2"
          className="royal-arch-draw"
        />
        <path
          d="M 22 802 L 22 264 C 22 108, 146 26, 300 26 C 454 26, 578 108, 578 264 L 578 802 Q 578 814 566 814 L 34 814 Q 22 814 22 802 Z"
          stroke="#98713B"
          strokeOpacity="0.42"
          strokeWidth="1"
          className="royal-arch-draw"
          style={{ animationDelay: '0.08s' }}
        />
      </svg>

      {/* Top Apex Diamond Ornament */}
      <div
        aria-hidden="true"
        style={{
          transform: `translateX(-50%) scale(${isHovered ? 1.16 : 1})`,
          transition: 'transform 0.3s ease',
        }}
        className="pointer-events-none absolute left-1/2 top-4 z-[6] flex items-center gap-2"
      >
        <span className="h-[1px] w-6 bg-gradient-to-r from-transparent to-[#98713B]/70" />
        <span className="h-3 w-3 rotate-45 border border-[#98713B] bg-[#FBF8EF] shadow-[0_0_8px_rgba(152,113,59,0.28)]" />
        <span className="h-[1px] w-6 bg-gradient-to-l from-transparent to-[#98713B]/70" />
      </div>

      <HangingOrnament side="left" isHovered={isHovered} />
      <HangingOrnament side="right" isHovered={isHovered} />

      <FloralDecorations pointerX={pointer.nx} pointerY={pointer.ny} isHovered={isHovered} />

      <FloatingPetals />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[7] overflow-hidden">
        <div className="inv-light-sweep-run h-full w-1/3 bg-gradient-to-r from-transparent via-[#FFFDF7]/55 to-transparent" />
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  )
}
