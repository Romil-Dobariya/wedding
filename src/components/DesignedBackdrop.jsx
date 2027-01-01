import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useWeddingConfig } from '../context/WeddingCustomizationContext'

const FLORAL_ACCENTS = {
  rose: { petal: '#DF8B96', inner: '#F8D7DC', leaf: '#6F8F67' },
  marigold: { petal: '#E69F3D', inner: '#FBE09B', leaf: '#6E8F5E' },
  lavender: { petal: '#A88BC7', inner: '#E5D9F5', leaf: '#758E74' },
}

function CornerFloralBouquet({ palette, flowerRotate, className = '' }) {
  return (
    <svg viewBox="0 0 220 220" className={className} fill="none" aria-hidden="true">
      <path d="M12 206 C58 154, 114 96, 188 38" stroke={palette.leaf} strokeWidth="2.1" strokeOpacity="0.7" />
      <path d="M40 176 C94 166, 138 144, 184 108" stroke={palette.leaf} strokeWidth="1.7" strokeOpacity="0.65" />

      {[
        { cx: 56, cy: 152, r: -30, rx: 16, ry: 7 },
        { cx: 96, cy: 112, r: 26, rx: 15, ry: 6.5 },
        { cx: 138, cy: 76, r: -32, rx: 14, ry: 6 },
        { cx: 118, cy: 148, r: 18, rx: 14, ry: 6 },
      ].map((leaf, i) => (
        <ellipse
          key={i}
          cx={leaf.cx}
          cy={leaf.cy}
          rx={leaf.rx}
          ry={leaf.ry}
          transform={`rotate(${leaf.r} ${leaf.cx} ${leaf.cy})`}
          fill={palette.leaf}
          fillOpacity="0.32"
          stroke={palette.leaf}
          strokeOpacity="0.62"
          strokeWidth="1"
        />
      ))}

      {[
        { cx: 48, cy: 164, scale: 1 },
        { cx: 92, cy: 120, scale: 1.15 },
        { cx: 148, cy: 66, scale: 0.9 },
      ].map((fl, idx) => (
        <g key={idx} transform={`translate(${fl.cx} ${fl.cy}) scale(${fl.scale})`}>
          <motion.g style={{ rotate: flowerRotate, transformOrigin: '0px 0px' }}>
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-10"
                rx="6"
                ry="9.5"
                transform={`rotate(${deg})`}
                fill={palette.inner}
                fillOpacity="0.88"
                stroke={palette.petal}
                strokeWidth="1"
              />
            ))}
            <circle cx="0" cy="0" r="4.5" fill={palette.petal} />
            <circle cx="0" cy="0" r="2" fill="#FFFDF8" />
          </motion.g>
        </g>
      ))}
    </svg>
  )
}

