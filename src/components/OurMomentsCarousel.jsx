import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, animate, useMotionValue, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { Camera, ChevronLeft, ChevronRight, Hand, Maximize2, Sparkles, X } from 'lucide-react'
import { useWeddingConfig } from '../context/WeddingCustomizationContext'

/**
 * Persistent Pre-Mounted Album Leaf Page:
 * Stays mounted inside the GPU card stack so 3D turns never unmount/re-decode
 * photos mid-flip on mobile Safari or Android Chrome.
 */
function AlbumLeafPage({
  moment,
  monogram,
  totalCount,
  pageIdx,
  activeIdx,
  showAllLeaves,
  imgRefCallback,
  onNext,
  onPrev,
  onOpenLightbox,
  interactive = true,
}) {
  const isTurned = !showAllLeaves || pageIdx < activeIdx
  const isActive = showAllLeaves && pageIdx === activeIdx
  const isLastPage = pageIdx === totalCount - 1

  const panOffset = useMotionValue(0)
  const panRotateY = useTransform(panOffset, [-180, 0, 120], [-44, 0, 8])
  const panRotateZ = useTransform(panOffset, [-180, 0, 120], [-1.6, 0, 0.4])
  const creaseOpacity = useTransform(panOffset, [-180, 0, 120], [0.42, 0.08, 0.18])
  const sheenOpacity = useTransform(panOffset, [-180, 0, 120], [0.5, 0, 0.2])

  const handlePan = (_, info) => {
    if (!interactive || !isActive) return
    panOffset.set(Math.max(-180, Math.min(120, info.offset.x)))
  }

  const handlePanEnd = (_, info) => {
    if (!interactive || !isActive) return
    if (info.offset.x < -42 || info.velocity.x < -240) {
      panOffset.set(0)
      onNext()
      return
    }
    if (info.offset.x > 42 || info.velocity.x > 240) {
      panOffset.set(0)
      onPrev()
      return
    }
    animate(panOffset, 0, { type: 'spring', stiffness: 320, damping: 28 })
  }

  // Pages to the right stack top-down (active page on top); turned pages sit left & hidden
  const zIndex = isTurned ? 20 + pageIdx : 18 - (pageIdx - activeIdx)

  return (
    <div
      aria-hidden={!isActive}
      style={{
        transformOrigin: 'left center',
        transformStyle: 'preserve-3d',
        transform: isTurned ? 'rotateY(-166deg) rotateZ(-1.4deg)' : 'rotateY(0deg) rotateZ(0deg)',
        opacity: isTurned ? 0 : 1,
        zIndex,
        transition: isTurned
          ? 'transform 580ms cubic-bezier(0.28, 0.84, 0.32, 1), opacity 260ms ease-out 240ms'
          : 'transform 580ms cubic-bezier(0.28, 0.84, 0.32, 1), opacity 220ms ease-out 0ms',
        pointerEvents: isActive && interactive ? 'auto' : 'none',
      }}
      className={`absolute inset-0 will-change-transform ${isActive && interactive ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
    >
      {/* Inner Anchored-Spine Curl Wrapper (Swipe curls active page corner cleanly without detaching spine) */}
      <motion.div
        onPan={handlePan}
        onPanEnd={handlePanEnd}
        style={{
          rotateY: isActive ? panRotateY : 0,
          rotateZ: isActive ? panRotateZ : 0,
          transformOrigin: 'left center',
          transformStyle: 'preserve-3d',
        }}
        className="relative h-full w-full touch-pan-y select-none"
      >
        {/* ═══ FRONT PAPER FACE (Photo Folio Leaf) ═══ */}
        <div
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
          className="absolute inset-0 flex flex-col rounded-r-xl rounded-l-xs border border-[#C6A169]/80 bg-gradient-to-b from-[#FFFDF8] via-[#FAF2E3] to-[#F3E4CA] p-3.5 pb-4 shadow-[0_10px_24px_rgba(70,32,43,0.16)] sm:p-5"
        >
          {/* Left Spine Book Gutter Crease & Dynamic Turn Shadow */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: creaseOpacity }}
            className="pointer-events-none absolute inset-y-0 left-0 w-10 rounded-l-xs bg-gradient-to-r from-[#4A2530]/60 via-[#713B48]/20 to-transparent"
          />

          {/* Metallic Paper Bend Sheen During Swipe Curl */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: sheenOpacity }}
            className="pointer-events-none absolute inset-0 rounded-r-xl bg-gradient-to-l from-[#FFFDF8]/75 via-transparent to-[#98713B]/18"
          />

          {/* Gold Hairline Rule Inside Cream Album Leaf */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-r-lg border border-[#C6A169]/45"
          />

          {/* Album Page Header */}
          <div className="relative z-10 mb-2 flex items-center justify-between px-1 text-[9px] font-semibold tracking-[0.22em] text-[#98713B] uppercase">
            <span>Memory Folio</span>
            <span>
              Page {String(pageIdx + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </span>
          </div>

          {/* Vintage Gold Photo-Corner Mounted Photograph */}
          <div className="relative flex-1 overflow-hidden rounded-lg border-2 border-[#C6A169]/75 bg-[#EFE4D3] p-1 shadow-sm">
            <span aria-hidden="true" className="pointer-events-none absolute left-1 top-1 z-10 h-3 w-3 border-l-2 border-t-2 border-[#98713B]" />
            <span aria-hidden="true" className="pointer-events-none absolute right-1 top-1 z-10 h-3 w-3 border-r-2 border-t-2 border-[#98713B]" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-1 left-1 z-10 h-3 w-3 border-b-2 border-l-2 border-[#98713B]" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-1 right-1 z-10 h-3 w-3 border-b-2 border-r-2 border-[#98713B]" />

            <img
              ref={imgRefCallback}
              src={moment.src}
              srcSet={moment.srcSet}
              sizes="(max-width: 640px) 320px, 520px"
              alt={moment.caption}
              width={800}
              height={1200}
              loading="eager"
              decoding="async"
              draggable={false}
              style={{ objectPosition: moment.objectPosition || '50% 35%' }}
              className="h-full w-full rounded-sm object-cover"
            />

            {interactive && isActive && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onOpenLightbox()
                }}
                aria-label="Open full photo"
                className="absolute right-2.5 top-2.5 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#C6A169]/85 bg-[#FFFDF8]/95 text-[#3D3029] shadow-sm transition hover:scale-110 active:scale-95"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Caption & Curled Page-Turn Corner Tab */}
          <div className="relative z-10 mt-3 flex items-center justify-between gap-2 pr-9 pl-1">
            <p className="font-script text-2xl leading-tight text-[#713B48] sm:text-3xl">
              {moment.caption}
            </p>
            <span className="shrink-0 whitespace-nowrap text-[9px] font-semibold tracking-[0.18em] text-[#98713B] uppercase">
              {isLastPage ? 'Close →' : 'Turn →'}
            </span>
          </div>

          {/* Tactile Animated Folded Bottom-Right Page Peel Corner */}
          {interactive && isActive && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onNext()
              }}
              aria-label={isLastPage ? 'Turn last page to close album' : 'Turn to next album page'}
              title={isLastPage ? 'Turn last page & close album' : 'Turn page'}
              className="group/peel absolute bottom-0 right-0 z-20 h-12 w-12 cursor-pointer overflow-hidden rounded-br-xl focus:outline-none"
            >
              {/* Soft Shadow Underneath Curled Paper Flap */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-9 w-9 bg-[#59404F]/22 transition-all duration-300 group-hover/peel:h-11 group-hover/peel:w-11"
                style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}
              />
              {/* Lifting Cream-Gold Curled Corner Flap */}
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 h-8 w-8 bg-gradient-to-tl from-[#D5B582] via-[#FAF2E3] to-[#FFFDF8] shadow-[-3px_-3px_10px_rgba(89,64,79,0.28)] transition-all duration-300 group-hover/peel:h-10 group-hover/peel:w-10"
                style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
              />
            </button>
          )}
        </div>

        {/* ═══ REVERSE PAPER BACK FACE (Visible as Page Sweeps Past 90deg) ═══ */}
        <div
          aria-hidden="true"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center rounded-l-xl rounded-r-xs border border-[#C6A169]/75 bg-gradient-to-bl from-[#FAF2E3] via-[#F4E6CD] to-[#EAD5B1] p-6 text-center shadow-[inset_-12px_0_24px_rgba(89,64,79,0.18)]"
        >
          <div className="pointer-events-none absolute inset-3 rounded-l-lg border border-dashed border-[#98713B]/45" />
          <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-[#C6A169]/75 bg-[#FFFDF8]/65 shadow-inner">
            <span className="font-script text-3xl leading-none text-[#713B48]">{monogram}</span>
          </div>
          <p className="mt-3 text-[9px] font-semibold tracking-[0.26em] text-[#98713B]/80 uppercase">
            Memory Leaf {String(pageIdx + 1).padStart(2, '0')}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export function OurMomentsCarousel() {
  const { config } = useWeddingConfig()
  const moments = config.moments
  const [albumMode, setAlbumMode] = useState('closed') // 'closed' | 'opening' | 'open' | 'closing'
  const [idx, setIdx] = useState(0)
  const [showLeaf, setShowLeaf] = useState(true)
  const [lightbox, setLightbox] = useState(false)

  const coverRef = useRef(null)
  const claspRef = useRef(null)
  const flyleafRef = useRef(null)
  const activeTlRef = useRef(null)
  const imgRefs = useRef({})

  const activeMoment = moments[idx] || moments[0]

  // Pre-decode all album images on mount so page turns have zero blank flash on mobile
  useEffect(() => {
    Object.values(imgRefs.current).forEach((el) => {
      if (el && typeof el.decode === 'function') {
        el.decode().catch(() => { /* ignore decode errors */ })
      }
    })
  }, [moments])

  useEffect(() => {
    return () => {
      activeTlRef.current?.kill()
    }
  }, [])

  // Close album either by turning the opening flyleaf back over Page 01 or turning off the final page
  const closeAlbumSequence = useCallback(
    ({ fromFirstPage = false } = {}) => {
      if (albumMode !== 'open') return

      const reducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches

      if (reducedMotion) {
        if (flyleafRef.current) gsap.set(flyleafRef.current, { rotateY: 0, opacity: 1 })
        if (coverRef.current) gsap.set(coverRef.current, { rotateY: 0, opacity: 1, pointerEvents: 'auto' })
        if (claspRef.current) gsap.set(claspRef.current, { x: 0, rotateY: 0, scale: 1, opacity: 1 })
        setIdx(0)
        setShowLeaf(true)
        setAlbumMode('closed')
        return
      }

      if (!fromFirstPage) {
        setShowLeaf(false)
      }
      setAlbumMode('closing')
      activeTlRef.current?.kill()

      const tl = gsap.timeline({
        onComplete: () => {
          if (flyleafRef.current) gsap.set(flyleafRef.current, { rotateY: 0, opacity: 1 })
          if (coverRef.current) gsap.set(coverRef.current, { rotateY: 0, opacity: 1, pointerEvents: 'auto' })
          if (claspRef.current) gsap.set(claspRef.current, { x: 0, rotateY: 0, scale: 1, opacity: 1 })
          setIdx(0)
          setShowLeaf(true)
          setAlbumMode('closed')
        },
      })

      if (fromFirstPage && flyleafRef.current) {
        tl.fromTo(
          flyleafRef.current,
          { rotateY: -158, opacity: 0 },
          { rotateY: 0, opacity: 1, duration: 0.5, ease: 'power3.inOut' },
          0
        )
      }

      if (coverRef.current) {
        tl.fromTo(
          coverRef.current,
          { rotateY: -156, opacity: 0 },
          { rotateY: 0, opacity: 1, duration: 0.58, ease: 'power3.inOut' },
          fromFirstPage ? 0.3 : 0.34
        )
      }

      if (claspRef.current) {
        tl.fromTo(
          claspRef.current,
          { x: 46, rotateY: 32, scale: 0.9, opacity: 0 },
          { x: 0, rotateY: 0, scale: 1, opacity: 1, duration: 0.28, ease: 'back.out(1.6)' },
          fromFirstPage ? 0.78 : 0.82
        )
      }

      activeTlRef.current = tl
    },
    [albumMode]
  )

  const prev = useCallback(() => {
    if (albumMode !== 'open') return
    if (lightbox) {
      setIdx((i) => (i - 1 + moments.length) % moments.length)
      return
    }
    if (idx <= 0) {
      closeAlbumSequence({ fromFirstPage: true })
      return
    }
    setShowLeaf(true)
    setIdx((i) => i - 1)
  }, [albumMode, idx, lightbox, moments.length, closeAlbumSequence])

  const next = useCallback(() => {
    if (albumMode !== 'open') return
    if (lightbox) {
      setIdx((i) => (i + 1) % moments.length)
      return
    }
    if (idx >= moments.length - 1) {
      closeAlbumSequence({ fromFirstPage: false })
      return
    }
    setShowLeaf(true)
    setIdx((i) => i + 1)
  }, [albumMode, idx, lightbox, moments.length, closeAlbumSequence])

  const handleAlbumSwipeEnd = (_, info) => {
    if (info.offset.x < -45 || info.velocity.x < -250) {
      next()
    } else if (info.offset.x > 45 || info.velocity.x > 250) {
      prev()
    }
  }

  // Unified Single-Book Sequence:
  // 1) Brass clasp unbuckles -> 2) Velvet cover swings open ->
  // 3) Opening title flyleaf turns away to reveal pre-mounted Photograph Page 01!
  const handleOpenAlbum = useCallback(() => {
    if (albumMode !== 'closed') return

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      if (claspRef.current) gsap.set(claspRef.current, { opacity: 0 })
      if (coverRef.current) gsap.set(coverRef.current, { opacity: 0, pointerEvents: 'none' })
      if (flyleafRef.current) gsap.set(flyleafRef.current, { opacity: 0, pointerEvents: 'none' })
      setIdx(0)
      setShowLeaf(true)
      setAlbumMode('open')
      return
    }

    setIdx(0)
    setShowLeaf(true)
    setAlbumMode('opening')
    activeTlRef.current?.kill()

    const tl = gsap.timeline({
      onComplete: () => {
        if (coverRef.current) gsap.set(coverRef.current, { pointerEvents: 'none', opacity: 0 })
        if (flyleafRef.current) gsap.set(flyleafRef.current, { pointerEvents: 'none', opacity: 0 })
        setAlbumMode('open')
      },
    })

    if (claspRef.current) {
      tl.to(claspRef.current, { scale: 0.9, duration: 0.12, ease: 'power2.out' }, 0).to(
        claspRef.current,
        { x: 46, rotateY: 32, scale: 1.04, opacity: 0, duration: 0.24, ease: 'power2.in' },
        0.1
      )
    }

    if (coverRef.current) {
      tl.set(coverRef.current, { pointerEvents: 'none' }, 0).to(
        coverRef.current,
        {
          rotateY: -156,
          opacity: 0,
          duration: 0.64,
          ease: 'power3.inOut',
        },
        0.18
      )
    }

    if (flyleafRef.current) {
      tl.set(flyleafRef.current, { pointerEvents: 'none' }, 0).to(
        flyleafRef.current,
        {
          rotateY: -158,
          opacity: 0,
          duration: 0.62,
          ease: 'power3.inOut',
        },
        0.72
      )
    }

    activeTlRef.current = tl
  }, [albumMode])

  // Keyboard navigation & body scroll lock inside fullscreen lightbox
  useEffect(() => {
    if (!lightbox) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightbox(false)
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightbox, prev, next])

  const isInteractiveOpen = albumMode === 'open'

  const lightboxNode = (
    <AnimatePresence>
      {lightbox && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Full photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setLightbox(false)}
          className="fixed inset-0 z-[220] flex items-center justify-center overscroll-contain bg-[#3B2632]/94 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))]"
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            aria-label="Close"
            className="absolute right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E9C77B] bg-[#FFFDF8] text-[#3D3029] shadow-md active:scale-95"
          >
            <X className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label="Previous photo"
            className="mr-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E9C77B] bg-[#FFFDF8] text-[#3D3029] shadow-md active:scale-95 sm:mr-3 sm:h-10 sm:w-10"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>

          <motion.img
            key={activeMoment.id}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={handleAlbumSwipeEnd}
            src={activeMoment.src}
            alt={activeMoment.caption}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[82dvh] max-w-[calc(100vw-7.5rem)] cursor-grab rounded-2xl border-2 border-[#E9C77B] object-contain shadow-2xl sm:max-w-[74vw]"
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label="Next photo"
            className="ml-2 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E9C77B] bg-[#FFFDF8] text-[#3D3029] shadow-md active:scale-95 sm:ml-3 sm:h-10 sm:w-10"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )

  return (
    <section
      id="moments"
      className="relative overflow-hidden bg-transparent px-4 py-16 text-center sm:px-6 sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto w-full max-w-5xl overflow-hidden rounded-[36px] border-2 border-[#C4994E] bg-gradient-to-b from-[#FFFDF8] via-[#FAF1DF] to-[#F2E2C5] px-3 py-12 text-[#4E3412] shadow-[0_24px_60px_rgba(139,97,35,0.16)] sm:px-10 sm:py-16"
      >
        {/* Inner Champagne Gold Hairline Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[28px] border border-[#C6A169]/55"
        />

        {/* 4 Corner Royal Diamond Jewels */}
        {['left-5 top-5', 'right-5 top-5', 'left-5 bottom-5', 'right-5 bottom-5'].map((pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`pointer-events-none absolute ${pos} z-10 h-2.5 w-2.5 rotate-45 border border-[#98713B] bg-[#FBF6F0]`}
          />
        ))}

        {/* Top-Left & Bottom-Right Transparent Watercolor Ivory Roses */}
        <img
          src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
          srcSet={`${import.meta.env.BASE_URL}images/watercolor-rose-corner-sm.webp 480w, ${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp 900w`}
          sizes="(max-width: 640px) 224px, 320px"
          width={900}
          height={900}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute left-1 top-1 z-[5] h-56 w-56 object-contain object-left-top sm:left-3 sm:top-3 sm:h-76 sm:w-76"
        />
        <img
          src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
          srcSet={`${import.meta.env.BASE_URL}images/watercolor-rose-corner-sm.webp 480w, ${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp 900w`}
          sizes="(max-width: 640px) 224px, 320px"
          width={900}
          height={900}
          alt=""
          loading="lazy"
          decoding="async"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 right-1 z-[5] h-56 w-56 rotate-180 object-contain object-left-top sm:bottom-3 sm:right-3 sm:h-76 sm:w-76"
        />

        <div className="relative z-10">
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.34em] text-[#98713B] uppercase">
            <Sparkles className="h-3 w-3 text-[#C6A169]" />
            Captured With Love
          </p>
          <h2 className="mt-1 font-script text-5xl text-[#3D3029] sm:text-6xl">
            Our Moments
          </h2>

          <p className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-medium tracking-[0.2em] text-[#7A6B62] uppercase">
            {isInteractiveOpen ? (
              <>
                <Hand className="h-3 w-3 text-[#B69054]" />
                Swipe photo or tap curled corner ({String(idx + 1).padStart(2, '0')} / {String(moments.length).padStart(2, '0')})
              </>
            ) : albumMode === 'opening' ? (
              'Opening album & turning to first memory...'
            ) : albumMode === 'closing' ? (
              'Closing album cover...'
            ) : (
              'Tap album to open & turn through our photographs'
            )}
          </p>

          {/* ═══ UNIFIED PHYSICAL PHOTO ALBUM (Pre-Mounted Persistent Deck) ═══ */}
          <div className="relative mx-auto mt-7 flex items-center justify-center gap-2 sm:gap-5">
            {/* Left Page-Turn Arrow */}
            <button
              type="button"
              onClick={prev}
              aria-label="Turn to previous album page"
              className={`z-30 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C6A169] bg-[#FFFDF8] text-[#4A3D36] shadow-md transition sm:flex ${isInteractiveOpen
                ? 'cursor-pointer opacity-100 hover:scale-110 hover:border-[#98713B]'
                : 'pointer-events-none opacity-0'
                }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {/* Shared Bound Velvet Album Body */}
            <div
              style={{ perspective: '1700px' }}
              className="relative w-full max-w-[calc(100%-1rem)] rounded-r-[26px] rounded-l-lg border-2 border-[#C49A58] bg-gradient-to-br from-[#713B48] via-[#592C38] to-[#46202B] p-3 pl-5 shadow-[0_26px_58px_rgba(70,32,43,0.34)] sm:max-w-[540px] sm:p-4 sm:pl-7 md:max-w-[600px]"
            >
              {/* Left Stitched Velvet Spine Gutter */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-4 rounded-l-md border-r border-[#E9C77B]/40 bg-gradient-to-r from-[#34141D] via-[#562533] to-transparent sm:w-5"
              />

              {/* Stepped Foil Page Stack on Right Edge */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 -right-1.5 top-3 w-1.5 rounded-r-sm border-y border-r border-[#C6A169]/85 bg-[#FAF1DF]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 -right-3 top-5 w-1.5 rounded-r-sm border-y border-r border-[#C6A169]/60 bg-[#EFE1C6]"
              />

              {/* Cream Folio Stage Holding Persistent Pre-Mounted Photo Pages + Opening Flyleaf */}
              <div
                style={{ perspective: '1600px' }}
                className="relative h-[430px] w-full rounded-r-xl bg-[#EFE1C6] shadow-[inset_10px_0_18px_-10px_rgba(89,64,79,0.32)] sm:h-[520px] md:h-[560px]"
              >
                {/* Decorative Back Endpaper Revealed As Final Page Turns Off */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center rounded-r-xl border border-[#C6A169]/60 bg-gradient-to-br from-[#FBF4E5] via-[#F2E3C6] to-[#E6CFA5] p-6 text-center shadow-[inset_10px_0_18px_-10px_rgba(89,64,79,0.28)]"
                >
                  <div className="pointer-events-none absolute inset-3 rounded-r-lg border border-dashed border-[#98713B]/45" />
                  <p className="text-[9px] font-semibold tracking-[0.3em] text-[#98713B] uppercase">
                    End of Volume I
                  </p>
                  <p className="mt-2 font-script text-3xl text-[#713B48] sm:text-4xl">
                    {config.couple.monogram}
                  </p>
                </div>

                {/* Layer 1: All Photo Leaf Pages Stay Mounted & Pre-Decoded */}
                {moments.map((moment, pageIdx) => (
                  <AlbumLeafPage
                    key={moment.id}
                    moment={moment}
                    monogram={config.couple.monogram}
                    totalCount={moments.length}
                    pageIdx={pageIdx}
                    activeIdx={idx}
                    showAllLeaves={showLeaf}
                    imgRefCallback={(el) => {
                      if (el) imgRefs.current[moment.id] = el
                    }}
                    interactive={isInteractiveOpen}
                    onNext={next}
                    onPrev={prev}
                    onOpenLightbox={() => setLightbox(true)}
                  />
                ))}

                {/* Layer 2: Cream Opening Title Flyleaf */}
                <div
                  ref={flyleafRef}
                  aria-hidden="true"
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                  }}
                  className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center rounded-r-xl rounded-l-xs border border-[#C6A169]/80 bg-gradient-to-br from-[#FFFDF8] via-[#FAF1DF] to-[#EFE1C6] p-6 text-center shadow-[inset_10px_0_18px_-10px_rgba(89,64,79,0.28)]"
                >
                  <div className="pointer-events-none absolute inset-3 rounded-r-lg border border-dashed border-[#C6A169]/70" />
                  <Camera className="h-9 w-9 text-[#98713B]/75" />
                  <p className="mt-3 text-[9px] font-semibold tracking-[0.28em] text-[#98713B] uppercase">
                    Volume I &bull; {config.couple.monogram}
                  </p>
                  <h3 className="mt-1.5 font-script text-4xl text-[#713B48] sm:text-5xl">
                    Cherished Memories
                  </h3>
                  <div className="mx-auto my-3 h-px w-20 bg-gradient-to-r from-transparent via-[#C6A169] to-transparent" />
                  <p className="font-serif text-xs italic text-[#80603C] sm:text-sm">
                    {moments.length} Framed Photographs of Our Journey
                  </p>
                </div>
              </div>

              {/* Layer 3: Swinging 3D Velvet Hardcover Front Book Cover + Right Brass Clasp */}
              <div
                ref={coverRef}
                onClick={handleOpenAlbum}
                role="button"
                tabIndex={albumMode === 'closed' ? 0 : -1}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && albumMode === 'closed') {
                    e.preventDefault()
                    handleOpenAlbum()
                  }
                }}
                aria-label="Tap album cover to unlock and open wedding photo album"
                style={{
                  transformOrigin: 'left center',
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
                className={`group absolute inset-0 z-40 flex flex-col items-center justify-between overflow-visible rounded-r-[20px] rounded-l-md border-2 border-[#C49A58] bg-gradient-to-br from-[#713B48] via-[#5D2E3A] to-[#46202B] px-6 py-9 text-center text-[#FFFDF8] shadow-[14px_20px_38px_rgba(70,32,43,0.34)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9C77B] ${albumMode === 'closed' ? 'cursor-pointer' : 'pointer-events-none'
                  }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-5 rounded-l-md border-r border-[#E9C77B]/40 bg-gradient-to-r from-[#381620] via-[#562533] to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3.5 left-7 rounded-r-xl rounded-l-sm border border-[#E9C77B]/70"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-5 left-8.5 rounded-r-lg rounded-l-sm border border-[#E9C77B]/30"
                />

                <div className="relative z-10 pl-3">
                  <p className="text-[9px] font-semibold tracking-[0.3em] text-[#E9C77B] uppercase">
                    Royal Keepsake
                  </p>
                  <div className="mx-auto mt-2 h-px w-16 bg-gradient-to-r from-transparent via-[#E9C77B] to-transparent" />
                </div>

                <div className="relative z-10 flex flex-col items-center pl-3">
                  <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#E9C77B] bg-gradient-to-b from-[#FFFDF8] via-[#FAF1DF] to-[#EBD6AA] text-[#713B48] shadow-[0_10px_24px_rgba(32,12,18,0.45)] transition-transform duration-300 group-hover:scale-105 sm:h-34 sm:w-34">
                    <span className="font-script text-4xl leading-none sm:text-5xl">
                      {config.couple.monogram}
                    </span>
                    <span className="mt-1 text-[8px] font-semibold tracking-[0.22em] text-[#98713B] uppercase">
                      Album
                    </span>
                  </div>

                  <h3 className="mt-5 font-script text-5xl text-[#FFFDF8] sm:text-6xl">
                    Our Moments
                  </h3>
                  <p className="mt-1 font-serif text-sm italic text-[#F2DFC0]">
                    {moments.length} Treasured Frames
                  </p>
                </div>

                <div className="relative z-10 flex flex-col items-center gap-2 pl-3">
                  <p className="text-[9px] tracking-[0.24em] text-[#E9C77B]/90 uppercase">
                    {config.couple.groomName} &amp; {config.couple.brideName}
                  </p>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E9C77B]/55 bg-[#3A1620]/75 px-3.5 py-1 text-[8px] font-semibold tracking-[0.22em] text-[#FCE7A2] uppercase transition group-hover:border-[#E9C77B] group-hover:bg-[#491B28]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FCE7A2]" />
                    Tap Cover to Open
                  </span>
                </div>

                <div
                  ref={claspRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 top-1/2 z-20 flex h-12 w-14 -translate-y-1/2 items-center justify-center rounded-l-full border-y-2 border-l-2 border-[#E9C77B] bg-gradient-to-r from-[#8E6526] via-[#C49A58] to-[#E9C77B] shadow-lg transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  <span className="h-3 w-3 rotate-45 border border-[#46202B] bg-[#FFFDF8]" />
                </div>
              </div>
            </div>

            {/* Right Page-Turn Arrow */}
            <button
              type="button"
              onClick={next}
              aria-label="Turn to next album page"
              className={`z-30 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#C6A169] bg-[#FFFDF8] text-[#4A3D36] shadow-md transition sm:flex ${isInteractiveOpen
                ? 'cursor-pointer opacity-100 hover:scale-110 hover:border-[#98713B]'
                : 'pointer-events-none opacity-0'
                }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          {/* Mobile Page-Turn Arrows Row */}
          {isInteractiveOpen && (
            <div className="mt-5 flex items-center justify-center gap-4 sm:hidden">
              <button
                type="button"
                onClick={prev}
                aria-label="Turn to previous album page"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C6A169] bg-[#FFFDF8] text-[#4A3D36] shadow-md active:scale-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-[10px] font-semibold tracking-[0.2em] text-[#80603C] uppercase">
                {String(idx + 1).padStart(2, '0')} / {String(moments.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={next}
                aria-label="Turn to next album page"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C6A169] bg-[#FFFDF8] text-[#4A3D36] shadow-md active:scale-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </motion.div>

      {typeof document !== 'undefined' ? createPortal(lightboxNode, document.body) : null}
    </section>
  )
}
