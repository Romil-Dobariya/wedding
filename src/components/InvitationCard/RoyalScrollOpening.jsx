import { useEffect, useRef, useState } from 'react'
import { useWeddingConfig } from '../../context/WeddingCustomizationContext'
import { useReveal } from '../../hooks/useReveal'
import { TapHandHint } from '../TapHandHint'
import { InvitationCard } from './InvitationCard'
import './RoyalScrollOpening.css'

function ScrollRollerFinial({ side = 'left', uid }) {
  const isRight = side === 'right'
  return (
    <svg
      viewBox="0 0 88 58"
      aria-hidden="true"
      className={`h-10 w-11 shrink-0 select-none sm:h-14 sm:w-16 ${
        isRight ? '-ml-1 scale-x-[-1]' : '-mr-1'
      }`}
    >
      <defs>
        <linearGradient id={`${uid}-g`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#422A0D" />
          <stop offset="22%" stopColor="#E6C275" />
          <stop offset="46%" stopColor="#FFF9E6" />
          <stop offset="76%" stopColor="#A97B34" />
          <stop offset="100%" stopColor="#3B2309" />
        </linearGradient>
        <linearGradient id={`${uid}-w`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2F0C15" />
          <stop offset="30%" stopColor="#6A0920" />
          <stop offset="52%" stopColor="#A01A3B" />
          <stop offset="80%" stopColor="#560719" />
          <stop offset="100%" stopColor="#23080F" />
        </linearGradient>
      </defs>
      {/* Ornate Lotus Finial Tip */}
      <path d="M2 29 C8 20, 16 16, 24 15 L24 43 C16 42, 8 38, 2 29 Z" fill={`url(#${uid}-g)`} stroke="#422A0D" strokeWidth="1.2" />
      <circle cx="5" cy="29" r="3" fill="#FFF8E2" stroke="#593B16" strokeWidth="0.9" />
      {/* Carved Crimson-Rosewood Spindle */}
      <path d="M24 18 Q40 23, 56 17 L56 41 Q40 35, 24 40 Z" fill={`url(#${uid}-w)`} stroke="#2E0A13" strokeWidth="1.2" />
      <rect x="35" y="18.5" width="4" height="21" rx="2" fill={`url(#${uid}-g)`} />
      <rect x="44" y="18" width="4" height="22" rx="2" fill={`url(#${uid}-g)`} />
      {/* Tall Scroll Stop Collar */}
      <rect x="55" y="6" width="8" height="46" rx="4" fill={`url(#${uid}-g)`} stroke="#490514" strokeWidth="1.2" />
      <rect x="63" y="2" width="10" height="54" rx="5" fill={`url(#${uid}-g)`} stroke="#490514" strokeWidth="1.3" />
      <rect x="66.5" y="8" width="3" height="42" rx="1.5" fill="#6A0920" opacity="0.9" />
      <rect x="73" y="9" width="6" height="40" rx="3" fill={`url(#${uid}-g)`} stroke="#490514" strokeWidth="1.1" />
      <rect x="79" y="14" width="9" height="30" rx="1.5" fill={`url(#${uid}-g)`} stroke="#490514" strokeWidth="1" />
    </svg>
  )
}

function RoyalScrollStick({ position = 'top', onClick, interactive = false, ariaLabel }) {
  const uid = `royal-stick-${position}`
  const isTop = position === 'top'
  return (
    <div
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? onClick : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onClick?.()
              }
            }
          : undefined
      }
      aria-label={ariaLabel}
      title={interactive ? 'Tap top stick to roll & close invitation' : undefined}
      className={`relative z-30 mx-auto flex w-full max-w-[780px] items-center select-none ${
        interactive ? 'cursor-pointer transition-transform hover:scale-[1.01] active:scale-[0.99]' : ''
      } ${isTop ? 'mb-0' : 'mt-0'}`}
    >
      <ScrollRollerFinial side="left" uid={`${uid}-l`} />
      <div className="royal-gold-rod-barrel relative h-8 flex-1 overflow-hidden border-y-2 border-[#490514]/90 sm:h-11">
        <div className="royal-rod-fluting pointer-events-none absolute inset-0" />
        <div className="royal-rod-engraving pointer-events-none absolute inset-0 opacity-45" />
        {/* Rich Crimson-Gold Center Band */}
        <span className="pointer-events-none absolute inset-y-0 left-3 w-2.5 bg-gradient-to-b from-[#490514] via-[#8E0E2C] to-[#490514] border-x border-[#FCE7A2]/70 sm:left-5 sm:w-3" />
        <span className="pointer-events-none absolute inset-y-0 right-3 w-2.5 bg-gradient-to-b from-[#490514] via-[#8E0E2C] to-[#490514] border-x border-[#FCE7A2]/70 sm:right-5 sm:w-3" />
      </div>
      <ScrollRollerFinial side="right" uid={`${uid}-r`} />
    </div>
  )
}

