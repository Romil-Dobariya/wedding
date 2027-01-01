import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { motion, MotionConfig, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, Pause, Play } from 'lucide-react'
import { OpeningSequence } from './components/OpeningSequence'
import { InteractiveControls } from './components/InteractiveControls'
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

function SectionLoader() {
  return (
    <div
      role="status"
      aria-label="Loading section"
      className="flex min-h-[320px] items-center justify-center px-4 py-16"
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

const STORY_CHAPTERS = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'invitation', label: 'Invitation' },
  { id: 'save-the-date', label: 'Save Date' },
  { id: 'celebrations', label: 'Ceremonies' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'moments', label: 'Gallery' },
  { id: 'thank-you', label: 'Blessings' },
]

function WebsiteViewportFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-2 z-[120] rounded-[22px] border border-[#98713B]/45 sm:inset-3 sm:rounded-[28px]"
    >
      <div className="absolute inset-1.5 rounded-[16px] border border-[#C6A46B]/40 sm:rounded-[22px]" />
    </div>
  )
}

function HeroScrollSection({ children, active = true }) {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 560], [0, -24])

  return (
    <div
      className={`relative z-0 ${active ? 'sticky top-0' : ''}`}
      style={active ? { position: 'sticky', top: 0 } : undefined}
    >
      <motion.div
        style={active ? { y } : undefined}
        className="relative"
      >
        {children}
      </motion.div>
    </div>
  )
}

/**
 * One-by-One Sticky Stacked Page Overlap:
 * Each wedding page stays visible while scrolling to its bottom, then pins cleanly
 * in the stacked stationery deck so the next page physically slides up over it one by one.
 */