/* Live Scroll-Animated Botanical Pillar & Blooming Flowers */
function SideBotanicalFrame({ palette, flip = false, scrollProgress, flowerRotate, flowerScale }) {
  return (
    <svg
      viewBox="0 0 140 520"
      className={`h-full w-full ${flip ? '-scale-x-100' : ''}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Delicate Mughal side arch line */}
      <path
        d="M28 24 C28 140, 28 380, 28 496"
        stroke="#C6A169"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeDasharray="4 6"
      />
      {/* Base faint vine guide */}
      <path
        d="M64 490 C42 400, 92 310, 56 220 C34 150, 78 86, 52 24"
        stroke={palette.leaf}
        strokeOpacity="0.22"
        strokeWidth="1.4"
      />
      {/* Live scroll-drawn botanical vine */}
      <motion.path
        d="M64 490 C42 400, 92 310, 56 220 C34 150, 78 86, 52 24"
        stroke={palette.leaf}
        strokeOpacity="0.72"
        strokeWidth="1.9"
        style={{ pathLength: scrollProgress }}
      />
      {[420, 340, 260, 180, 100].map((y, idx) => (
        <g key={y} transform={`translate(${idx % 2 === 0 ? 64 : 52} ${y})`}>
          <ellipse
            cx={idx % 2 === 0 ? -14 : 14}
            cy="0"
            rx="12"
            ry="5"
            transform={`rotate(${idx % 2 === 0 ? -28 : 28})`}
            fill={palette.leaf}
            fillOpacity="0.3"
            stroke={palette.leaf}
            strokeOpacity="0.58"
            strokeWidth="0.9"
          />
          <motion.g style={{ rotate: flowerRotate, scale: flowerScale, transformOrigin: '0px 0px' }}>
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <ellipse
                key={deg}
                cx="0"
                cy="-7"
                rx="4.2"
                ry="6.8"
                transform={`rotate(${deg})`}
                fill={palette.inner}
                fillOpacity="0.88"
                stroke={palette.petal}
                strokeOpacity="0.68"
                strokeWidth="0.85"
              />
            ))}
            <circle cx="0" cy="0" r="3.2" fill={palette.petal} />
          </motion.g>
        </g>
      ))}
    </svg>
  )
}

export function DesignedBackdrop() {
  const { options } = useWeddingConfig()
  const bgStyle = options.bgStyle || 'rose'
  const palette = FLORAL_ACCENTS[bgStyle] || FLORAL_ACCENTS.rose

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 20, restDelta: 0.001 })

  // Live scroll-driven transforms
  const vineDraw = useTransform(smoothProgress, [0, 0.85], [0.25, 1])
  const sideY = useTransform(smoothProgress, [0, 1], [45, -75])
  const flowerRotate = useTransform(smoothProgress, [0, 1], [0, 220])
  const flowerScale = useTransform(smoothProgress, [0, 0.5, 1], [0.85, 1.22, 0.96])
  const cornerBottomY = useTransform(smoothProgress, [0, 1], [0, -45])
  const cornerTopY = useTransform(smoothProgress, [0, 1], [0, 45])
  const cornerSway = useTransform(smoothProgress, [0, 1], [-6, 10])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Soft Glowing Pastel Halos */}
      <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-radial from-[#FFF8E8]/60 via-[#F2D9DC]/25 to-transparent blur-3xl" />
      <div className="absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-radial from-[#F7E6CE]/60 via-[#D8B878]/20 to-transparent blur-3xl" />

      {/* Live Scroll-Animated Left & Right Side Floral Vines */}
      <motion.div
        style={{ y: sideY }}
        className="absolute left-2 top-1/2 hidden h-[76vh] w-28 -translate-y-1/2 opacity-90 md:block lg:left-8 lg:w-36"
      >
        <SideBotanicalFrame
          palette={palette}
          scrollProgress={vineDraw}
          flowerRotate={flowerRotate}
          flowerScale={flowerScale}
        />
      </motion.div>
      <motion.div
        style={{ y: sideY }}
        className="absolute right-2 top-1/2 hidden h-[76vh] w-28 -translate-y-1/2 opacity-90 md:block lg:right-8 lg:w-36"
      >
        <SideBotanicalFrame
          palette={palette}
          flip
          scrollProgress={vineDraw}
          flowerRotate={flowerRotate}
          flowerScale={flowerScale}
        />
      </motion.div>

      {/* Live Scroll-Animated Corner Floral Bouquets */}
      <motion.div
        style={{ y: cornerBottomY, rotate: cornerSway }}
        className="absolute bottom-0 left-0 h-44 w-44 opacity-90 sm:h-56 sm:w-56"
      >
        <CornerFloralBouquet palette={palette} flowerRotate={flowerRotate} className="h-full w-full" />
      </motion.div>

      <motion.div
        style={{ y: cornerTopY, rotate: cornerSway }}
        className="absolute right-0 top-0 h-44 w-44 rotate-180 opacity-90 sm:h-56 sm:w-56"
      >
        <CornerFloralBouquet palette={palette} flowerRotate={flowerRotate} className="h-full w-full" />
      </motion.div>
    </div>
  )
}