/**
 * Full-Screen Royal Wedding Scroll:
 * - Closed state: upper & lower sticks LOCKED flush together with ZERO gap
 * - Tied with ornate braided crimson-gold thread (Moli) — MUST BE PULLED (not tapped!) to open
 * - After pulling: upper stick stays fixed, lower stick glides smoothly downward revealing the attached parchment
 * - Gentle wind-breeze sway while closed/opening, steady once fully opened
 * - Tap opened scroll parchment to replay wind-breeze animation
 * - Tap top upper stick to roll & close smoothly back to locked state
 */
export function RoyalScrollOpening({ onScrollOpenedChange }) {
  const { config } = useWeddingConfig()
  const monogram = config?.couple?.monogram || 'B & D'
  const [revealRef, isVisible] = useReveal({ threshold: 0.08 })

  const [isOpen, setIsOpen] = useState(false)
  const [cardVisible, setCardVisible] = useState(false)
  const [isPulling, setIsPulling] = useState(false)
  const [pullPx, setPullPx] = useState(0)
  const [isUntying, setIsUntying] = useState(false)
  const [tapWarning, setTapWarning] = useState(false)
  const [wiggleKey, setWiggleKey] = useState(0)
  const [windReplayKey, setWindReplayKey] = useState(0)

  const pullStartRef = useRef(null)
  const timersRef = useRef([])

  useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((id) => window.clearTimeout(id))
      timers.length = 0
    }
  }, [])

  const openScroll = () => {
    if (isOpen || isUntying) return
    setIsPulling(false)
    setIsUntying(true)
    setTapWarning(false)
    setPullPx(130)
    try { navigator.vibrate?.([14, 28, 22]) } catch { /* ignore */ }
    timersRef.current.push(
      window.setTimeout(() => {
        setIsOpen(true)
        setCardVisible(true)
        setWindReplayKey((k) => k + 1)
        onScrollOpenedChange?.(true)
      }, 280)
    )
  }

  const closeScroll = () => {
    if (!isOpen) return
    setCardVisible(false)
    setIsOpen(false)
    onScrollOpenedChange?.(false)
    try { navigator.vibrate?.(12) } catch { /* ignore */ }
    timersRef.current.push(
      window.setTimeout(() => {
        setIsUntying(false)
        setPullPx(0)
      }, 580)
    )
  }

  const handleThreadDown = (e) => {
    if (isOpen || isUntying || e.button > 0) return
    e.currentTarget.setPointerCapture?.(e.pointerId)
    pullStartRef.current = { x: e.clientX, y: e.clientY }
    setIsPulling(true)
    setTapWarning(false)
  }

  const handleThreadMove = (e) => {
    if (isOpen || isUntying || !pullStartRef.current) return
    const dx = e.clientX - pullStartRef.current.x
    const dy = e.clientY - pullStartRef.current.y
    const dist = Math.hypot(dx, dy)
    setPullPx(Math.min(130, dist))
    if (dist >= 58) {
      pullStartRef.current = null
      openScroll()
    }
  }

  const handleThreadUp = () => {
    if (isOpen || isUntying) return
    const wasPulled = pullPx >= 58
    pullStartRef.current = null
    setIsPulling(false)
    if (!wasPulled) {
      // Strictly pull-only: tapping only gives a gentle playful wiggle & reminder!
      setPullPx(0)
      setTapWarning(true)
      setWiggleKey((k) => k + 1)
    }
  }

  const handleReplayWind = () => {
    if (!isOpen) return
    setWindReplayKey((k) => k + 1)
  }

  return (
    <div
      ref={revealRef}
      className={`royal-reveal-scale relative mx-auto w-full px-2 py-10 sm:px-6 sm:py-16 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Full-Screen Scroll Stage (Zero Outer Card Box!) */}
      <div
        key={windReplayKey}
        className={`relative mx-auto w-full max-w-[800px] ${
          !isOpen ? 'royal-wind-sway' : 'royal-wind-once'
        }`}
      >
        {/* FIXED UPPER SCROLL STICK (Tap when open to roll & close) */}
        <RoyalScrollStick
          position="top"
          interactive={isOpen}
          onClick={closeScroll}
          ariaLabel={isOpen ? 'Tap top scroll stick to close invitation roll' : undefined}
        />

        {/* ATTACHED WOVEN CLOTH SHEET (0fr locked flush -> smoothly expands to 1fr when pulled open!) */}
        <div
          className={`royal-scroll-grid relative z-20 -my-[3px] mx-auto w-[86%] max-w-[660px] ${
            isOpen ? 'is-open' : ''
          }`}
        >
          <div>
            <div
              onClick={handleReplayWind}
              title={isOpen ? 'Tap cloth to replay gentle breeze sway' : undefined}
              className="royal-unroll-sheet royal-cloth-fabric-anim relative cursor-pointer overflow-hidden border-x-[3px] border-[#98713B]/85 px-2 py-5 shadow-[inset_0_18px_28px_rgba(73,5,20,0.22),inset_0_-18px_28px_rgba(73,5,20,0.22)] sm:px-5 sm:py-8"
            >
              {/* Flowing Vertical Ocean-Wave Cloth Sheen Overlay */}
              <div
                aria-hidden="true"
                className="royal-cloth-wave-overlay pointer-events-none absolute inset-0 z-0"
              />

              {/* Top & Bottom Seam Folds Anchoring Cloth Directly Into Both Sticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-6 bg-gradient-to-b from-[#490514]/30 via-[#98713B]/15 to-transparent"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-6 bg-gradient-to-t from-[#490514]/30 via-[#98713B]/15 to-transparent"
              />

              {/* Stitched Hem & Side Zari Gold Margins Attached to Roll */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-1.5 z-10 w-[1.5px] border-l border-dashed border-[#A97B34]/75"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-1.5 z-10 w-[1.5px] border-r border-dashed border-[#A97B34]/75"
              />

              <div className="relative z-20">
                <InvitationCard
                  externalAnimate={cardVisible}
                  controlledExternally
                  showInlineReplay={false}
                />
              </div>
            </div>
          </div>
        </div>

        {/* LOWER SCROLL STICK (Flush against upper stick when closed -> smoothly glides downward!) */}
        <RoyalScrollStick position="bottom" />

        {/* LOCKED SACRED CRIMSON-GOLD THREAD WRAPPED AROUND BOTH FLUSH STICKS */}
        {!isOpen && (
          <>
            {/* Horizontal Braided Moli Thread Band Across Both Flush Sticks */}
            <div
              aria-hidden="true"
              style={{
                opacity: isUntying ? 0 : Math.max(0.2, 1 - pullPx / 120),
                transform: `translateY(-50%) scaleX(${1 - pullPx / 200})`,
                transition: isPulling ? 'none' : 'transform 0.3s ease, opacity 0.28s ease',
              }}
              className="pointer-events-none absolute inset-x-[6%] top-1/2 z-40 h-3 bg-[repeating-linear-gradient(115deg,#8E0E2C_0px,#8E0E2C_7px,#DFB053_7px,#DFB053_12px)] shadow-[0_3px_12px_rgba(73,5,20,0.45)]"
            />

            {/* Pull-Only Sacred Knot & Tassel */}
            <div
              key={wiggleKey}
              role="slider"
              aria-label="Pull and drag the sacred crimson-gold thread to untie and open the scroll"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.min(100, Math.round((pullPx / 58) * 100))}
              tabIndex={0}
              onPointerDown={handleThreadDown}
              onPointerMove={handleThreadMove}
              onPointerUp={handleThreadUp}
              onPointerCancel={() => {
                pullStartRef.current = null
                setIsPulling(false)
                setPullPx(0)
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'Enter') {
                  e.preventDefault()
                  openScroll()
                }
              }}
              style={{
                transform: `translate(calc(-50% + ${pullPx * 0.65}px), -50%)`,
                opacity: isUntying ? 0 : 1,
                transition: isPulling ? 'none' : 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease',
              }}
              className={`absolute left-1/2 top-1/2 z-50 flex touch-none cursor-grab flex-col items-center active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB053] ${
                tapWarning && !isPulling ? 'thread-tug-wiggle' : ''
              }`}
            >
              {/* Double Wrapped Vertical Thread */}
              <span
                aria-hidden="true"
                className="pointer-events-none h-10 w-4 bg-[repeating-linear-gradient(25deg,#8E0E2C_0px,#8E0E2C_5px,#DFB053_5px,#DFB053_9px)] shadow-sm sm:h-12"
              />
              {/* Royal Knot Seal */}
              <div className="relative -mt-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FCE7A2] bg-gradient-to-br from-[#9E1334] via-[#6A0920] to-[#490514] shadow-[0_8px_22px_rgba(73,5,20,0.5)] sm:h-20 sm:w-20">
                <span className="font-serif text-sm font-bold tracking-wider text-[#FCE7A2] sm:text-base">
                  {monogram}
                </span>
              </div>
              {/* Flowing Silk Tassels */}
              <div aria-hidden="true" className="pointer-events-none -mt-1 flex gap-3.5">
                <span className="block h-6 w-2 -rotate-12 rounded-b-full bg-gradient-to-b from-[#8E0E2C] to-[#DFB053] shadow-xs" />
                <span className="block h-7 w-2 rotate-12 rounded-b-full bg-gradient-to-b from-[#8E0E2C] to-[#DFB053] shadow-xs" />
              </div>
            </div>

            {/* Pull-Gesture Hand Instruction */}
            {!isUntying && (
              <TapHandHint
                mode="pull"
                label="Pull Thread"
                className="absolute -bottom-10 left-[46%] z-50"
              />
            )}
          </>
        )}
      </div>

      {/* Minimal Status Text Below Closed Scroll */}
      {!isOpen && (
        <p className="mt-16 text-center font-serif text-base font-semibold italic text-[#6A0920] sm:text-lg">
          {tapWarning
            ? 'Slide & pull the thread outward to untie the royal scroll →'
            : 'Drag the tied sacred thread to unroll the wedding invitation'}
        </p>
      )}
    </div>
  )
}