function InteractiveSlideOverlap({
  children,
  chapterId,
  stackIndex = 1,
  zClass = 'z-20',
  overlapClass = '-mt-8 sm:-mt-12',
  bgClass = 'bg-[#FFFBF2]',
  className = '',
  isLast = false,
}) {
  const anchorRef = useRef(null)
  const cardRef = useRef(null)
  const [stickyTop, setStickyTop] = useState(0)

  const { scrollYProgress } = useScroll({
    target: anchorRef,
    offset: ['start end', 'start 22%'],
  })

  // Compositor-only GPU translateY glide without heavy full-card scale re-rasterization
  const slideY = useTransform(scrollYProgress, [0, 1], [28, 0])

  useEffect(() => {
    if (isLast || typeof window === 'undefined') return undefined

    let lastViewportWidth = window.innerWidth
    let lastCardHeight = 0

    const updateStickyTop = (force = false) => {
      const cardEl = cardRef.current
      if (!cardEl) return
      const vw = window.innerWidth
      const vh = window.innerHeight || 800
      const ch = cardEl.offsetHeight || 600
      // Skip mobile URL-bar show/hide height jitter unless width or card height actually changed
      if (!force && vw === lastViewportWidth && Math.abs(ch - lastCardHeight) < 8) return
      lastViewportWidth = vw
      lastCardHeight = ch
      const deckStep = Math.min(stackIndex * 8, 36)
      // If card fits viewport, leave crisp top lip peeking; if taller, scroll full card then stick at bottom
      const nextTop = Math.round(Math.min(deckStep, vh - ch - 12))
      setStickyTop((prev) => (prev === nextTop ? prev : nextTop))
    }

    updateStickyTop(true)

    let ro
    if (typeof ResizeObserver !== 'undefined' && cardRef.current) {
      ro = new ResizeObserver(() => updateStickyTop(false))
      ro.observe(cardRef.current)
    }
    const onResize = () => updateStickyTop(false)
    const onOrientationChange = () => window.setTimeout(() => updateStickyTop(true), 120)
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('orientationchange', onOrientationChange, { passive: true })

    return () => {
      ro?.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('orientationchange', onOrientationChange)
    }
  }, [isLast, stackIndex])

  return (
    <>
      {/* Non-sticky flow anchor so chapter navigation & scroll progress track the true start of each card */}
      <div
        ref={anchorRef}
        data-chapter-anchor={chapterId}
        aria-hidden="true"
        className={`pointer-events-none h-px w-full ${overlapClass}`}
      />

      <div
        ref={cardRef}
        style={isLast ? undefined : { position: 'sticky', top: `${stickyTop}px` }}
        className={`relative ${zClass}`}
      >
        <motion.div
          style={{ y: slideY }}
          className={`relative rounded-t-[36px] border-t-2 border-[#98713B]/80 pt-4 shadow-[0_-8px_22px_rgba(62,32,44,0.1)] sm:rounded-t-[52px] sm:pt-6 ${isLast ? 'pb-[calc(4.5rem+env(safe-area-inset-bottom))] sm:pb-12' : 'pb-16 sm:pb-20'
            } ${bgClass} ${className}`}
        >
          {/* Gleaming Top Edge Golden Hairline + Centered Diamond Crest */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-1.5 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#E9C77B] to-transparent opacity-85"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 left-1/2 z-20 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border border-[#8E6526] bg-[#F9E3A6] shadow-xs"
          />

          {children}
        </motion.div>
      </div>
    </>
  )
}

/**
 * Interactive Vertical Chapter Rail (xl+) & Mobile Chapter Indicator Pill:
 * Uses IntersectionObserver cleanly without scroll event lag or blocking content.
 */
function InteractiveChapterNavigator({ chapters = STORY_CHAPTERS, activeChapterId, onNavigate }) {
  const activeIdx = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeChapterId)
  )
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
                className={`rounded-full border border-[#98713B]/45 bg-[#FAF7F0]/95 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.18em] uppercase shadow-xs transition-all duration-200 ${isActive
                  ? 'translate-x-0 text-[#713B48] opacity-100'
                  : 'translate-x-1 text-[#80603C] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
              >
                0{idx + 1}. {chapter.label}
              </span>
              <span
                className={`block rotate-45 border transition-all duration-200 ${isActive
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
  const [replayKey, setReplayKey] = useState(0)
  const [autoScroll, setAutoScroll] = useState(false)
  const [activeChapterId, setActiveChapterId] = useState('welcome')

  const rafRef = useRef(null)
  const { scrollYProgress } = useScroll()

  // Lock page scrolling completely on both <html> and <body> while the royal maroon doors are closed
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

  // Preload all section chunks silently during idle time right after doors open
  // so opening the scroll and scrolling to Ceremonies / Album is instant with zero flashes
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

  // Track topmost visible chapter accurately across sticky stacked cards
  useEffect(() => {
    if (!introDone || typeof window === 'undefined') return undefined

    const visibleChapters = invitationOpened ? STORY_CHAPTERS : STORY_CHAPTERS.slice(0, 2)
    let tick = null

    const updateActiveChapter = () => {
      tick = null
      const threshold = window.innerHeight * 0.42
      let nextId = 'welcome'
      for (const ch of visibleChapters) {
        if (ch.id === 'welcome') continue
        const anchorEl = document.querySelector(`[data-chapter-anchor="${ch.id}"]`)
        if (anchorEl && anchorEl.getBoundingClientRect().top <= threshold) {
          nextId = ch.id
        }
      }
      setActiveChapterId(nextId)
    }

    const onScroll = () => {
      if (tick === null) {
        tick = requestAnimationFrame(updateActiveChapter)
      }
    }

    updateActiveChapter()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (tick !== null) cancelAnimationFrame(tick)
    }
  }, [introDone, invitationOpened])

  // Natural smooth browser scrolling targeting non-sticky flow anchors so jumping up/down always lands accurately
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
      const el = document.querySelector(target)
      el?.scrollIntoView({ behavior, block: 'start' })
    }
  }, [])

  // Intercept any in-page #anchor links cleanly using native smooth scrolling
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

  const handleReplayOpening = useCallback(() => {
    setAutoScroll(false)
    setIntroDone(false)
    setInvitationOpened(false)
    setReplayKey((k) => k + 1)
    setActiveChapterId('welcome')
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  // Time-normalized Auto-Scroll (~155px/s with sub-pixel carry) cleanly cancelled by manual interaction
  useEffect(() => {
    if (!autoScroll) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      return undefined
    }
    const stopOnManualScroll = () => setAutoScroll(false)
    const stopOnScrollKey = (e) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' '].includes(e.key)) {
        setAutoScroll(false)
      }
    }
    window.addEventListener('wheel', stopOnManualScroll, { passive: true })
    window.addEventListener('touchstart', stopOnManualScroll, { passive: true })
    window.addEventListener('keydown', stopOnScrollKey)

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
      window.removeEventListener('wheel', stopOnManualScroll)
      window.removeEventListener('touchstart', stopOnManualScroll)
      window.removeEventListener('keydown', stopOnScrollKey)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [autoScroll])

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#FAF7F0] text-[#59404F]">
      <WebsiteViewportFrame />

      <InteractiveControls
        onReplayOpening={handleReplayOpening}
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

      {/* Top Golden Scroll-Progress Ribbon */}
      {introDone && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX: scrollYProgress, transformOrigin: 'left center' }}
          className="fixed inset-x-0 top-0 z-[150] h-1 bg-gradient-to-r from-[#713B48] via-[#98713B] to-[#C6A46B]"
        />
      )}

      <main className="relative">
        <HeroScrollSection active={introDone}>
          <OpeningSequence
            key={replayKey}
            isIntroDone={introDone}
            onFinishIntro={() => setIntroDone(true)}
          />
        </HeroScrollSection>

        {introDone && (
          <InteractiveSlideOverlap
            chapterId="invitation"
            stackIndex={1}
            zClass="z-10"
            overlapClass="-mt-8 sm:-mt-12"
            bgClass="bg-[#FFFBF2]"
            isLast={!invitationOpened}
          >
            <Suspense fallback={<SectionLoader />}>
              <MainInvitationSection
                replayKey={replayKey}
                onScrollOpenedChange={(opened) => {
                  if (!opened) setAutoScroll(false)
                  setInvitationOpened(opened)
                }}
              />
            </Suspense>
          </InteractiveSlideOverlap>
        )}

        {introDone && invitationOpened && (
          <>
            <InteractiveSlideOverlap
              chapterId="save-the-date"
              stackIndex={2}
              zClass="z-20"
              overlapClass="-mt-8 sm:-mt-12"
              bgClass="bg-[#F7ECDA]"
            >
              <Suspense fallback={<SectionLoader />}>
                <ScratchHeartDate />
              </Suspense>
            </InteractiveSlideOverlap>

            <InteractiveSlideOverlap
              chapterId="celebrations"
              stackIndex={3}
              zClass="z-30"
              overlapClass="-mt-8 sm:-mt-12"
              bgClass="bg-[#FFFBF2]"
            >
              <Suspense fallback={<SectionLoader />}>
                <CelebrationsSection />
              </Suspense>
            </InteractiveSlideOverlap>

            <InteractiveSlideOverlap
              chapterId="countdown"
              stackIndex={4}
              zClass="z-40"
              overlapClass="-mt-8 sm:-mt-12"
              bgClass="bg-[#F7ECDA]"
            >
              <Suspense fallback={<SectionLoader />}>
                <OurForeverCountdown />
              </Suspense>
            </InteractiveSlideOverlap>

            <InteractiveSlideOverlap
              chapterId="moments"
              stackIndex={5}
              zClass="z-50"
              overlapClass="-mt-8 sm:-mt-12"
              bgClass="bg-[#FFFBF2]"
            >
              <Suspense fallback={<SectionLoader />}>
                <OurMomentsCarousel />
              </Suspense>
            </InteractiveSlideOverlap>

            <InteractiveSlideOverlap
              chapterId="thank-you"
              stackIndex={6}
              zClass="z-[60]"
              overlapClass="-mt-8 sm:-mt-12"
              bgClass="bg-[#F7ECDA]"
              className="overflow-hidden"
              isLast
            >
              <Suspense fallback={<SectionLoader />}>
                <ThankYouButterflyFinale
                  onScrollTop={() => scrollToTarget(0)}
                />
              </Suspense>
            </InteractiveSlideOverlap>
          </>
        )}
      </main>

      {introDone && invitationOpened && (
        <motion.button
          type="button"
          onClick={() => setAutoScroll((v) => !v)}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          aria-pressed={autoScroll}
          className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] z-[95] inline-flex max-w-[46vw] cursor-pointer items-center gap-1.5 rounded-full border px-3 py-2 text-[9px] font-semibold tracking-[0.14em] uppercase shadow-md transition active:scale-95 sm:bottom-5 sm:left-6 sm:max-w-none sm:gap-2 sm:px-4 sm:py-2 sm:text-[10px] sm:tracking-[0.22em] ${autoScroll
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
        </motion.button>
      )}

    </div>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <WeddingCustomizationProvider>
        <WeddingAppContent />
      </WeddingCustomizationProvider>
    </MotionConfig>
  )
}

export default App
