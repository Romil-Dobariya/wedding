import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { WEDDING_CONFIG } from '../config/weddingConfig'
import { RoseCrestDivider, ScallopedArchFrame } from './VideoIllustrations'

const ROYAL_EASE = [0.22, 1, 0.36, 1]

function getLeft(iso) {
  const diff = new Date(iso).getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function FlipCard3D({ label, value, index, scrollYProgress, reducedMotion }) {
  const formatted = String(value).padStart(2, '0')

  // Cascading scroll parallax: staggered vertical offset converging cleanly to 0 at center viewport
  const enterOffset = 22 + index * 12
  const exitOffset = -(10 + index * 5)
  const parallaxY = useTransform(
    scrollYProgress,
    [0.05, 0.42, 0.58, 0.95],
    [enterOffset, 0, 0, exitOffset]
  )

  return (
    <motion.div
      style={{
        perspective: '900px',
        y: reducedMotion ? 0 : parallaxY,
      }}
      className="relative will-change-transform"
    >
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 18, rotateX: -24 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, delay: index * 0.08, ease: ROYAL_EASE }}
        whileHover={reducedMotion ? undefined : { y: -4, rotateX: -6, rotateY: 5 }}
        className="relative"
      >
        {/* 3D Layered Depth Plate Behind Card */}
        <div
          aria-hidden="true"
          className="absolute inset-x-1.5 -bottom-1.5 top-2 rounded-2xl border border-[#DFC7B0]/70 bg-[#EFE4D3] shadow-sm"
        />

        {/* Royal Deep-Plum & Antique-Gold 3D Flip Card */}
        <div
          className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#C6A169]/80 border-t-[#E9C77B] bg-gradient-to-b from-[#59404F] via-[#4C3443] to-[#3B2632] py-4 text-[#FFFDF8] shadow-[0_12px_26px_rgba(89,64,79,0.24)] sm:py-6"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 top-[44%] h-px bg-gradient-to-r from-transparent via-[#E9C77B]/35 to-transparent"
          />

          <div className="relative h-10 w-full overflow-hidden sm:h-12" style={{ perspective: '600px' }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={formatted}
                initial={{ rotateX: -85, opacity: 0, y: -8 }}
                animate={{ rotateX: 0, opacity: 1, y: 0 }}
                exit={{ rotateX: 85, opacity: 0, y: 8 }}
                transition={{ duration: 0.45, ease: ROYAL_EASE }}
                style={{ transformOrigin: 'center center', backfaceVisibility: 'hidden' }}
                className="absolute inset-0 flex items-center justify-center font-serif text-3xl font-semibold text-[#FFFDF8] sm:text-4xl"
              >
                {formatted}
              </motion.span>
            </AnimatePresence>
          </div>

          <span className="mt-1.5 text-[9px] font-semibold tracking-[0.22em] text-[#E9C77B] uppercase">
            {label}
          </span>
        </div>
      </motion.div>
    </motion.div>
  )
}

function CountdownUnitsGrid({ isoDate, sectionRef, scrollYProgress, reducedMotion }) {
  const [time, setTime] = useState(() => getLeft(isoDate))

  useEffect(() => {
    let intervalId = null
    let inView = true

    const syncTick = () => setTime(getLeft(isoDate))
    const startTimer = () => {
      if (intervalId !== null) return
      syncTick()
      intervalId = window.setInterval(syncTick, 1000)
    }
    const stopTimer = () => {
      if (intervalId !== null) {
        window.clearInterval(intervalId)
        intervalId = null
      }
    }

    const updateActivity = () => {
      if (document.visibilityState === 'visible' && inView) startTimer()
      else stopTimer()
    }

    let io
    if (typeof IntersectionObserver !== 'undefined' && sectionRef.current) {
      io = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting
          updateActivity()
        },
        { rootMargin: '120px 0px' }
      )
      io.observe(sectionRef.current)
    }

    document.addEventListener('visibilitychange', updateActivity)
    updateActivity()

    return () => {
      stopTimer()
      io?.disconnect()
      document.removeEventListener('visibilitychange', updateActivity)
    }
  }, [isoDate, sectionRef])

  const units = [
    { label: 'DAYS', value: time.days },
    { label: 'HOURS', value: time.hours },
    { label: 'MINUTES', value: time.minutes },
    { label: 'SECONDS', value: time.seconds },
  ]

  return (
    <div className="mt-6 grid grid-cols-4 gap-2.5 sm:gap-4" aria-live="off">
      {units.map((u, idx) => (
        <FlipCard3D
          key={u.label}
          label={u.label}
          value={u.value}
          index={idx}
          scrollYProgress={scrollYProgress}
          reducedMotion={reducedMotion}
        />
      ))}
    </div>
  )
}

