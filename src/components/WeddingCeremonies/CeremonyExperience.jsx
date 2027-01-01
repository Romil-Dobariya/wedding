import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Sparkles, X } from 'lucide-react'
import { CeremonyVisual } from './CeremonyVisual'
import { CeremonyDetails } from './CeremonyDetails'
import { CeremonyControls } from './CeremonyControls'
import { getJourneyTheme } from './weddingCeremoniesData'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Interactive Editorial Celebration Layout + Portal-Rendered Journey Overview Modal
 * (Portaled to document.body so parent sticky/transform cards never clip or trap fixed positioning.)
 */
export function CeremonyExperience({
  ceremonies = [],
  activeIndex = 0,
  mainWedding,
  couple,
  getGoogleCalendarUrl,
  overviewOpen = false,
  onOpenOverview,
  onCloseOverview,
  onSelectIndex,
  onPrev,
  onNext,
}) {
  const activeCeremony = ceremonies[activeIndex] || ceremonies[0]

  useEffect(() => {
    if (!overviewOpen) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onCloseOverview?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [overviewOpen, onCloseOverview])

  const modalNode = (
    <AnimatePresence>
      {overviewOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="All wedding celebrations overview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onCloseOverview}
          className="fixed inset-0 z-[220] flex items-center justify-center overflow-y-auto overscroll-contain bg-[#2D1F27]/84 p-3 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.24, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-3xl overflow-hidden rounded-[26px] border-2 border-[#C6A46B] bg-[#FAF7F0] p-4 text-left shadow-[0_30px_70px_rgba(45,31,39,0.35)] sm:rounded-[34px] sm:p-7"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[20px] border border-[#98713B]/35 sm:rounded-[28px]"
            />

            <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[#C6A46B]/45 pb-3.5">
              <div>
                <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.26em] text-[#98713B] uppercase">
                  <Sparkles className="h-3 w-3 text-[#713B48]" />
                  <span>Complete Itinerary</span>
                </p>
                <h3 className="mt-1 font-script text-3xl text-[#59404F] sm:text-5xl">
                  Celebrations of {couple?.groomName} &amp; {couple?.brideName}
                </h3>
              </div>

              <button
                type="button"
                onClick={onCloseOverview}
                aria-label="Close celebrations itinerary"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#98713B]/70 bg-[#F2E8D8] text-[#713B48] transition hover:bg-[#713B48] hover:text-[#FAF7F0] active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative z-10 mt-4 divide-y divide-[#C6A46B]/30">
              {ceremonies.map((evt, idx) => {
                const theme = getJourneyTheme(evt.id, idx)
                const isCurrent = idx === activeIndex
                return (
                  <button
                    key={evt.id}
                    type="button"
                    onClick={() => {
                      onSelectIndex(idx)
                      onCloseOverview?.()
                    }}
                    className={`group flex w-full cursor-pointer flex-col gap-2 rounded-xl px-2.5 py-2.5 text-left transition active:scale-[0.99] sm:flex-row sm:items-center sm:justify-between sm:px-3 sm:py-3 ${
                      isCurrent ? 'bg-[#F2E8D8]/90' : 'hover:bg-[#F2E8D8]/55'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#C6A46B] bg-[#F2E8D8] p-0.5 sm:h-14 sm:w-14">
                        <img
                          src={theme.photo}
                          alt={evt.name}
                          width={56}
                          height={56}
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full rounded-full object-cover ${theme.imageCrop}`}
                        />
                      </div>
                      <div>
                        <span className="text-[9px] font-semibold tracking-[0.2em] text-[#98713B] uppercase">
                          Celebration {theme.chapter} &bull; {evt.day}
                        </span>
                        <h4 className="font-script text-2xl leading-none text-[#59404F] sm:text-3xl">
                          {evt.name}
                        </h4>
                        <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-[#80603C] sm:text-xs">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-[#98713B]" />
                            {evt.date}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3 text-[#98713B]" />
                            {evt.time}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-[#713B48]" />
                            {evt.venue}
                          </span>
                        </p>
                      </div>
                    </div>

                    <span className="self-start rounded-full border border-[#98713B]/65 px-3 py-1 text-[9px] font-semibold tracking-[0.18em] text-[#713B48] uppercase transition group-hover:bg-[#713B48] group-hover:text-[#FAF7F0] sm:self-center">
                      {isCurrent ? 'Viewing' : 'Select'}
                    </span>
                  </button>
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <div className="relative z-10 mx-auto mt-4 max-w-5xl sm:mt-8">
      <div className="grid items-center gap-4 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <CeremonyVisual
            ceremonies={ceremonies}
            activeIndex={activeIndex}
            onPrev={onPrev}
            onNext={onNext}
          />
        </div>

        <div className="lg:col-span-6">
          <CeremonyDetails
            ceremony={activeCeremony}
            index={activeIndex}
            mainWedding={mainWedding}
            getGoogleCalendarUrl={getGoogleCalendarUrl}
          />
        </div>
      </div>

      <CeremonyControls
        ceremonies={ceremonies}
        activeIndex={activeIndex}
        onPrev={onPrev}
        onNext={onNext}
        onOpenOverview={onOpenOverview}
      />

      {typeof document !== 'undefined' ? createPortal(modalNode, document.body) : null}
    </div>
  )
}
