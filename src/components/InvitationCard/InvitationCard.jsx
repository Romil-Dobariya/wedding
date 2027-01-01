import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { useWeddingConfig } from '../../context/WeddingCustomizationContext'
import { InvitationFrame } from './InvitationFrame'
import { AnimatedCoupleNames } from './AnimatedCoupleNames'
import './InvitationCard.css'

const LUXURY_EASE = [0.22, 1, 0.36, 1]

/**
 * Orchestrates the 5-step luxury physical invitation card reveal:
 * 1. Ivory background + outer gold arch border drawing
 * 2. Staggered corner floral reveals + drifting petals
 * 3. Ganesha mantra gold glow + staggered English invitation message
 * 4. Handwriting couple name reveals + parents' lineage + floral ornaments
 * 5. Completing gold sweep + card Replay trigger
 */
export function InvitationCard({
  replaySignal = 0,
  externalAnimate = false,
  controlledExternally = false,
  showInlineReplay = true,
}) {
  const { config } = useWeddingConfig()
  const { couple } = config

  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.18 })
  const [localReplayCount, setLocalReplayCount] = useState(0)

  const handleCardReplay = () => {
    setLocalReplayCount((k) => k + 1)
  }

  const introWords = couple.inviteIntro.split(' ')
  const combinedKey = `${replaySignal}-${localReplayCount}`
  const shouldAnimate = controlledExternally
    ? Boolean(externalAnimate)
    : Boolean(externalAnimate || inView || replaySignal > 0 || localReplayCount > 0)

  return (
    <div ref={sectionRef} className="inv-card-section relative mx-auto max-w-3xl">
      {shouldAnimate ? (
        <InvitationFrame key={combinedKey}>
          {/* STEP 3: Ganesha Blessings & Invitation Prose */}
          <div className="relative z-10 pt-10 sm:pt-14">
          <motion.p
            initial={{ opacity: 0, y: 8, filter: 'drop-shadow(0 0 10px rgba(152,113,59,0.5))' }}
            animate={{ opacity: 1, y: 0, filter: 'drop-shadow(0 0 0px rgba(152,113,59,0))' }}
            transition={{ duration: 0.42, delay: 0.08, ease: LUXURY_EASE }}
            className="text-xs font-semibold tracking-[0.26em] text-[#98713B] sm:text-[13px]"
          >
            {couple.invocation}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.14, ease: LUXURY_EASE }}
            className="mx-auto mt-3 max-w-xs font-serif text-xs leading-relaxed text-[#80603C] sm:max-w-sm sm:text-sm"
          >
            {couple.shloka}
          </motion.p>

          <p className="mx-auto mt-4 max-w-sm font-serif text-[15px] leading-relaxed text-[#59404F] sm:max-w-md sm:text-lg">
            {introWords.map((word, idx) => (
              <motion.span
                key={`${word}-${idx}`}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.24,
                  delay: 0.18 + Math.min(idx * 0.012, 0.15),
                  ease: LUXURY_EASE,
                }}
                className="mr-[0.28em] inline-block"
              >
                {word}
              </motion.span>
            ))}
          </p>
          </div>

          {/* STEP 4: Calligraphic Handwriting Couple Names */}
          <AnimatedCoupleNames couple={couple} />

          {/* STEP 6: Subtle In-Card Replay Button */}
          {showInlineReplay && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.65, ease: LUXURY_EASE }}
              className="mt-1 flex justify-center"
            >
              <motion.button
                type="button"
                onClick={handleCardReplay}
                whileHover={{ y: -1.5, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Replay invitation card entrance animation"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#98713B]/45 bg-[#FBF8EF]/90 px-4 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#80603C] uppercase shadow-xs transition-colors hover:border-[#98713B] hover:bg-[#F5EBDD] hover:text-[#713B48] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B]"
              >
                <RotateCcw className="h-3 w-3 text-[#98713B]" />
                <span>Replay Card</span>
              </motion.button>
            </motion.div>
          )}
        </InvitationFrame>
      ) : (
        /* Stable height placeholder before viewport entry to prevent CLS */
        <div className="inv-card-surface mx-auto min-h-[540px] w-full max-w-2xl rounded-t-[170px] rounded-b-[28px] border border-[#98713B]/35 sm:min-h-[620px] sm:rounded-t-[235px] sm:rounded-b-[36px]" />
      )}
    </div>
  )
}
