import { useRef, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { useWeddingConfig } from '../../context/WeddingCustomizationContext'
import { useReveal } from '../../hooks/useReveal'
import { InvitationFrame } from './InvitationFrame'
import { AnimatedCoupleNames } from './AnimatedCoupleNames'
import './InvitationCard.css'

/**
 * Pure React + CSS Luxury Invitation Card Reveal (zero Framer Motion!).
 */
export function InvitationCard({
  replaySignal = 0,
  externalAnimate = false,
  controlledExternally = false,
  showInlineReplay = true,
}) {
  const { config } = useWeddingConfig()
  const { couple } = config

  const [revealRef, inView] = useReveal({ threshold: 0.14 })
  const sectionRef = useRef(null)
  const [localReplayCount, setLocalReplayCount] = useState(0)

  const handleCardReplay = () => {
    setLocalReplayCount((k) => k + 1)
  }

  const combinedKey = `${replaySignal}-${localReplayCount}`
  const shouldAnimate = controlledExternally
    ? Boolean(externalAnimate)
    : Boolean(externalAnimate || inView || replaySignal > 0 || localReplayCount > 0)

  return (
    <div
      ref={(el) => {
        revealRef.current = el
        sectionRef.current = el
      }}
      className="inv-card-section relative mx-auto max-w-3xl"
    >
      {shouldAnimate ? (
        <InvitationFrame key={combinedKey}>
          <div className="relative z-10 pt-10 sm:pt-14">
            <p className="text-sm font-semibold tracking-[0.24em] text-[#7A1028] sm:text-base">
              {couple.invocation}
            </p>

            <p className="mx-auto mt-3 max-w-sm font-serif text-sm leading-relaxed text-[#6E4B1A] sm:max-w-md sm:text-base">
              {couple.shloka}
            </p>

            <p className="mx-auto mt-4 max-w-md font-serif text-lg leading-relaxed text-[#4A1823] sm:max-w-lg sm:text-xl">
              {couple.inviteIntro}
            </p>
          </div>

          <AnimatedCoupleNames couple={couple} />

          {showInlineReplay && (
            <div className="mt-1 flex justify-center">
              <button
                type="button"
                onClick={handleCardReplay}
                aria-label="Replay invitation card entrance animation"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#98713B]/45 bg-[#FBF8EF]/90 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#80603C] uppercase shadow-xs transition hover:scale-[1.03] hover:border-[#98713B] hover:bg-[#F5EBDD] hover:text-[#713B48] active:scale-[0.97]"
              >
                <RotateCcw className="h-3 w-3 text-[#98713B]" />
                <span>Replay Card</span>
              </button>
            </div>
          )}
        </InvitationFrame>
      ) : (
        <div className="inv-card-surface mx-auto min-h-[540px] w-full max-w-2xl rounded-t-[170px] rounded-b-[28px] border border-[#98713B]/35 sm:min-h-[620px] sm:rounded-t-[235px] sm:rounded-b-[36px]" />
      )}
    </div>
  )
}
