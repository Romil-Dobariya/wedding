import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { ChevronDown, Pause, Play } from 'lucide-react'
import { OpeningSequence } from './components/OpeningSequence'
import { InteractiveControls } from './components/InteractiveControls'
import { TapRippleLayer } from './components/TapHandHint'
import { WeddingCustomizationProvider } from './context/WeddingCustomizationContext'

const loadMainInvitation = () =>
  import('./components/MainInvitationSection').then((m) => ({ default: m.MainInvitationSection }))
const loadScratchHeartDate = () =>
  import('./components/ScratchHeartDate').then((m) => ({ default: m.ScratchHeartDate }))
const loadCelebrationsSection = () =>
  import('./components/CelebrationsSection').then((m) => ({ default: m.CelebrationsSection }))
const loadOurForeverCountdown = () =>
  import('./components/OurForeverCountdown').then((m) => ({ default: m.OurForeverCountdown }))
const loadOurMomentsCarousel = () =>
  import('./components/OurMomentsCarousel').then((m) => ({ default: m.OurMomentsCarousel }))
const loadThankYouButterflyFinale = () =>
  import('./components/ThankYouButterflyFinale').then((m) => ({ default: m.ThankYouButterflyFinale }))

const MainInvitationSection = lazy(loadMainInvitation)
const ScratchHeartDate = lazy(loadScratchHeartDate)
const CelebrationsSection = lazy(loadCelebrationsSection)
const OurForeverCountdown = lazy(loadOurForeverCountdown)
const OurMomentsCarousel = lazy(loadOurMomentsCarousel)
const ThankYouButterflyFinale = lazy(loadThankYouButterflyFinale)

const STORY_CHAPTERS = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'save-the-date', label: 'Save Date' },
  { id: 'celebrations', label: 'Ceremonies' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'moments', label: 'Gallery' },
  { id: 'thank-you', label: 'Blessings' },
]

function SectionLoader() {
  return (
    <div
      role="status"
      aria-label="Loading section"
      className="flex min-h-[280px] items-center justify-center px-4 py-14"
    >
      <div className="flex flex-col items-center gap-3">
        <span className="h-7 w-7 animate-spin rounded-full border-2 border-[#C6A46B]/40 border-t-[#713B48]" />
        <span className="text-[10px] font-semibold tracking-[0.28em] text-[#98713B] uppercase">
          Unveiling&hellip;
        </span>
      </div>
    </div>
  )
}

function CornerLotusOrnament({ className = '' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
      <path d="M0 54 C10 38, 12 22, 0 12" stroke="#FCE7A2" strokeWidth="1.4" />
      <path d="M54 0 C38 10, 22 12, 12 0" stroke="#FCE7A2" strokeWidth="1.4" />
      <path d="M0 44 C14 34, 24 24, 44 0" stroke="#DFB053" strokeWidth="1.2" strokeOpacity="0.85" />
      <circle cx="0" cy="0" r="24" fill="#680B20" stroke="#FCE7A2" strokeWidth="2.2" />
      <circle cx="0" cy="0" r="14" fill="#DFB053" stroke="#490514" strokeWidth="1.2" />
      <circle cx="0" cy="0" r="5" fill="#680B20" stroke="#FCE7A2" strokeWidth="1.2" />
    </svg>
  )
}

function SideBorderRails() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-y-0 inset-x-0 z-[115]">
      {/* Left Crimson-Gold Vertical Rail */}
      <div className="absolute inset-y-0 left-0 w-[6px] border-r border-[#DFB053] bg-gradient-to-b from-[#6A0920] via-[#8E0E2C] to-[#6A0920] sm:w-[8px]" />
      <div className="absolute inset-y-0 left-[9px] w-[1px] bg-[#DFB053]/80 sm:left-[12px]" />

      {/* Right Crimson-Gold Vertical Rail */}
      <div className="absolute inset-y-0 right-0 w-[6px] border-l border-[#DFB053] bg-gradient-to-b from-[#6A0920] via-[#8E0E2C] to-[#6A0920] sm:w-[8px]" />
      <div className="absolute inset-y-0 right-[9px] w-[1px] bg-[#DFB053]/80 sm:right-[12px]" />
    </div>
  )
}

