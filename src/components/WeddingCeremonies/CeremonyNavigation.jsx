import { Crown, Leaf, Sparkles, Sun } from 'lucide-react'
import { TapHandHint } from '../TapHandHint'
import { getJourneyTheme } from './weddingCeremoniesData'

const CEREMONY_ICONS = {
  haldi: Sun,
  mehendi: Leaf,
  sangeet: Sparkles,
  wedding: Crown,
}

export function CeremonyNavigation({
  ceremonies = [],
  activeIndex = 0,
  onSelectIndex,
  showTapHint = false,
}) {
  return (
    <nav
      aria-label="The Celebration Journey ceremonies"
      className="relative z-20 mx-auto mt-3.5 flex w-full max-w-4xl flex-wrap items-center justify-center gap-1.5 sm:mt-5 sm:gap-2.5"
    >
      {ceremonies.map((evt, idx) => {
        const isActive = idx === activeIndex
        const IconComp = CEREMONY_ICONS[evt.id] || Sparkles
        const theme = getJourneyTheme(evt.id, idx)

        return (
          <button
            key={evt.id}
            type="button"
            onClick={() => onSelectIndex(idx)}
            aria-current={isActive ? 'step' : undefined}
            className={`relative flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-left transition-all duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] sm:gap-2 sm:px-4 sm:py-2 ${
              isActive
                ? 'border-[#713B48] bg-[#713B48] text-[#FAF7F0] shadow-[0_6px_16px_rgba(113,59,72,0.26)]'
                : 'border-[#C6A46B]/55 bg-[#FAF7F0]/90 text-[#59404F] hover:border-[#98713B] hover:bg-[#F2E8D8]/90'
            }`}
          >
            <IconComp
              className={`relative z-10 h-4 w-4 shrink-0 ${
                isActive ? 'text-[#FCE7A2]' : 'text-[#6A0920]'
              }`}
            />

            <span className="relative z-10 whitespace-nowrap text-xs font-semibold tracking-[0.1em] uppercase sm:hidden">
              {theme.shortName}
            </span>
            <span className="relative z-10 hidden whitespace-nowrap text-xs font-semibold tracking-[0.14em] uppercase sm:inline">
              {evt.name}
            </span>

            {/* Show gentle tapping hand on 2nd tab until user switches once */}
            {showTapHint && idx === 1 && (
              <TapHandHint compact className="absolute -bottom-5 left-1/2 z-30 -translate-x-1/2" />
            )}
          </button>
        )
      })}
    </nav>
  )
}
