import { useCallback, useEffect, useRef, useState } from 'react'
import { Sparkles } from 'lucide-react'
import { useWeddingConfig } from '../../context/WeddingCustomizationContext'
import { CeremonyBackground } from './CeremonyBackground'
import { CeremonyNavigation } from './CeremonyNavigation'
import { CeremonyExperience } from './CeremonyExperience'
import { CEREMONY_JOURNEY_THEMES } from './weddingCeremoniesData'
import './weddingCeremonies.css'

/**
 * THE CELEBRATION JOURNEY (#celebrations):
 * Switches cleanly in-place with pre-mounted crossfade layers (zero reload/decode/jump).
 */
export function WeddingCeremonies() {
  const { config } = useWeddingConfig()
  const { celebrations, mainWedding, couple } = config

  const [activeIndex, setActiveIndex] = useState(0)
  const [overviewOpen, setOverviewOpen] = useState(false)
  const sectionRootRef = useRef(null)

  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    const imgs = Object.values(CEREMONY_JOURNEY_THEMES).map((item) => {
      const img = new Image()
      img.src = item.photo
      return img
    })
    return () => {
      imgs.length = 0
    }
  }, [])

  const activeCeremony = celebrations[activeIndex] || celebrations[0]
  const count = celebrations.length

  const ensureTopVisibleOnlyIfScrolledPast = useCallback(() => {
    const el = sectionRootRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    // Only bring start of section gently into view if user scrolled well past the header on mobile
    if (rect.top < -24) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  const handleSelectIndex = useCallback(
    (idx, shouldCheckScroll = false) => {
      if (!count) return
      setActiveIndex(((idx % count) + count) % count)
      if (shouldCheckScroll) {
        ensureTopVisibleOnlyIfScrolledPast()
      }
    },
    [count, ensureTopVisibleOnlyIfScrolledPast]
  )

  const handlePrev = useCallback(() => {
    handleSelectIndex(activeIndex - 1, true)
  }, [activeIndex, handleSelectIndex])

  const handleNext = useCallback(() => {
    handleSelectIndex(activeIndex + 1, true)
  }, [activeIndex, handleSelectIndex])

  const handleKeyDown = useCallback(
    (e) => {
      if (overviewOpen) return
      if (e.key === 'ArrowLeft') handlePrev()
      if (e.key === 'ArrowRight') handleNext()
    },
    [overviewOpen, handlePrev, handleNext]
  )

  return (
    <div
      ref={sectionRootRef}
      onKeyDown={handleKeyDown}
      className="journey-section relative mx-auto max-w-6xl scroll-mt-4 overflow-hidden rounded-[28px] border-2 border-[#C6A46B]/75 px-3.5 py-7 text-center shadow-[0_24px_60px_rgba(89,64,79,0.12)] sm:rounded-[42px] sm:px-10 sm:py-14"
    >
      {/* Lightweight CSS Atmosphere Backdrop */}
      <CeremonyBackground ceremonyId={activeCeremony?.id} index={activeIndex} />

      {/* Subtle Inner Gold Border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 z-[1] rounded-[22px] border border-[#98713B]/40 sm:inset-4 sm:rounded-[34px]"
      />

      {/* Compact Section Header */}
      <div className="relative z-10 mx-auto max-w-2xl">
        <p className="inline-flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.3em] text-[#713B48] uppercase sm:text-[11px]">
          <Sparkles className="h-3 w-3 text-[#98713B]" />
          <span>Second Page Invitation</span>
        </p>

        <h2 className="mt-1 font-script text-4xl leading-none text-[#59404F] sm:mt-1.5 sm:text-6xl">
          Wedding Ceremonies
        </h2>

        <p className="mx-auto mt-1.5 max-w-lg font-serif text-xs italic leading-snug text-[#80603C] sm:mt-2.5 sm:text-base sm:leading-relaxed">
          &ldquo;Every celebration tells a story. Join us as we begin our journey of love and togetherness.&rdquo;
        </p>

        <div
          aria-hidden="true"
          className="mx-auto my-2.5 flex max-w-[200px] items-center justify-center gap-2.5 sm:my-4 sm:max-w-xs"
        >
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#98713B]/65" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#98713B] bg-[#F2E8D8] sm:h-2 sm:w-2" />
          <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#98713B]/65" />
        </div>
      </div>

      {/* Wrapped 5-Ceremony Pill Selector */}
      <CeremonyNavigation
        ceremonies={celebrations}
        activeIndex={activeIndex}
        onSelectIndex={(idx) => handleSelectIndex(idx, false)}
      />

      {/* Interactive Celebration Stage */}
      <CeremonyExperience
        ceremonies={celebrations}
        activeIndex={activeIndex}
        mainWedding={mainWedding}
        couple={couple}
        getGoogleCalendarUrl={
          config.getGoogleCalendarUrl
            ? (params) => config.getGoogleCalendarUrl(params)
            : undefined
        }
        overviewOpen={overviewOpen}
        onOpenOverview={() => setOverviewOpen(true)}
        onCloseOverview={() => setOverviewOpen(false)}
        onSelectIndex={(idx) => handleSelectIndex(idx, false)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  )
}
