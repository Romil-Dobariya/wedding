import { motion } from 'framer-motion'
import { CeremonyChapter } from './CeremonyChapter'
import { AlbumPage } from './AlbumPage'

/**
 * Responsive, Continuous 3D Turning Book Leaf overlay hinged along the central spine.
 * Runs a single smooth 0.72s GPU rotation (600-900ms sweet spot) with synchronized
 * front & back page faces and soft paper sheen, preventing delays or freezes.
 */
export function PageTurnAnimation({
  turnState,
  ceremonies,
  mainWedding,
  onTurnComplete,
}) {
  if (!turnState) return null

  const { fromIndex, toIndex, direction } = turnState
  const isForward = direction >= 0

  const fromCeremony = ceremonies[fromIndex]
  const toCeremony = ceremonies[toIndex]
  if (!fromCeremony || !toCeremony) return null

  return (
    <motion.div
      key={`leaf-${fromIndex}-${toIndex}-${direction}`}
      initial={{ rotateY: 0 }}
      animate={{ rotateY: isForward ? -180 : 180 }}
      transition={{ duration: 0.72, ease: [0.25, 0.85, 0.35, 1] }}
      onAnimationComplete={onTurnComplete}
      style={{
        transformOrigin: isForward ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
      }}
      className={`pointer-events-none absolute inset-y-0 z-40 w-[calc(50%-14px)] will-change-transform sm:w-[calc(50%-18px)] ${isForward ? 'left-[calc(50%+14px)] sm:left-[calc(50%+18px)]' : 'left-0'
        }`}
    >
      {/* FRONT FACE (Visible 0deg -> 90deg) */}
      <div
        style={{ backfaceVisibility: 'hidden' }}
        className={`absolute inset-0 overflow-hidden border border-[#98713B]/60 shadow-[0_14px_32px_rgba(59,26,36,0.16)] ${isForward
          ? 'album-paper-right rounded-r-2xl'
          : 'album-paper-left rounded-l-2xl'
          }`}
      >
        <div aria-hidden="true" className="album-paper-grain pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 opacity-25 ${isForward
            ? 'bg-gradient-to-r from-[#59404F]/22 via-[#FFFDF8]/25 to-[#80603C]/18'
            : 'bg-gradient-to-l from-[#59404F]/22 via-[#FFFDF8]/25 to-[#80603C]/18'
            }`}
        />

        {isForward ? (
          <AlbumPage
            ceremony={fromCeremony}
            chapterIndex={fromIndex}
            totalChapters={ceremonies.length}
            isStaticFace
          />
        ) : (
          <CeremonyChapter
            ceremony={fromCeremony}
            chapterIndex={fromIndex}
            totalChapters={ceremonies.length}
            mainWedding={mainWedding}
            animateText={false}
            isStaticFace
          />
        )}
      </div>

      {/* BACK FACE (Revealed 90deg -> 180deg) */}
      <div
        style={{
          backfaceVisibility: 'hidden',
          transform: 'rotateY(180deg)',
        }}
        className={`absolute inset-0 overflow-hidden border border-[#98713B]/60 shadow-[0_14px_32px_rgba(59,26,36,0.16)] ${isForward
          ? 'album-paper-left rounded-l-2xl'
          : 'album-paper-right rounded-r-2xl'
          }`}
      >
        <div aria-hidden="true" className="album-paper-grain pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 opacity-15 ${isForward
            ? 'bg-gradient-to-l from-[#59404F]/18 via-transparent to-[#FFFDF8]/20'
            : 'bg-gradient-to-r from-[#59404F]/18 via-transparent to-[#FFFDF8]/20'
            }`}
        />

        {isForward ? (
          <CeremonyChapter
            ceremony={toCeremony}
            chapterIndex={toIndex}
            totalChapters={ceremonies.length}
            mainWedding={mainWedding}
            animateText={false}
            isStaticFace
          />
        ) : (
          <AlbumPage
            ceremony={toCeremony}
            chapterIndex={toIndex}
            totalChapters={ceremonies.length}
            isStaticFace
          />
        )}
      </div>
    </motion.div>
  )
}
