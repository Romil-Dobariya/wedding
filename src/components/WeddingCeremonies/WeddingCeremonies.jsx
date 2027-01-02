import { useCallback, useRef, useState } from 'react'
import { useWeddingConfig } from '../../context/WeddingCustomizationContext'
import { useReveal } from '../../hooks/useReveal'
import { GoldenBellButton, InteractiveFlowerButton } from '../InteractiveRoyalAccents'
import { CeremonyBackground } from './CeremonyBackground'
import { CeremonyNavigation } from './CeremonyNavigation'
import { CeremonyExperience } from './CeremonyExperience'
import './weddingCeremonies.css'

export function WeddingCeremonies() {
  const { config } = useWeddingConfig()
  const { celebrations, mainWedding, couple } = config

  const [activeIndex, setActiveIndex] = useState(0)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [overviewOpen, setOverviewOpen] = useState(false)
  const sectionRootRef = useRef(null)
  const [revealRef, isVisible] = useReveal({ threshold: 0.08 })

  const activeCeremony = celebrations[activeIndex] || celebrations[0]
  const count = celebrations.length

  const handleSelectIndex = useCallback(
    (idx) => {
      if (!count) return
      setHasInteracted(true)
      setActiveIndex(((idx % count) + count) % count)
    },
    [count]
  )

  const handlePrev = useCallback(() => {
    setHasInteracted(true)
    setActiveIndex((prev) => (count ? (prev - 1 + count) % count : 0))
  }, [count])

  const handleNext = useCallback(() => {
    setHasInteracted(true)
    setActiveIndex((prev) => (count ? (prev + 1) % count : 0))
  }, [count])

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
      ref={(el) => {
        sectionRootRef.current = el
        revealRef.current = el
      }}
      onKeyDown={handleKeyDown}
      className={`journey-section royal-reveal relative mx-auto max-w-6xl scroll-mt-4 overflow-hidden rounded-[28px] border-2 border-[#C6A46B]/75 px-3.5 py-7 text-center shadow-[0_24px_60px_rgba(89,64,79,0.12)] sm:rounded-[42px] sm:px-10 sm:py-14 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <CeremonyBackground ceremonyId={activeCeremony?.id} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2 z-[1] rounded-[22px] border border-[#98713B]/40 sm:inset-4 sm:rounded-[34px]"
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="mb-1.5 flex items-center justify-center gap-4">
          <GoldenBellButton />
          <h2 className="font-script text-5xl leading-none text-[#4A1823] sm:text-6xl">
            Wedding Ceremonies
          </h2>
          <InteractiveFlowerButton color="#F3C969" />
        </div>

        <p className="mx-auto mt-2 max-w-xl font-serif text-base italic leading-relaxed text-[#6E4B1A] sm:mt-3 sm:text-xl">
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

      <CeremonyNavigation
        ceremonies={celebrations}
        activeIndex={activeIndex}
        onSelectIndex={handleSelectIndex}
        showTapHint={!hasInteracted}
      />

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
        onSelectIndex={handleSelectIndex}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  )
}
