import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { RotateCcw, ScrollText } from 'lucide-react'
import { useWeddingConfig } from '../../context/WeddingCustomizationContext'
import { ScrollParticlesAndRays } from './ScrollParticlesAndRays'
import { playRoyalScrollOpen, playRoyalScrollRewind } from './scrollUnrollAnimation'
import { InvitationCard } from './InvitationCard'
import './RoyalScrollOpening.css'

function ScrollRollerHandle({ side = 'left', uid }) {
  const isRight = side === 'right'
  return (
    <svg
      viewBox="0 0 96 64"
      aria-hidden="true"
      className={`h-11 w-12 shrink-0 select-none sm:h-14 sm:w-16 ${
        isRight ? '-ml-1.5 scale-x-[-1]' : '-mr-1.5'
      }`}
    >
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4E3313" />
          <stop offset="22%" stopColor="#DFBA72" />
          <stop offset="44%" stopColor="#FFF8E2" />
          <stop offset="72%" stopColor="#B88D48" />
          <stop offset="100%" stopColor="#422A0D" />
        </linearGradient>
        <linearGradient id={`${uid}-wood`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#34131D" />
          <stop offset="28%" stopColor="#713B48" />
          <stop offset="48%" stopColor="#9B5062" />
          <stop offset="76%" stopColor="#5D2A37" />
          <stop offset="100%" stopColor="#2B0E17" />
        </linearGradient>
      </defs>

      {/* Stepped Pointed Mughal Spire Finial Tip */}
      <path
        d="M3 32 C8 25, 14 21, 22 20 L22 44 C14 43, 8 39, 3 32 Z"
        fill={`url(#${uid}-gold)`}
        stroke="#593B16"
        strokeWidth="1.2"
      />
      <circle cx="4.5" cy="32" r="3" fill="#FFF7DE" stroke="#6B481D" strokeWidth="1" />

      {/* Raised Gold Bezel Ring */}
      <rect x="21" y="17" width="5" height="30" rx="2.5" fill={`url(#${uid}-gold)`} stroke="#593B16" strokeWidth="1" />

      {/* Lathe-Turned Royal Burgundy-Rosewood Spindle Grip */}
      <path
        d="M26 22 Q43 26, 60 20 L60 44 Q43 38, 26 42 Z"
        fill={`url(#${uid}-wood)`}
        stroke="#3D1722"
        strokeWidth="1.2"
      />
      {/* Twin Gold Inlay Grip Bands */}
      <rect x="37" y="21.5" width="3.5" height="21" rx="1.5" fill={`url(#${uid}-gold)`} />
      <rect x="46" y="21.5" width="3.5" height="21" rx="1.5" fill={`url(#${uid}-gold)`} />

      {/* Tall Sculpted Kalash Flange Wheel (Parchment Stop Collar) */}
      <rect x="59" y="10" width="6.5" height="44" rx="3" fill={`url(#${uid}-gold)`} stroke="#593B16" strokeWidth="1.1" />
      <rect x="65.5" y="4" width="9.5" height="56" rx="4.5" fill={`url(#${uid}-gold)`} stroke="#593B16" strokeWidth="1.2" />
      <rect x="68.5" y="9" width="3.5" height="46" rx="1.5" fill="#713B48" opacity="0.88" />
      <rect x="75" y="11" width="6" height="42" rx="3" fill={`url(#${uid}-gold)`} stroke="#593B16" strokeWidth="1.1" />

      {/* Tapered Barrel Transition Ferrule */}
      <rect x="81" y="16" width="14" height="32" rx="2" fill={`url(#${uid}-gold)`} stroke="#593B16" strokeWidth="1" />
      <line x1="87" y1="17" x2="87" y2="47" stroke="#FFF8E2" strokeWidth="1" opacity="0.65" />
    </svg>
  )
}

/**
 * Ornate Carved Royal Indian Scroll Roller Assembly.
 * Combines exposed lathe-turned rosewood & gold spindle handles extending beyond
 * the parchment sheet width with an engraved, spiral-fluted central brass barrel.
 */
function CylindricalGoldRod({ rodRef, sheenRef, position = 'top' }) {
  const uid = `roller-${position}`
  return (
    <div
      ref={rodRef}
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 8px 14px rgba(78, 52, 18, 0.24))' }}
      className={`relative z-20 mx-auto flex w-full max-w-[736px] items-center will-change-transform ${
        position === 'top' ? '-mb-2.5 sm:-mb-3' : '-mt-2.5 sm:-mt-3'
      }`}
    >
      <ScrollRollerHandle side="left" uid={`${uid}-l`} />

      {/* Central Carved & Spiral-Fluted Gold Roller Shaft */}
      <div className="royal-gold-rod-barrel relative h-7 flex-1 overflow-hidden border-y border-[#6E491B]/85 sm:h-9">
        {/* Diagonal Spiral Brass Rope / Guilloche Fluting */}
        <div className="royal-rod-fluting pointer-events-none absolute inset-0" />
        {/* Carved Mughal Diamond Lattice Relief */}
        <div className="royal-rod-engraving pointer-events-none absolute inset-0 opacity-45" />
        {/* Rotating Metallic Sheen Overlay */}
        <div
          ref={sheenRef}
          className="royal-rod-sheen pointer-events-none absolute inset-0 opacity-65"
        />

        {/* Inlaid Ruby-Burgundy & Gold End-Bands Framing the Parchment Roll */}
        <span className="royal-rod-inlay pointer-events-none absolute inset-y-0 left-3 w-2 sm:left-4 sm:w-2.5" />
        <span className="royal-rod-inlay pointer-events-none absolute inset-y-0 right-3 w-2 sm:right-4 sm:w-2.5" />
      </div>

      <ScrollRollerHandle side="right" uid={`${uid}-r`} />
    </div>
  )
}

