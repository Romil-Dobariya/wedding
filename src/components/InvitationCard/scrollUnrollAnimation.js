import gsap from 'gsap'

/**
 * Fast, Snappy 3D Physical Scroll Unroll Timeline:
 * Opens smoothly in ~0.55s and triggers the inner invitation data reveal mid-unroll
 * so text and couple names appear quickly without lingering wait.
 */
export function playRoyalScrollOpen(refs, { reducedMotion = false, onRevealCard, onComplete } = {}) {
  const {
    stageWrap,
    closedRoll,
    ribbonV,
    ribbonHLeft,
    ribbonHRight,
    ribbonKnot,
    ctaWrap,
    topRod,
    topRodSheen,
    bottomRod,
    bottomRodSheen,
    unrollSheetWrap,
    unrollPaper,
    curlShadow,
    rollingLip,
    cardContainer,
  } = refs

  const tl = gsap.timeline({
    onComplete: () => onComplete?.(),
  })

  if (reducedMotion) {
    tl.to([ctaWrap, ribbonV, ribbonHLeft, ribbonHRight, ribbonKnot], {
      opacity: 0,
      duration: 0.12,
    })
      .set(closedRoll, { height: 0, opacity: 0, overflow: 'hidden' })
      .set(unrollSheetWrap, { height: 'auto', opacity: 1 })
      .call(() => onRevealCard?.())
      .fromTo(cardContainer, { opacity: 0 }, { opacity: 1, duration: 0.2 })
    return tl
  }

  let targetHeight = 640
  if (unrollSheetWrap) {
    const prevHeight = unrollSheetWrap.style.height
    unrollSheetWrap.style.height = 'auto'
    targetHeight = Math.max(560, unrollSheetWrap.scrollHeight)
    unrollSheetWrap.style.height = prevHeight || '0px'
  }

  tl
    // PHASE 1: Quick preparation — CTA fades & silk ribbons separate cleanly
    .to(ctaWrap, {
      opacity: 0,
      y: 10,
      duration: 0.16,
      ease: 'power2.inOut',
    })
    .to(
      [topRod, bottomRod],
      {
        filter: 'drop-shadow(0 12px 18px rgba(152, 113, 59, 0.42)) brightness(1.06)',
        duration: 0.18,
        ease: 'power2.out',
      },
      '<'
    )
    .to(
      [ribbonKnot, ribbonV],
      {
        scale: 0.85,
        opacity: 0,
        duration: 0.18,
        ease: 'power2.in',
      },
      '<'
    )
    .to(
      ribbonHLeft,
      {
        xPercent: -95,
        rotate: -7,
        opacity: 0,
        duration: 0.22,
        ease: 'power3.out',
      },
      '<'
    )
    .to(
      ribbonHRight,
      {
        xPercent: 95,
        rotate: 7,
        opacity: 0,
        duration: 0.22,
        ease: 'power3.out',
      },
      '<'
    )

    // PHASE 2: Fast Smooth 3D Unrolling (~0.55s)
    .to(
      stageWrap,
      {
        y: 0,
        duration: 0.14,
      },
      '-=0.14'
    )
    .to(
      closedRoll,
      {
        height: 0,
        opacity: 0,
        duration: 0.14,
        ease: 'power2.inOut',
      },
      '<'
    )
    .to(
      topRod,
      {
        rotateX: 16,
        y: -4,
        duration: 0.52,
        ease: 'power2.inOut',
      },
      '<'
    )
    .to(
      topRodSheen,
      {
        backgroundPositionY: '72px',
        duration: 0.55,
        ease: 'power2.inOut',
      },
      '<'
    )
    .to(
      bottomRod,
      {
        rotateX: -24,
        y: 4,
        duration: 0.55,
        ease: 'power2.inOut',
      },
      '<'
    )
    .to(
      bottomRodSheen,
      {
        backgroundPositionY: '-144px',
        duration: 0.55,
        ease: 'power2.inOut',
      },
      '<'
    )
    .fromTo(
      unrollSheetWrap,
      { height: 0, opacity: 0.95 },
      {
        height: targetHeight,
        opacity: 1,
        duration: 0.55,
        ease: 'power2.inOut',
      },
      '<'
    )
    .set(unrollSheetWrap, { height: 'auto' })
    .fromTo(
      unrollPaper,
      { rotateX: -10, scaleY: 0.96, transformOrigin: 'top center' },
      {
        rotateX: 0,
        scaleY: 1,
        duration: 0.52,
        ease: 'power2.out',
      },
      '<'
    )
    .fromTo(
      curlShadow,
      { opacity: 0.72, yPercent: -16 },
      {
        opacity: 0,
        yPercent: 26,
        duration: 0.5,
        ease: 'power2.out',
      },
      '<'
    )
    .fromTo(
      rollingLip,
      { opacity: 0.9, scaleY: 1 },
      {
        opacity: 0,
        scaleY: 0.35,
        duration: 0.28,
        ease: 'power2.out',
      },
      '-=0.24'
    )

    // PHASE 3: Start data reveal early (-0.34s overlap) while scroll finishes settling
    .call(() => onRevealCard?.(), null, '-=0.34')
    .to(
      cardContainer,
      {
        opacity: 1,
        y: 0,
        duration: 0.25,
        ease: 'power2.out',
      },
      '<'
    )

  return tl
}