export function OurForeverCountdown() {
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  // Compositor-only scroll choreography tied smoothly to viewport scroll progress
  const archY = useTransform(scrollYProgress, [0, 0.45, 0.55, 1], [34, 0, 0, -24])
  const archScale = useTransform(scrollYProgress, [0, 0.42, 0.62, 1], [0.95, 1, 1, 0.97])
  const haloRotate = useTransform(scrollYProgress, [0, 1], [-18, 18])
  const haloOpacity = useTransform(scrollYProgress, [0.05, 0.45, 0.55, 0.95], [0.25, 0.85, 0.85, 0.25])
  const accentLineScale = useTransform(scrollYProgress, [0.12, 0.48], [0.25, 1])

  return (
    <section
      id="countdown"
      ref={sectionRef}
      className="relative overflow-hidden bg-transparent px-4 py-14 text-center sm:px-6 sm:py-18"
    >
      {/* Scroll-Rotating Antique-Gold Celestial Halo Behind Countdown Arch */}
      <motion.div
        aria-hidden="true"
        style={
          reducedMotion
            ? { opacity: 0.45 }
            : { rotate: haloRotate, opacity: haloOpacity }
        }
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 will-change-transform sm:h-[580px] sm:w-[580px]"
      >
        <svg viewBox="0 0 240 240" className="h-full w-full" fill="none">
          <circle cx="120" cy="120" r="108" stroke="#C6A169" strokeOpacity="0.4" strokeWidth="0.9" strokeDasharray="4 6" />
          <circle cx="120" cy="120" r="92" stroke="#98713B" strokeOpacity="0.28" strokeWidth="0.8" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <polygon
              key={deg}
              points="120,6 122.5,13 120,20 117.5,13"
              fill="#C6A169"
              fillOpacity="0.45"
              transform={`rotate(${deg} 120 120)`}
            />
          ))}
        </svg>
      </motion.div>

      <motion.div
        style={reducedMotion ? undefined : { y: archY, scale: archScale }}
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: ROYAL_EASE }}
        className="relative z-10 will-change-transform"
      >
        <ScallopedArchFrame className="!max-w-xl pt-14 pb-12">
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: ROYAL_EASE }}
            className="text-[10px] font-semibold tracking-[0.34em] text-[#98713B] uppercase"
          >
            Counting Down To
          </motion.p>

          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: ROYAL_EASE }}
            className="gold-glitter-text mt-1 font-script text-5xl sm:text-6xl"
          >
            Our Forever
          </motion.h2>

          <motion.div
            style={reducedMotion ? undefined : { scaleX: accentLineScale }}
            className="origin-center will-change-transform"
          >
            <RoseCrestDivider className="my-4" />
          </motion.div>

          <CountdownUnitsGrid
            isoDate={WEDDING_CONFIG.mainWedding.isoDate}
            sectionRef={sectionRef}
            scrollYProgress={scrollYProgress}
            reducedMotion={reducedMotion}
          />

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.28, ease: ROYAL_EASE }}
            className="mt-6 font-serif text-sm italic text-[#80603C]"
          >
            Until we say &ldquo;I do&rdquo;
          </motion.p>
        </ScallopedArchFrame>
      </motion.div>
    </section>
  )
}
