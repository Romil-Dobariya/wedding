import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'

export function InteractiveControls({ onReplayOpening, showNav, showFullNav = false, onNavigateSection }) {
  const handleAnchorClick = (e, id) => {
    if (!onNavigateSection) return
    e.preventDefault()
    onNavigateSection(id)
  }

  return (
    <>
      {/* Top-Right Replay Opening Button */}
      <div className="fixed right-[max(0.75rem,env(safe-area-inset-right))] top-[max(0.75rem,env(safe-area-inset-top))] z-[140] flex items-center rounded-full border border-[#98713B]/75 bg-[#FFFDF8]/95 px-3.5 py-2 shadow-sm transition-shadow hover:shadow-md sm:right-5 sm:top-4 sm:py-1.5">
        <motion.button
          type="button"
          onClick={onReplayOpening}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          title="Replay Opening & Card Entrance"
          className="group inline-flex cursor-pointer items-center gap-1.5 text-[9px] font-semibold tracking-[0.18em] text-[#4E3412] uppercase transition hover:text-[#713B48] focus:outline-none"
        >
          <RotateCcw className="h-3 w-3 text-[#98713B] transition-transform duration-500 group-hover:-rotate-90" />
          <span>Replay</span>
        </motion.button>
      </div>

      {/* Bottom-Right Quick Section Pill Navigation — Remaining Sections Only */}
      {showNav && (
        <nav
          aria-label="Section quick links"
          className="fixed bottom-5 right-4 z-40 hidden max-w-[calc(100vw-11rem)] items-center gap-2 overflow-x-auto whitespace-nowrap rounded-full border border-[#98713B]/65 bg-[#FFFDF8]/95 px-4 py-2 text-[9px] font-semibold tracking-[0.16em] text-[#80603C] uppercase shadow-sm md:flex"
        >
          <a href="#welcome" onClick={(e) => handleAnchorClick(e, '#welcome')} className="transition hover:text-[#713B48]">Welcome</a>
          <span className="text-[#C6A169]">•</span>
          <a href="#invitation" onClick={(e) => handleAnchorClick(e, '#invitation')} className="transition hover:text-[#713B48]">Card</a>
          {showFullNav && (
            <>
              <span className="text-[#C6A169]">•</span>
              <a href="#save-the-date" onClick={(e) => handleAnchorClick(e, '#save-the-date')} className="transition hover:text-[#713B48]">Date</a>
              <span className="text-[#C6A169]">•</span>
              <a href="#celebrations" onClick={(e) => handleAnchorClick(e, '#celebrations')} className="transition hover:text-[#713B48]">Events</a>
              <span className="text-[#C6A169]">•</span>
              <a href="#countdown" onClick={(e) => handleAnchorClick(e, '#countdown')} className="transition hover:text-[#713B48]">Countdown</a>
              <span className="text-[#C6A169]">•</span>
              <a href="#moments" onClick={(e) => handleAnchorClick(e, '#moments')} className="transition hover:text-[#713B48]">Gallery</a>
              <span className="text-[#C6A169]">•</span>
              <a href="#thank-you" onClick={(e) => handleAnchorClick(e, '#thank-you')} className="transition hover:text-[#713B48]">Thank You</a>
            </>
          )}
        </nav>
      )}
    </>
  )
}