/**
 * Fast smooth rewind rolling parchment closed (~0.52s).
 */
export function playRoyalScrollRewind(refs, { reducedMotion = false, onCardHidden, onComplete } = {}) {
  const {
    closedRoll,
    ribbonV,
    ribbonHLeft,
    ribbonHRight,
    ribbonKnot,
    ctaWrap,
    topRod,
    topRodSheen,
    bottomRod,
    bottomRodSheen,
    unrollSheetWrap,
    unrollPaper,
    rollingLip,
    cardContainer,
  } = refs

  const tl = gsap.timeline({
    onComplete: () => onComplete?.(),
  })

  if (reducedMotion) {
    tl.to(cardContainer, { opacity: 0, duration: 0.12 })
      .call(() => onCardHidden?.())
      .set(unrollSheetWrap, { height: 0, opacity: 0 })
      .set(closedRoll, { height: 'auto', opacity: 1 })
      .to([ribbonV, ribbonHLeft, ribbonHRight, ribbonKnot, ctaWrap], {
        opacity: 1,
        xPercent: 0,
        rotate: 0,
        scale: 1,
        scaleY: 1,
        y: 0,
        duration: 0.18,
      })
    return tl
  }

  if (unrollSheetWrap) {
    gsap.set(unrollSheetWrap, { height: unrollSheetWrap.offsetHeight })
  }

  tl.to(cardContainer, {
    opacity: 0.25,
    y: 6,
    duration: 0.16,
    ease: 'power2.in',
  })
    .call(() => onCardHidden?.())
    .to(
      rollingLip,
      {
        opacity: 0.85,
        scaleY: 1,
        duration: 0.16,
        ease: 'power2.out',
      },
      '<'
    )
    .to(unrollSheetWrap, {
      height: 0,
      opacity: 0.9,
      duration: 0.5,
      ease: 'power2.inOut',
    })
    .to(
      unrollPaper,
      {
        rotateX: -10,
        scaleY: 0.95,
        duration: 0.48,
        ease: 'power2.in',
      },
      '<'
    )
    .to(
      topRod,
      {
        rotateX: 0,
        y: 0,
        filter: 'drop-shadow(0 8px 14px rgba(78, 52, 18, 0.24)) brightness(1)',
        duration: 0.45,
        ease: 'power2.inOut',
      },
      '<'
    )
    .to(
      topRodSheen,
      {
        backgroundPositionY: '0px',
        duration: 0.45,
        ease: 'power2.inOut',
      },
      '<'
    )
    .to(
      bottomRod,
      {
        rotateX: 0,
        y: 0,
        filter: 'drop-shadow(0 8px 14px rgba(78, 52, 18, 0.24)) brightness(1)',
        duration: 0.48,
        ease: 'power2.inOut',
      },
      '<'
    )
    .to(
      bottomRodSheen,
      {
        backgroundPositionY: '0px',
        duration: 0.48,
        ease: 'power2.inOut',
      },
      '<'
    )
    .set(unrollSheetWrap, { opacity: 0 })
    .fromTo(
      closedRoll,
      { height: 0, opacity: 0 },
      {
        height: 'auto',
        opacity: 1,
        duration: 0.18,
        ease: 'power2.out',
      },
      '-=0.14'
    )
    .to(
      [ribbonHLeft, ribbonHRight],
      {
        xPercent: 0,
        rotate: 0,
        opacity: 1,
        duration: 0.22,
        ease: 'power3.out',
      },
      '-=0.08'
    )
    .to(
      [ribbonV, ribbonKnot, ctaWrap],
      {
        scale: 1,
        scaleY: 1,
        opacity: 1,
        y: 0,
        duration: 0.2,
        ease: 'power2.out',
      },
      '-=0.1'
    )

  return tl
}