function HorizontalEdgeFrame({ position = 'top' }) {
  const isTop = position === 'top'
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 z-[116] ${isTop ? 'top-0' : 'bottom-0'}`}
    >
      <div
        className={`h-[6px] w-full bg-gradient-to-r from-[#6A0920] via-[#9E1334] to-[#6A0920] sm:h-[8px] ${
          isTop ? 'border-b border-[#DFB053]' : 'border-t border-[#DFB053]'
        }`}
      />
      <div
        className={`absolute inset-x-2 h-[1px] bg-[#DFB053]/85 sm:inset-x-3 ${
          isTop ? 'top-[9px] sm:top-[12px]' : 'bottom-[9px] sm:bottom-[12px]'
        }`}
      />
      <CornerLotusOrnament
        className={`absolute left-0 h-8 w-8 sm:h-11 sm:w-11 ${
          isTop ? 'top-0' : 'bottom-0 -scale-y-100'
        }`}
      />
      <CornerLotusOrnament
        className={`absolute right-0 h-8 w-8 sm:h-11 sm:w-11 ${
          isTop ? 'top-0 -scale-x-100' : 'bottom-0 scale-x-[-1] scale-y-[-1]'
        }`}
      />
    </div>
  )
}

function StickyCardTopFrame({ accent = 'crimson' }) {
  const barGradient =
    accent === 'gold'
      ? 'from-[#7A5218] via-[#B8893A] to-[#7A5218]'
      : accent === 'plum'
        ? 'from-[#4E0D22] via-[#713B48] to-[#4E0D22]'
        : 'from-[#6A0920] via-[#9E1334] to-[#6A0920]'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none sticky top-0 z-40 -mb-5 h-5 w-full sm:-mb-6 sm:h-6"
    >
      <div
        className={`relative h-[7px] w-full border-b border-[#DFB053] bg-gradient-to-r shadow-[0_4px_12px_rgba(73,5,20,0.28)] sm:h-[9px] ${barGradient}`}
      >
        <span className="absolute left-1/2 top-full -mt-1.5 flex h-3 w-3 -translate-x-1/2 rotate-45 items-center justify-center border border-[#FCE7A2] bg-[#6A0920] shadow-xs sm:h-3.5 sm:w-3.5">
          <span className="h-1 w-1 rounded-full bg-[#FCE7A2]" />
        </span>
      </div>
      <div className="absolute inset-x-2 top-[10px] h-[1px] bg-[#DFB053]/85 sm:inset-x-3 sm:top-[13px]" />
      <CornerLotusOrnament className="absolute left-0 top-0 h-8 w-8 sm:h-10 sm:w-10" />
      <CornerLotusOrnament className="absolute right-0 top-0 h-8 w-8 -scale-x-100 sm:h-10 sm:w-10" />
    </div>
  )
}

/**
 * Full-Width Stationery Band with its own Sticky Top Card Frame:
 * As you scroll into the next card, its frame rises and cleanly overlaps the previous card's frame.
 */
function RoyalStationeryCard({
  children,
  chapterId,
  zClass = 'z-20',
  bgClass = 'bg-[#FFFBF2]',
  frameAccent = 'crimson',
  className = '',
  isLast = false,
}) {
  return (
    <div
      data-chapter-anchor={chapterId}
      className={`relative ${zClass} ${bgClass} ${
        isLast ? 'pb-0' : 'pb-6 sm:pb-10'
      } ${className}`}
    >
      <StickyCardTopFrame accent={frameAccent} />
      {children}
      {isLast && <HorizontalEdgeFrame position="bottom" />}
    </div>
  )
}

