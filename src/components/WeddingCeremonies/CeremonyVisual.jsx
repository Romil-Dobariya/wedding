import { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getJourneyTheme } from './weddingCeremoniesData'

/**
 * Interactive Arched Royal Photograph Frame:
 * Keeps ALL ceremony photographs mounted & pre-decoded inside fixed GPU opacity layers
 * so jumping between ceremonies crossfades instantaneously with zero white flash or image lag.
 */
export function CeremonyVisual({ ceremonies = [], activeIndex = 0, onPrev, onNext }) {
  const touchStartRef = useRef(null)
  const imgRefs = useRef({})

  // Pre-decode all mounted ceremony images once so mobile crossfades never stutter
  useEffect(() => {
    Object.values(imgRefs.current).forEach((imgEl) => {
      if (imgEl && typeof imgEl.decode === 'function') {
        imgEl.decode().catch(() => { /* ignore decode errors on older engines */ })
      }
    })
  }, [ceremonies])

  const activeCeremony = ceremonies[activeIndex] || ceremonies[0]
  if (!activeCeremony) return null
  const activeTheme = getJourneyTheme(activeCeremony.id, activeIndex)

  const handleTouchStart = (e) => {
    const touch = e.touches?.[0]
    if (!touch) return
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (e) => {
    const start = touchStartRef.current
    touchStartRef.current = null
    const touch = e.changedTouches?.[0]
    if (!start || !touch) return
    const deltaX = touch.clientX - start.x
    const deltaY = touch.clientY - start.y
    // Ignore vertical/diagonal scrolling gestures so mobile page scrolling never misfires
    if (Math.abs(deltaX) < 46 || Math.abs(deltaX) < Math.abs(deltaY) * 1.4) return
    if (deltaX < 0) onNext?.()
    else onPrev?.()
  }

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative mx-auto w-full max-w-[300px] sm:max-w-[375px] lg:max-w-[430px]"
    >
      {/* Botanical Flourish */}
      <svg
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="journey-leaf-sway pointer-events-none absolute -left-3 -top-3 z-20 h-14 w-14 opacity-85 sm:-left-6 sm:-top-5 sm:h-22 sm:w-22"
      >
        <path d="M16 96 C24 52, 52 24, 96 14" stroke="#98713B" strokeOpacity="0.65" strokeWidth="1.2" />
        <path d="M28 66 Q44 48 58 56 Q46 70 28 66 Z" fill="#DCE5D7" stroke="#5D7A56" strokeOpacity="0.55" strokeWidth="0.9" />
        <circle cx="48" cy="36" r="11" fill="#D9B9B6" fillOpacity="0.88" stroke="#98713B" strokeWidth="0.9" />
        <circle cx="48" cy="36" r="4" fill="#713B48" />
        <circle cx="74" cy="22" r="5.5" fill="#FAF7F0" stroke="#C6A46B" strokeWidth="0.8" />
      </svg>

      {/* Main Arched Royal Frame */}
      <div
        style={{ borderColor: activeTheme.borderTint }}
        className="relative overflow-hidden rounded-t-[152px] rounded-b-[22px] border-2 bg-[#FAF7F0] p-1.5 shadow-[0_18px_42px_rgba(89,64,79,0.15)] transition-colors duration-300 sm:rounded-t-[188px] sm:rounded-b-[26px] sm:p-2.5 lg:rounded-t-[212px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 z-20 rounded-t-[144px] rounded-b-[16px] border border-[#C6A46B]/65 sm:inset-3.5 sm:rounded-t-[178px] sm:rounded-b-[20px] lg:rounded-t-[200px]"
        />

        {/* Pre-rendered Crossfade Layers — Clean Integer Aspect + Explicit Min-Height Guarantees Visibility */}
        <div className="relative aspect-[10/11] min-h-[300px] w-full overflow-hidden rounded-t-[142px] rounded-b-[16px] bg-[#F2E8D8] sm:min-h-[385px] sm:rounded-t-[176px] lg:aspect-[9/10] lg:min-h-[430px] lg:rounded-t-[198px]">
          {ceremonies.map((evt, idx) => {
            const theme = getJourneyTheme(evt.id, idx)
            const isCurrent = idx === activeIndex
            return (
              <div
                key={evt.id}
                aria-hidden={!isCurrent}
                style={{
                  opacity: isCurrent ? 1 : 0,
                  transform: isCurrent ? 'scale(1)' : 'scale(1.03)',
                  transition: 'opacity 360ms cubic-bezier(0.22, 1, 0.36, 1), transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                  zIndex: isCurrent ? 10 : 1,
                }}
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <img
                  ref={(el) => {
                    if (el) imgRefs.current[evt.id] = el
                  }}
                  src={theme.photo}
                  srcSet={theme.photoSrcSet}
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 375px, 430px"
                  alt={`${evt.name} — ${theme.caption}`}
                  width={1024}
                  height={1024}
                  loading="eager"
                  decoding="async"
                  draggable={false}
                  className={`block h-full w-full select-none object-cover ${theme.imageCrop}`}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#59404F]/20 via-transparent to-[#FAF7F0]/10"
                />
              </div>
            )
          })}

          {/* Interactive Left/Right Step Buttons */}
          {onPrev && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous ceremony"
              className="absolute left-2.5 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C6A46B]/85 bg-[#FAF7F0]/95 text-[#713B48] shadow-md transition hover:scale-105 hover:bg-[#713B48] hover:text-[#FAF7F0] sm:h-9 sm:w-9"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          )}
          {onNext && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next ceremony"
              className="absolute right-2.5 top-1/2 z-30 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C6A46B]/85 bg-[#FAF7F0]/95 text-[#713B48] shadow-md transition hover:scale-105 hover:bg-[#713B48] hover:text-[#FAF7F0] sm:h-9 sm:w-9"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Concise Smooth Caption */}
      <p className="mt-2 min-h-[2.2rem] px-3 text-center font-serif text-xs italic text-[#80603C] transition-opacity duration-300 sm:mt-3 sm:text-sm">
        {activeTheme.caption}
      </p>
    </div>
  )
}
