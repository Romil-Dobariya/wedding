import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Heart } from 'lucide-react'
import { useWeddingConfig } from '../context/WeddingCustomizationContext'
import { FloatingButterfly, RoseCrestDivider, ScallopedArchFrame } from './VideoIllustrations'

export function ThankYouButterflyFinale({ onScrollTop }) {
  const { config } = useWeddingConfig()
  const { couple, mainWedding } = config
  const [butterflies, setButterflies] = useState([])
  const timersRef = useRef([])
  const seqRef = useRef(0)

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      timers.length = 0
    }
  }, [])

  const handleSendBlessing = () => {
    seqRef.current += 1
    const id = seqRef.current
    const batch = [
      { id: `${id}-1`, left: '42%', color: '#E8C5C0' },
      { id: `${id}-2`, left: '50%', color: '#F3E1B9' },
      { id: `${id}-3`, left: '58%', color: '#D8A6A1' },
    ]
    setButterflies((prev) => [...prev.slice(-9), ...batch])
    const tid = window.setTimeout(() => {
      setButterflies((prev) => prev.filter((b) => !batch.some((x) => x.id === b.id)))
    }, 4500)
    timersRef.current.push(tid)
  }

  return (
    <footer id="thank-you" className="relative overflow-hidden px-4 pt-14 pb-14 text-center">
      {/* Rising Animated Butterflies when Send A Blessing is clicked */}
      <div className="pointer-events-none absolute inset-x-0 bottom-20 z-30 h-80 overflow-hidden" aria-hidden="true">
        {butterflies.map((b) => (
          <div
            key={b.id}
            className="animate-butterfly-rise absolute bottom-0"
            style={{ left: b.left }}
          >
            <FloatingButterfly color={b.color} className="h-7 w-9" />
          </div>
        ))}
      </div>

      <ScallopedArchFrame showTopFlower={false} className="relative z-10 pt-14 pb-10">
        <p className="text-[10px] font-semibold tracking-[0.34em] text-[#98713B] uppercase">
          With Love &amp; Gratitude
        </p>
        <h2 className="gold-glitter-text mt-1 font-script text-6xl sm:text-7xl">
          Thank You
        </h2>

        <RoseCrestDivider className="my-5" />

        <p className="mx-auto max-w-sm font-serif text-base italic leading-relaxed text-[#80603C]">
          For your love and blessings. Our celebration will not be complete without you.
        </p>

        <p className="mt-5 font-script text-4xl text-[#4E3412]">
          {couple.groomName} <span className="font-serif text-2xl italic text-[#713B48]">&amp;</span>{' '}
          {couple.brideName}
        </p>
        <p className="mt-1 text-xs text-[#80603C]">{couple.familiesLine}</p>
        <p className="mt-1 text-[10px] font-semibold tracking-[0.26em] text-[#98713B] uppercase">
          {mainWedding.dateDisplay}
        </p>

        {/* Send A Blessing Button */}
        <div className="mt-7 flex flex-col items-center">
          <button
            type="button"
            onClick={handleSendBlessing}
            style={{ backgroundColor: 'var(--pill-tint)' }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#98713B] px-7 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#4E3412] uppercase shadow-sm transition hover:scale-105"
          >
            <Heart className="h-3.5 w-3.5 fill-[#713B48] text-[#713B48]" />
            Send A Blessing
          </button>
          <p className="mt-2 font-serif text-xs italic text-[#80603C]">
            A butterfly will carry it up to us
          </p>
        </div>

        {/* Back to Top quick action */}
        <div className="mt-6 flex items-center justify-center">
          <button
            type="button"
            onClick={() => (onScrollTop ? onScrollTop() : window.scrollTo({ top: 0, behavior: 'smooth' }))}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C6A169]/60 bg-[#713B48] px-5 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#FFFDF8] uppercase shadow-xs transition hover:bg-[#59404F]"
          >
            <ArrowUp className="h-3 w-3 text-[#E9C77B]" />
            Top
          </button>
        </div>

        {/* Delicate Floral & Golden Crest Closing Ornament */}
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
            <span className="font-serif text-xs italic tracking-[0.2em] text-[#B69054]">
              {couple.monogram}
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C6A169]" />
          </div>
        </div>
      </ScallopedArchFrame>
    </footer>
  )
}