/**
 * Interactive Cinematic Royal 3D Scroll Opening for the Invitation Section (#invitation).
 * Smoothly measures & unrolls the antique ivory parchment via GSAP + CSS 3D perspective
 * while syncing scroll-triggered parallax & dual Replay actions cleanly.
 */
export function RoyalScrollOpening({ onScrollOpenedChange }) {
  const { config } = useWeddingConfig()
  const monogram = config?.couple?.monogram || 'V & A'

  // 'closed' | 'unrolling' | 'opened' | 'rewinding'
  const [phase, setPhase] = useState('closed')
  const [cardStarted, setCardStarted] = useState(false)
  const [cardReplayKey, setCardReplayKey] = useState(0)

  const rootRef = useRef(null)
  const stageWrapRef = useRef(null)
  const closedRollRef = useRef(null)
  const ribbonVRef = useRef(null)
  const ribbonHLeftRef = useRef(null)
  const ribbonHRightRef = useRef(null)
  const ribbonKnotRef = useRef(null)
  const ctaWrapRef = useRef(null)
  const topRodRef = useRef(null)
  const topRodSheenRef = useRef(null)
  const bottomRodRef = useRef(null)
  const bottomRodSheenRef = useRef(null)
  const unrollSheetWrapRef = useRef(null)
  const unrollPaperRef = useRef(null)
  const curlShadowRef = useRef(null)
  const rollingLipRef = useRef(null)
  const cardContainerRef = useRef(null)

  const floatTweenRef = useRef(null)
  const activeTlRef = useRef(null)

  // Subtle scroll-linked parallax on ambient floral corners while passing through #invitation
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ['start end', 'end start'],
  })
  const floralParallaxY = useTransform(scrollYProgress, [0, 1], [-18, 18])

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      gsap.set(unrollSheetWrapRef.current, { height: 0, opacity: 0 })
      if (!reducedMotion) {
        floatTweenRef.current = gsap.to(stageWrapRef.current, {
          y: -7,
          duration: 2.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })
      }
    }, rootRef)

    return () => {
      activeTlRef.current?.kill()
      floatTweenRef.current?.kill()
      ctx.revert()
    }
  }, [])

  const getRefs = () => ({
    stageWrap: stageWrapRef.current,
    closedRoll: closedRollRef.current,
    ribbonV: ribbonVRef.current,
    ribbonHLeft: ribbonHLeftRef.current,
    ribbonHRight: ribbonHRightRef.current,
    ribbonKnot: ribbonKnotRef.current,
    ctaWrap: ctaWrapRef.current,
    topRod: topRodRef.current,
    topRodSheen: topRodSheenRef.current,
    bottomRod: bottomRodRef.current,
    bottomRodSheen: bottomRodSheenRef.current,
    unrollSheetWrap: unrollSheetWrapRef.current,
    unrollPaper: unrollPaperRef.current,
    curlShadow: curlShadowRef.current,
    rollingLip: rollingLipRef.current,
    cardContainer: cardContainerRef.current,
  })

  const handleOpenInvitation = () => {
    if (phase !== 'closed') return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setPhase('unrolling')
    floatTweenRef.current?.pause()
    activeTlRef.current?.kill()

    activeTlRef.current = playRoyalScrollOpen(getRefs(), {
      reducedMotion,
      onRevealCard: () => setCardStarted(true),
      onComplete: () => {
        setPhase('opened')
        onScrollOpenedChange?.(true)
      },
    })
  }

  const handleReplayCard = () => {
    if (phase !== 'opened') return
    setCardReplayKey((k) => k + 1)
  }

  const handleReplayScrollOpening = () => {
    if (phase !== 'opened') return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setPhase('rewinding')
    activeTlRef.current?.kill()

    activeTlRef.current = playRoyalScrollRewind(getRefs(), {
      reducedMotion,
      onCardHidden: () => setCardStarted(false),
      onComplete: () => {
        setPhase('closed')
        onScrollOpenedChange?.(false)
        if (!reducedMotion && floatTweenRef.current) {
          floatTweenRef.current.resume()
        }
      },
    })
  }

  return (
    <motion.div
      ref={rootRef}
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-stage-perspective relative mx-auto max-w-3xl"
    >
      {/* Illuminated Royal Warm Ivory Stage Framing the Scroll */}
      <div className="relative overflow-hidden rounded-[34px] border border-[#98713B]/45 bg-gradient-to-b from-[#FBF8EF]/95 via-[#F7EFE2]/92 to-[#F5EBDD]/95 px-3 py-10 text-center shadow-[0_24px_60px_rgba(89,64,79,0.12)] sm:rounded-[42px] sm:px-8 sm:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-[26px] border border-[#98713B]/35 sm:inset-3.5 sm:rounded-[34px]"
        />

        {/* Soft Golden Dust Particles & Diagonal Rays */}
        <ScrollParticlesAndRays active />

        {/* Subtle Scroll-Parallax Floral Corner Accents Behind Stage */}
        <motion.img
          src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
          srcSet={`${import.meta.env.BASE_URL}images/watercolor-rose-corner-sm.webp 480w, ${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp 900w`}
          sizes="(max-width: 640px) 160px, 224px"
          width={900}
          height={900}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          style={{ y: floralParallaxY }}
          className={`pointer-events-none absolute left-1 top-1 z-[1] h-36 w-36 object-contain object-left-top transition-opacity duration-500 sm:h-48 sm:w-48 ${
            cardStarted ? 'opacity-20' : 'opacity-65'
          }`}
        />
        <motion.img
          src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
          srcSet={`${import.meta.env.BASE_URL}images/watercolor-rose-corner-sm.webp 480w, ${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp 900w`}
          sizes="(max-width: 640px) 160px, 224px"
          width={900}
          height={900}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          style={{ y: floralParallaxY }}
          className={`pointer-events-none absolute bottom-1 right-1 z-[1] h-36 w-36 rotate-180 object-contain object-left-top transition-opacity duration-500 sm:h-48 sm:w-48 ${
            cardStarted ? 'opacity-20' : 'opacity-65'
          }`}
        />

        {/* Interactive 3D Physical Wedding Scroll Stage */}
        <div ref={stageWrapRef} className="relative z-10 mx-auto w-full will-change-transform">
          {/* Upper Cylindrical Gold Scroll Rod */}
          <CylindricalGoldRod rodRef={topRodRef} sheenRef={topRodSheenRef} position="top" />

          {/* CLOSED ROLLED PARCHMENT TUBE + ZARI SILK RIBBON + ROYAL MUGHAL MEDALLION */}
          <div ref={closedRollRef} className="relative mx-auto w-[85%] max-w-[624px] overflow-visible">
            <div
              role="button"
              tabIndex={phase === 'closed' ? 0 : -1}
              aria-label="Rolled royal wedding scroll — activate button below to open"
              onClick={phase === 'closed' ? handleOpenInvitation : undefined}
              onKeyDown={(e) => {
                if (phase === 'closed' && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault()
                  handleOpenInvitation()
                }
              }}
              className={`royal-rolled-parchment relative mx-auto h-28 w-full overflow-hidden border-x border-[#98713B]/65 sm:h-32 ${
                phase === 'closed' ? 'cursor-pointer' : 'pointer-events-none'
              }`}
            >
              {/* Seamless Royal Mughal Jali & Lotus Parchment Pattern */}
              <div
                aria-hidden="true"
                className="royal-parchment-pattern pointer-events-none absolute inset-0 opacity-65"
              />

              {/* Outer Antique Gold Deckle Piping + Inner Filigree Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 inset-y-2 rounded-sm border border-[#98713B]/45 sm:inset-x-4"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-5 inset-y-3 rounded-sm border border-dashed border-[#B68C48]/40 sm:inset-x-6"
              />

              {/* Delicate Mughal Corner Rosettes Inside Rolled Sheet */}
              <span className="pointer-events-none absolute left-4 top-2.5 h-2 w-2 rotate-45 border border-[#98713B]/70 bg-[#FBF8EF]" />
              <span className="pointer-events-none absolute right-4 top-2.5 h-2 w-2 rotate-45 border border-[#98713B]/70 bg-[#FBF8EF]" />
              <span className="pointer-events-none absolute bottom-2.5 left-4 h-2 w-2 rotate-45 border border-[#98713B]/70 bg-[#FBF8EF]" />
              <span className="pointer-events-none absolute bottom-2.5 right-4 h-2 w-2 rotate-45 border border-[#98713B]/70 bg-[#FBF8EF]" />

              {/* Horizontal Pleated Burgundy & Gold Zari Silk Ribbons */}
              <div className="pointer-events-none absolute inset-x-2 top-1/2 flex -translate-y-1/2 justify-between sm:inset-x-4">
                <div
                  ref={ribbonHLeftRef}
                  className="royal-silk-ribbon-h relative h-5 w-[43%] rounded-l-sm border-y border-[#E2BE79]/85 sm:h-6"
                >
                  <span className="pointer-events-none absolute inset-x-2 inset-y-[3px] border-y border-[#F6E2B3]/40" />
                </div>
                <div
                  ref={ribbonHRightRef}
                  className="royal-silk-ribbon-h relative h-5 w-[43%] rounded-r-sm border-y border-[#E2BE79]/85 sm:h-6"
                >
                  <span className="pointer-events-none absolute inset-x-2 inset-y-[3px] border-y border-[#F6E2B3]/40" />
                </div>
              </div>

              {/* Center Vertical Satin Zari Runner */}
              <div
                ref={ribbonVRef}
                aria-hidden="true"
                className="royal-silk-ribbon-v pointer-events-none absolute left-1/2 top-0 z-10 h-full w-12 -translate-x-1/2 border-x border-[#E2BE79]/80 sm:w-14"
              >
                <span className="pointer-events-none absolute inset-y-0 left-1 right-1 border-x border-[#F6E2B3]/35" />
              </div>

              {/* Ornate Royal Scalloped Lotus Gold Crest & Monogram Seal */}
              <div
                ref={ribbonKnotRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-20 sm:w-20"
              >
                {/* 12-Petal Scalloped Antique Gold Lotus Halo SVG */}
                <svg
                  viewBox="0 0 100 100"
                  className="h-full w-full drop-shadow-[0_6px_14px_rgba(72,24,36,0.45)]"
                >
                  <defs>
                    <linearGradient id="sealGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF6DC" />
                      <stop offset="35%" stopColor="#DFBA72" />
                      <stop offset="75%" stopColor="#98713B" />
                      <stop offset="100%" stopColor="#6A481D" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M50 3 L57 12 L68 7 L71 18 L83 17 L81 29 L93 32 L87 43 L97 50 L87 57 L93 68 L81 71 L83 83 L71 82 L68 93 L57 88 L50 97 L43 88 L32 93 L29 82 L17 83 L19 71 L7 68 L13 57 L3 50 L13 43 L7 32 L19 29 L17 17 L29 18 L32 7 L43 12 Z"
                    fill="url(#sealGold)"
                    stroke="#5C3D16"
                    strokeWidth="1.2"
                  />
                  <circle cx="50" cy="50" r="35" fill="none" stroke="#FFF6DC" strokeWidth="1" opacity="0.7" />
                </svg>

                {/* Ruby-Burgundy Enamel Center Medallion with Couple Monogram */}
                <div className="royal-seal-core absolute flex h-11 w-11 flex-col items-center justify-center rounded-full border border-[#F3D79B]/85 sm:h-13 sm:w-13">
                  <span className="h-1 w-1 rotate-45 bg-[#F3D79B]" />
                  <span className="font-serif text-[11px] font-semibold tracking-wider text-[#FFF7E2] sm:text-xs">
                    {monogram}
                  </span>
                  <span className="h-1 w-1 rotate-45 bg-[#F3D79B]" />
                </div>
              </div>
            </div>
          </div>

          {/* UNFURLING 3D PARCHMENT BODY + EXISTING LUXURY INVITATION CARD */}
          <div
            ref={unrollSheetWrapRef}
            className="relative mx-auto w-[85%] max-w-[624px] overflow-hidden"
          >
            <div
              ref={unrollPaperRef}
              className="royal-unroll-sheet relative border-x border-[#98713B]/55 px-1.5 py-3 will-change-transform sm:px-3 sm:py-5"
            >
              {/* Moving cylindrical curl gradient shadow while unrolling */}
              <div
                ref={curlShadowRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-[#98713B]/25 via-[#80603C]/12 to-transparent opacity-0"
              />

              {/* Pre-measured container holding existing arched InvitationCard so height expands smoothly */}
              <div
                ref={cardContainerRef}
                className={`relative z-10 transition-opacity duration-300 ${
                  cardStarted ? 'opacity-100' : 'opacity-85'
                }`}
              >
                <InvitationCard
                  key={cardReplayKey}
                  replaySignal={cardReplayKey}
                  controlledExternally
                  externalAnimate={cardStarted}
                  showInlineReplay={false}
                />
              </div>

              {/* Curved 3D rolled parchment lip anchored at bottom edge during unroll/rewind */}
              <div
                ref={rollingLipRef}
                aria-hidden="true"
                className="royal-rolling-lip pointer-events-none absolute inset-x-0 bottom-0 z-20 h-8 rounded-b-lg"
              />
            </div>
          </div>

          {/* Lower Cylindrical Gold Scroll Rod */}
          <CylindricalGoldRod rodRef={bottomRodRef} sheenRef={bottomRodSheenRef} position="bottom" />
        </div>

        {/* OPEN YOUR INVITATION BUTTON + SUBTLE PROMPT (Visible When Scroll Closed) */}
        <div
          ref={ctaWrapRef}
          className={`relative z-20 mt-8 flex flex-col items-center gap-3 ${
            phase === 'opened' ? 'pointer-events-none hidden' : ''
          }`}
        >
          <p className="font-serif text-sm italic tracking-wide text-[#59404F] sm:text-base">
            An invitation awaits you...
          </p>

          <motion.button
            type="button"
            onClick={handleOpenInvitation}
            disabled={phase !== 'closed'}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="open-cta-btn relative inline-flex cursor-pointer items-center gap-3 overflow-hidden rounded-full border border-[#98713B] bg-[#F5EBDD]/85 px-7 py-3 font-serif text-xs font-semibold tracking-[0.26em] text-[#713B48] uppercase shadow-[0_8px_20px_rgba(152,113,59,0.14)] transition-colors hover:border-[#713B48] hover:bg-[#EFE1C6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] focus-visible:ring-offset-2 sm:px-9 sm:py-3.5 sm:text-sm"
          >
            {/* Shimmer Sweep Overlay */}
            <span
              aria-hidden="true"
              className="open-cta-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#FFFDF7]/70 to-transparent"
            />
            <span aria-hidden="true" className="h-2 w-2 rotate-45 border border-[#98713B] bg-[#D6B170]/70" />
            <span className="relative z-10">Open Your Invitation</span>
            <span aria-hidden="true" className="h-2 w-2 rotate-45 border border-[#98713B] bg-[#D6B170]/70" />
          </motion.button>

          <p className="mt-1 text-[10px] font-medium tracking-[0.2em] text-[#80603C] uppercase">
            Open the scroll to explore our celebrations
          </p>
        </div>

        {/* DUAL REPLAY CONTROLS (Visible After Full Scroll Reveal) */}
        {phase === 'opened' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.12 }}
            className="relative z-20 mt-7 flex flex-wrap items-center justify-center gap-3"
          >
            <motion.button
              type="button"
              onClick={handleReplayCard}
              whileHover={{ y: -1.5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#98713B]/65 bg-[#FBF8EF]/95 px-5 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#80603C] uppercase shadow-xs transition hover:border-[#713B48] hover:text-[#713B48] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#98713B]" />
              <span>Replay Card Reveal</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={handleReplayScrollOpening}
              whileHover={{ y: -1.5, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#713B48]/50 bg-[#713B48] px-5 py-2 text-[10px] font-semibold tracking-[0.2em] text-[#FBF8EF] uppercase shadow-sm transition hover:bg-[#592b37] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B]"
            >
              <ScrollText className="h-3.5 w-3.5 text-[#D6B170]" />
              <span>Replay Scroll Opening</span>
            </motion.button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