function InteractiveChapterNavigator({ chapters = STORY_CHAPTERS, activeChapterId, onNavigate }) {
  const activeIdx = Math.max(0, chapters.findIndex((c) => c.id === activeChapterId))
  const activeChapter = chapters[activeIdx] || chapters[0]
  const nextChapter = chapters[(activeIdx + 1) % chapters.length]

  return (
    <>
      <aside
        aria-label="Wedding story chapter progress"
        className="fixed right-5 top-1/2 z-[95] hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {chapters.map((chapter, idx) => {
          const isActive = chapter.id === activeChapterId
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => onNavigate(`#${chapter.id}`)}
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group flex cursor-pointer items-center gap-2 focus:outline-none"
            >
              <span
                className={`rounded-full border border-[#98713B]/45 bg-[#FAF7F0]/95 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.18em] uppercase shadow-xs transition-all duration-200 ${
                  isActive
                    ? 'translate-x-0 text-[#713B48] opacity-100'
                    : 'translate-x-1 text-[#80603C] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                0{idx + 1}. {chapter.label}
              </span>
              <span
                className={`block rotate-45 border transition-all duration-200 ${
                  isActive
                    ? 'h-3 w-3 border-[#713B48] bg-[#713B48] shadow-[0_0_8px_rgba(113,59,72,0.4)]'
                    : 'h-2 w-2 border-[#98713B]/75 bg-[#FAF7F0] group-hover:scale-125 group-hover:border-[#713B48]'
                }`}
              />
            </button>
          )
        })}
      </aside>

      <button
        type="button"
        onClick={() => onNavigate(`#${nextChapter.id}`)}
        aria-label={`Current chapter ${activeChapter.label}. Tap to jump to ${nextChapter.label}`}
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-[95] inline-flex max-w-[46vw] cursor-pointer items-center gap-1 rounded-full border border-[#98713B]/70 bg-[#FAF7F0]/95 px-3 py-2 text-[9px] font-semibold tracking-[0.12em] text-[#59404F] uppercase shadow-md transition active:scale-95 md:hidden"
      >
        <span className="shrink-0 text-[#98713B]">
          0{activeIdx + 1}/0{chapters.length}
        </span>
        <span className="truncate">{activeChapter.label}</span>
        <ChevronDown className="h-3 w-3 shrink-0 text-[#713B48]" />
      </button>
    </>
  )
}

function WeddingAppContent() {
  const [introDone, setIntroDone] = useState(false)
  const [invitationOpened, setInvitationOpened] = useState(false)
  const [autoScroll, setAutoScroll] = useState(false)
  const [activeChapterId, setActiveChapterId] = useState('welcome')

  const progressBarRef = useRef(null)
  const rafRef = useRef(null)

  // Lock page scrolling only while royal maroon doors are closed
  useEffect(() => {
    const lock = !introDone
    document.documentElement.style.overflow = lock ? 'hidden' : ''
    document.body.style.overflow = lock ? 'hidden' : ''
    if (lock) window.scrollTo(0, 0)
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [introDone])

  // Preload all lazy section chunks quietly right after doors open
  useEffect(() => {
    if (!introDone || typeof window === 'undefined') return undefined
    loadMainInvitation()
    const schedule = window.requestIdleCallback || ((cb) => window.setTimeout(cb, 180))
    const cancel = window.cancelIdleCallback || ((id) => window.clearTimeout(id))
    const idleId = schedule(() => {
      loadScratchHeartDate()
      loadCelebrationsSection()
      loadOurForeverCountdown()
      loadOurMomentsCarousel()
      loadThankYouButterflyFinale()
    })
    return () => cancel(idleId)
  }, [introDone])

  // Single lightweight rAF-throttled scroll tracker for top gold progress ribbon + active chapter
  useEffect(() => {
    if (!introDone || typeof window === 'undefined') return undefined

    const visibleChapters = invitationOpened ? STORY_CHAPTERS : STORY_CHAPTERS.slice(0, 2)
    let tick = null

    const updateOnScroll = () => {
      tick = null
      const scrollTop = window.scrollY || 0
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const ratio = Math.max(0, Math.min(1, scrollTop / maxScroll))
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${ratio})`
      }

      const threshold = window.innerHeight * 0.42
      let nextId = 'welcome'
      for (const ch of visibleChapters) {
        if (ch.id === 'welcome') continue
        const anchorEl = document.querySelector(`[data-chapter-anchor="${ch.id}"]`)
        if (anchorEl && anchorEl.getBoundingClientRect().top <= threshold) {
          nextId = ch.id
        }
      }
      setActiveChapterId((prev) => (prev === nextId ? prev : nextId))
    }

    const onScroll = () => {
      if (tick === null) tick = requestAnimationFrame(updateOnScroll)
    }

    updateOnScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (tick !== null) cancelAnimationFrame(tick)
    }
  }, [introDone, invitationOpened])

  const scrollToTarget = useCallback((target) => {
    setAutoScroll(false)
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = prefersReduced ? 'auto' : 'smooth'

    if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior })
      return
    }
    if (typeof target === 'string') {
      if (target === '#welcome') {
        window.scrollTo({ top: 0, behavior })
        return
      }
      const cleanId = target.replace(/^#/, '')
      const anchorEl = document.querySelector(`[data-chapter-anchor="${cleanId}"]`)
      if (anchorEl) {
        const yPos = Math.max(0, anchorEl.getBoundingClientRect().top + window.scrollY - 6)
        window.scrollTo({ top: yPos, behavior })
        return
      }
      document.querySelector(target)?.scrollIntoView({ behavior, block: 'start' })
    }
  }, [])

  useEffect(() => {
    const onDocClick = (e) => {
      const link = e.target.closest?.('a[href^="#"]')
      if (!link) return
      const hash = link.getAttribute('href')
      if (hash && hash.length > 1 && document.querySelector(hash)) {
        e.preventDefault()
        scrollToTarget(hash)
      }
    }
    document.addEventListener('click', onDocClick)
    return () => document.removeEventListener('click', onDocClick)
  }, [scrollToTarget])

  // Time-normalized Auto-Scroll cleanly cancelled by manual interaction
  useEffect(() => {
    if (!autoScroll) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      return undefined
    }
    const stopOnManual = () => setAutoScroll(false)
    const stopOnKey = (e) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' '].includes(e.key)) {
        setAutoScroll(false)
      }
    }
    window.addEventListener('wheel', stopOnManual, { passive: true })
    window.addEventListener('touchstart', stopOnManual, { passive: true })
    window.addEventListener('keydown', stopOnKey)

    let lastTime = performance.now()
    let carryPx = 0
    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now
      carryPx += 155 * dt
      const moveY = Math.trunc(carryPx)
      if (moveY >= 1) {
        carryPx -= moveY
        window.scrollBy(0, moveY)
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        setAutoScroll(false)
        return
      }
      rafRef.current = requestAnimationFrame(step)
    }
    rafRef.current = requestAnimationFrame(step)
    return () => {
      window.removeEventListener('wheel', stopOnManual)
      window.removeEventListener('touchstart', stopOnManual)
      window.removeEventListener('keydown', stopOnKey)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [autoScroll])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FAF7F0] text-[#3B0E18]">
      <SideBorderRails />
      <TapRippleLayer />

      <InteractiveControls
        showNav={introDone}
        showFullNav={invitationOpened}
        onNavigateSection={scrollToTarget}
      />

      {introDone && (
        <InteractiveChapterNavigator
          chapters={invitationOpened ? STORY_CHAPTERS : STORY_CHAPTERS.slice(0, 2)}
          activeChapterId={activeChapterId}
          onNavigate={scrollToTarget}
        />
      )}

      {introDone && (
        <div
          ref={progressBarRef}
          aria-hidden="true"
          style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
          className="fixed inset-x-0 top-0 z-[150] h-1 bg-gradient-to-r from-[#713B48] via-[#98713B] to-[#C6A46B]"
        />
      )}

      <main className="relative">
        <div className="relative z-[5]">
          <StickyCardTopFrame accent="crimson" />
          <OpeningSequence
            isIntroDone={introDone}
            onFinishIntro={() => setIntroDone(true)}
          />
        </div>

        {introDone && (
          <RoyalStationeryCard
            chapterId="invitation"
            zClass="z-10"
            bgClass="bg-[#FAF4E8]"
            frameAccent="gold"
            isLast={!invitationOpened}
          >
            <Suspense fallback={<SectionLoader />}>
              <MainInvitationSection
                onScrollOpenedChange={(opened) => {
                  if (!opened) setAutoScroll(false)
                  setInvitationOpened(opened)
                }}
              />
            </Suspense>
          </RoyalStationeryCard>
        )}

        {introDone && invitationOpened && (
          <>
            <RoyalStationeryCard
              chapterId="save-the-date"
              zClass="z-20"
              bgClass="bg-[#FFFBF2]"
              frameAccent="crimson"
            >
              <Suspense fallback={<SectionLoader />}>
                <ScratchHeartDate />
              </Suspense>
            </RoyalStationeryCard>

            <RoyalStationeryCard
              chapterId="celebrations"
              zClass="z-30"
              bgClass="bg-[#FAF4E8]"
              frameAccent="plum"
            >
              <Suspense fallback={<SectionLoader />}>
                <CelebrationsSection />
              </Suspense>
            </RoyalStationeryCard>

            <RoyalStationeryCard
              chapterId="countdown"
              zClass="z-40"
              bgClass="bg-[#FFFBF2]"
              frameAccent="gold"
            >
              <Suspense fallback={<SectionLoader />}>
                <OurForeverCountdown />
              </Suspense>
            </RoyalStationeryCard>

            <RoyalStationeryCard
              chapterId="moments"
              zClass="z-50"
              bgClass="bg-[#FAF4E8]"
              frameAccent="crimson"
            >
              <Suspense fallback={<SectionLoader />}>
                <OurMomentsCarousel />
              </Suspense>
            </RoyalStationeryCard>

            <RoyalStationeryCard
              chapterId="thank-you"
              zClass="z-[60]"
              bgClass="bg-[#FFFBF2]"
              frameAccent="plum"
              className="overflow-x-clip"
              isLast
            >
              <Suspense fallback={<SectionLoader />}>
                <ThankYouButterflyFinale onScrollTop={() => scrollToTarget(0)} />
              </Suspense>
            </RoyalStationeryCard>
          </>
        )}
      </main>

      {introDone && invitationOpened && (
        <button
          type="button"
          onClick={() => setAutoScroll((v) => !v)}
          aria-pressed={autoScroll}
          className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-[95] inline-flex max-w-[46vw] cursor-pointer items-center gap-1.5 rounded-full border px-3 py-2 text-[9px] font-semibold tracking-[0.14em] uppercase shadow-md transition active:scale-95 sm:bottom-5 sm:left-6 sm:max-w-none sm:gap-2 sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em] ${
            autoScroll
              ? 'border-[#713B48] bg-[#713B48] text-[#FAF7F0]'
              : 'border-[#98713B]/75 bg-[#FAF7F0]/95 text-[#59404F] hover:border-[#713B48] hover:text-[#713B48]'
          }`}
        >
          {autoScroll ? (
            <>
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#D9B9B6]" />
              <Pause className="h-3 w-3 text-[#F2E8D8]" />
              <span>Pause Scroll</span>
            </>
          ) : (
            <>
              <Play className="h-3 w-3 text-[#98713B]" />
              <span>Auto-Scroll</span>
            </>
          )}
        </button>
      )}
    </div>
  )
}

export function App() {
  return (
    <WeddingCustomizationProvider>
      <WeddingAppContent />
    </WeddingCustomizationProvider>
  )
}

export default App
