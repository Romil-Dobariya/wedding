import { ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Clean Prev / Next Ceremony Controls (All button removed per user request).
 */
export function CeremonyControls({
  ceremonies = [],
  activeIndex = 0,
  onPrev,
  onNext,
}) {
  const count = ceremonies.length
  if (!count) return null

  const prevCeremony = ceremonies[(activeIndex - 1 + count) % count]
  const nextCeremony = ceremonies[(activeIndex + 1) % count]

  return (
    <div className="relative z-20 mt-6 flex items-center justify-between gap-3 border-t border-[#C6A46B]/55 pt-4 sm:mt-8 sm:pt-6">
      <button
        type="button"
        onClick={onPrev}
        aria-label={`Previous celebration: ${prevCeremony?.name}`}
        className="group inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#6A0920]/45 bg-[#FAF7F0]/95 px-4 py-2 text-left shadow-xs transition hover:-translate-x-0.5 hover:border-[#6A0920] hover:bg-[#F2E8D8] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB053] sm:px-5 sm:py-2.5"
      >
        <ChevronLeft className="h-4 w-4 text-[#6A0920]" />
        <span>
          <span className="hidden text-[10px] font-semibold tracking-[0.18em] text-[#7A5218] uppercase sm:block">
            Previous
          </span>
          <span className="block font-serif text-sm font-semibold text-[#3B0E18] sm:text-base">
            <span className="sm:hidden">Prev</span>
            <span className="hidden sm:inline">{prevCeremony?.name}</span>
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={onNext}
        aria-label={`Next celebration: ${nextCeremony?.name}`}
        className="group inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[#6A0920]/45 bg-[#FAF7F0]/95 px-4 py-2 text-right shadow-xs transition hover:translate-x-0.5 hover:border-[#6A0920] hover:bg-[#F2E8D8] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB053] sm:px-5 sm:py-2.5"
      >
        <span>
          <span className="hidden text-[10px] font-semibold tracking-[0.18em] text-[#7A5218] uppercase sm:block">
            Next Celebration
          </span>
          <span className="block font-serif text-sm font-semibold text-[#3B0E18] sm:text-base">
            <span className="sm:hidden">Next</span>
            <span className="hidden sm:inline">{nextCeremony?.name}</span>
          </span>
        </span>
        <ChevronRight className="h-4 w-4 text-[#6A0920]" />
      </button>
    </div>
  )
}
