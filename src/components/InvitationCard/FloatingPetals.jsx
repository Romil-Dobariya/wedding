import { useMemo } from 'react'

const PETAL_SPECS = [
  { id: 'p1', left: '14%', top: '12%', size: 14, color: '#D8B4B0', dur: '13s', delay: '0.4s', driftX: '22px', endX: '-8px', midY: '110px', endY: '230px', rot: '75deg', endRot: '165deg' },
  { id: 'p2', left: '78%', top: '16%', size: 11, color: '#F5EBDD', dur: '15s', delay: '1.8s', driftX: '-18px', endX: '12px', midY: '125px', endY: '245px', rot: '-65deg', endRot: '-150deg' },
  { id: 'p3', left: '26%', top: '28%', size: 10, color: '#E8CBC7', dur: '14s', delay: '3.1s', driftX: '15px', endX: '-14px', midY: '95px', endY: '210px', rot: '50deg', endRot: '130deg' },
  { id: 'p4', left: '84%', top: '44%', size: 13, color: '#D8B4B0', dur: '12.5s', delay: '0.9s', driftX: '-24px', endX: '6px', midY: '115px', endY: '225px', rot: '-85deg', endRot: '-175deg' },
  { id: 'p5', left: '10%', top: '56%', size: 9, color: '#A6A88C', dur: '16s', delay: '2.4s', driftX: '18px', endX: '26px', midY: '90px', endY: '195px', rot: '40deg', endRot: '115deg' },
  { id: 'p6', left: '66%', top: '8%', size: 12, color: '#ECD5D2', dur: '13.8s', delay: '4.2s', driftX: '-14px', endX: '-28px', midY: '130px', endY: '250px', rot: '60deg', endRot: '155deg' },
  { id: 'p7', left: '42%', top: '6%', size: 9, color: '#F5EBDD', dur: '14.5s', delay: '5.1s', driftX: '12px', endX: '-6px', midY: '115px', endY: '235px', rot: '-45deg', endRot: '-120deg' },
  { id: 'p8', left: '88%', top: '68%', size: 11, color: '#E3C3BF', dur: '13.2s', delay: '2.9s', driftX: '-20px', endX: '-4px', midY: '80px', endY: '160px', rot: '70deg', endRot: '145deg' },
]

/**
 * Lightweight natural floating rose/cream petals inside the arched card.
 * Pure CSS GPU transforms with automatic cleanup and reduced-motion support.
 */
export function FloatingPetals({ active = true }) {
  const petals = useMemo(() => PETAL_SPECS, [])

  if (!active) return null

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[4] overflow-hidden rounded-t-[170px] rounded-b-[28px] sm:rounded-t-[220px]">
      {petals.map((petal) => (
        <span
          key={petal.id}
          className="inv-petal-item absolute block"
          style={{
            left: petal.left,
            top: petal.top,
            width: `${petal.size}px`,
            height: `${Math.round(petal.size * 0.72)}px`,
            '--petal-dur': petal.dur,
            '--petal-delay': petal.delay,
            '--petal-drift-x': petal.driftX,
            '--petal-end-x': petal.endX,
            '--petal-mid-y': petal.midY,
            '--petal-end-y': petal.endY,
            '--petal-rot': petal.rot,
            '--petal-end-rot': petal.endRot,
          }}
        >
          <svg viewBox="0 0 24 18" className="h-full w-full drop-shadow-[0_2px_4px_rgba(113,59,72,0.12)]" fill="none">
            <path
              d="M2 10 C6 2, 17 1, 22 7 C19 14, 9 17, 2 10 Z"
              fill={petal.color}
              fillOpacity="0.72"
              stroke="#98713B"
              strokeOpacity="0.22"
              strokeWidth="0.6"
            />
          </svg>
        </span>
      ))}
    </div>
  )
}
