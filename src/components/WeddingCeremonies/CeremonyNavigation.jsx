import { motion } from 'framer-motion'
import { Crown, Leaf, Sparkles, Sun } from 'lucide-react'
import { getJourneyTheme } from './weddingCeremoniesData'

const CEREMONY_ICONS = {
  haldi: Sun,
  mehendi: Leaf,
  sangeet: Sparkles,
  wedding: Crown,
}

/**
 * Compact Responsive 4-Ceremony Selector Navigation:
 * Wraps cleanly in centered rows on narrow mobile screens (using short labels)
 * so all 4 ceremonies stay immediately visible with zero cut-off scrolling.
 */
export function CeremonyNavigation({
  ceremonies = [],
  activeIndex = 0,
  onSelectIndex,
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
            className={`relative flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-left transition-colors duration-200 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] sm:gap-2 sm:px-4 sm:py-2 ${
              isActive
                ? 'border-[#713B48] text-[#FAF7F0]'
                : 'border-[#C6A46B]/55 bg-[#FAF7F0]/90 text-[#59404F] hover:border-[#98713B] hover:bg-[#F2E8D8]/90'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="celebrationJourneyNavIndicator"
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 -z-0 rounded-full bg-[#713B48] shadow-[0_6px_16px_rgba(113,59,72,0.26)]"
              />
            )}

            <span
              className={`relative z-10 text-[9px] font-semibold tracking-[0.14em] sm:text-[10px] ${
                isActive ? 'text-[#C6A46B]' : 'text-[#98713B]'
              }`}
            >
              {theme.chapter}
            </span>

            <IconComp
              className={`relative z-10 h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5 ${
                isActive ? 'text-[#FAF7F0]' : 'text-[#80603C]'
              }`}
            />

            <span className="relative z-10 whitespace-nowrap text-[10px] font-semibold tracking-[0.12em] uppercase sm:hidden">
              {theme.shortName}
            </span>
            <span className="relative z-10 hidden whitespace-nowrap text-[11px] font-semibold tracking-[0.16em] uppercase sm:inline">
              {evt.name}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
