import { motion } from 'framer-motion'

const LUXURY_EASE = [0.22, 1, 0.36, 1]

function FloralGoldCrestDivider({ delay = 0.85 }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: LUXURY_EASE }}
      className="my-5 flex items-center justify-center gap-3"
    >
      <span className="h-[1px] w-14 bg-gradient-to-r from-transparent via-[#98713B]/65 to-[#98713B] sm:w-20" />
      <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
        <ellipse cx="10" cy="13" rx="6.5" ry="3.2" transform="rotate(-22 10 13)" fill="#A6A88C" fillOpacity="0.82" />
        <ellipse cx="28" cy="13" rx="6.5" ry="3.2" transform="rotate(22 28 13)" fill="#A6A88C" fillOpacity="0.82" />
        <circle cx="19" cy="11.5" r="6.5" fill="#D8B4B0" stroke="#98713B" strokeWidth="0.85" />
        <circle cx="19" cy="11.5" r="2.6" fill="#713B48" />
        <circle cx="19" cy="11.5" r="1" fill="#FBF8EF" />
      </svg>
      <span className="h-[1px] w-14 bg-gradient-to-l from-transparent via-[#98713B]/65 to-[#98713B] sm:w-20" />
    </motion.div>
  )
}

/**
 * Step 4 Couple Name Choreography:
 * - Ink-brush handwriting reveal across Groom & Bride calligraphic names
 * - Interactive metallic gold sheen + gentle lift on hover/focus
 * - Soft staggered fade-up for parents' lineage
 * - Ornate burgundy ampersand flanked by floral/gold hairline separators
 */
export function AnimatedCoupleNames({ couple }) {
  return (
    <div className="relative py-2">
      <FloralGoldCrestDivider delay={0.24} />

      {/* GROOM */}
      <div className="mx-auto max-w-md px-2">
        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)', y: 5 }}
          animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)', y: 0 }}
          transition={{ duration: 0.48, delay: 0.28, ease: LUXURY_EASE }}
          tabIndex={0}
          className="inv-couple-trigger inline-block cursor-default rounded-lg px-3 py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#98713B]"
        >
          <h2 className="inv-couple-script inv-couple-gold-hover text-5xl leading-[1.15] tracking-wide sm:text-6xl md:text-[4.25rem]">
            {couple.groomName}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.38, ease: LUXURY_EASE }}
          className="mt-1 font-sans text-xs font-medium tracking-[0.04em] text-[#80603C] sm:text-[13px]"
        >
          {couple.groomParents}
        </motion.p>
      </div>

      {/* DELICATE AMPERSAND + FLORAL SEPARATOR */}
      <motion.div
        initial={{ opacity: 0, scale: 0.78 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.42, ease: LUXURY_EASE }}
        className="my-3.5 flex items-center justify-center gap-3"
      >
        <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#98713B]/50" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#98713B]/70" />
        <span className="font-serif text-3xl italic text-[#713B48] sm:text-4xl">&amp;</span>
        <span className="h-1.5 w-1.5 rotate-45 bg-[#98713B]/70" />
        <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#98713B]/50" />
      </motion.div>

      {/* BRIDE */}
      <div className="mx-auto max-w-md px-2">
        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)', y: 5 }}
          animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)', y: 0 }}
          transition={{ duration: 0.48, delay: 0.46, ease: LUXURY_EASE }}
          tabIndex={0}
          className="inv-couple-trigger inline-block cursor-default rounded-lg px-3 py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#98713B]"
        >
          <h2 className="inv-couple-script inv-couple-gold-hover text-5xl leading-[1.15] tracking-wide sm:text-6xl md:text-[4.25rem]">
            {couple.brideName}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.56, ease: LUXURY_EASE }}
          className="mt-1 font-sans text-xs font-medium tracking-[0.04em] text-[#80603C] sm:text-[13px]"
        >
          {couple.brideParents}
        </motion.p>
      </div>

      <FloralGoldCrestDivider delay={0.6} />
    </div>
  )
}
