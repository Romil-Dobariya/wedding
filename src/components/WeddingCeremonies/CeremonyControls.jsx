import { ChevronLeft, ChevronRight, Compass } from 'lucide-react'

/**
 * Compact 1-Row Ceremony Controls:
 * Standard semantic buttons so switching ceremonies stays 100% smooth in place
 * without URL hash resets or sudden whole-page reloads/scroll hijacks.
 */
export function CeremonyControls({
  ceremonies = [],
  activeIndex = 0,
  onPrev,
  onNext,
  onOpenOverview,
}) {
  const count = ceremonies.length
  if (!count) return null

  const prevCeremony = ceremonies[(activeIndex - 1 + count) % count]
  const nextCeremony = ceremonies[(activeIndex + 1) % count]

  return (
    <div className="relative z-20 mt-5 flex items-center justify-between gap-2 border-t border-[#C6A46B]/45 pt-4 sm:mt-8 sm:gap-3 sm:pt-6">
      <button
        type="button"
        onClick={onPrev}
        aria-label={`Previous celebration: ${prevCeremony?.name}`}
        className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#98713B]/65 bg-[#FAF7F0]/90 px-3 py-1.5 text-left transition duration-200 hover:-translate-x-0.5 hover:border-[#713B48] hover:bg-[#F2E8D8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] sm:gap-2 sm:px-4 sm:py-2"
      >
        <ChevronLeft className="h-4 w-4 text-[#713B48]" />
        <span>
          <span className="hidden text-[8px] font-semibold tracking-[0.2em] text-[#98713B] uppercase sm:block">
            Previous
          </span>
          <span className="block font-serif text-xs font-semibold text-[#59404F] sm:text-sm">
            <span className="sm:hidden">Prev</span>
            <span className="hidden sm:inline">{prevCeremony?.name}</span>
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={onOpenOverview}
        className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#98713B]/70 bg-[#F2E8D8]/85 px-3.5 py-2 text-[9px] font-semibold tracking-[0.16em] text-[#713B48] uppercase shadow-xs transition hover:scale-[1.02] hover:border-[#713B48] hover:bg-[#713B48] hover:text-[#FAF7F0] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[10px] sm:tracking-[0.2em]"
      >
        <Compass className="h-3.5 w-3.5" />
        <span className="sm:hidden">All ({count})</span>
        <span className="hidden sm:inline">Explore All Celebrations</span>
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label={`Next celebration: ${nextCeremony?.name}`}
        className="group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#98713B]/65 bg-[#FAF7F0]/90 px-3 py-1.5 text-right transition duration-200 hover:translate-x-0.5 hover:border-[#713B48] hover:bg-[#F2E8D8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] sm:gap-2 sm:px-4 sm:py-2"
      >
        <span>
          <span className="hidden text-[8px] font-semibold tracking-[0.2em] text-[#98713B] uppercase sm:block">
            Next Celebration
          </span>
          <span className="block font-serif text-xs font-semibold text-[#59404F] sm:text-sm">
            <span className="sm:hidden">Next</span>
            <span className="hidden sm:inline">{nextCeremony?.name}</span>
          </span>
        </span>
        <ChevronRight className="h-4 w-4 text-[#713B48]" />
      </button>
    </div>
  )
}
