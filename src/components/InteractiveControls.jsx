export function InteractiveControls({ showNav, showFullNav = false, onNavigateSection }) {
  const handleAnchorClick = (e, id) => {
    if (!onNavigateSection) return
    e.preventDefault()
    onNavigateSection(id)
  }

  return (
    <>
      {/* Bottom-Right Quick Section Pill Navigation — Remaining Sections Only */}
      {showNav && (
        <nav
          aria-label="Section quick links"
          className="fixed bottom-5 right-4 z-40 hidden max-w-[calc(100vw-11rem)] items-center gap-2.5 overflow-x-auto whitespace-nowrap rounded-full border-[1.5px] border-[#6A0920]/75 bg-[#FFFDF8]/96 px-4 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#4A1823] uppercase shadow-sm md:flex"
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
