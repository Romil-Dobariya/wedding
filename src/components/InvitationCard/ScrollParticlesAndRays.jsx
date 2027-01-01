import { useEffect, useRef } from 'react'

/**
 * Lightweight HTML5 Canvas golden dust particles + warm ambient rays
 * scoped cleanly behind the rolled royal scroll.
 */
export function ScrollParticlesAndRays({ active = true }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !active) return undefined

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = 0
    let height = 0
    let rafId = null
    let isVisible = true

    const makeGlowSprite = (colorCenter) => {
      const sprite = document.createElement('canvas')
      sprite.width = 24
      sprite.height = 24
      const sCtx = sprite.getContext('2d')
      if (sCtx) {
        const g = sCtx.createRadialGradient(12, 12, 0, 12, 12, 12)
        g.addColorStop(0, colorCenter)
        g.addColorStop(1, 'rgba(255, 248, 232, 0)')
        sCtx.fillStyle = g
        sCtx.fillRect(0, 0, 24, 24)
      }
      return sprite
    }

    const goldSprite = makeGlowSprite('rgba(196, 154, 88, 0.72)')
    const roseSprite = makeGlowSprite('rgba(216, 180, 176, 0.75)')

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const count = width < 520 ? 10 : 16
    const motes = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 7,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -(0.14 + Math.random() * 0.28),
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.02,
      sprite: i % 4 === 0 ? roseSprite : goldSprite,
    }))

    const draw = () => {
      rafId = null
      if (!isVisible || document.visibilityState === 'hidden') return

      ctx.clearRect(0, 0, width, height)
      for (const m of motes) {
        if (!reducedMotion) {
          m.x += m.vx + Math.sin(m.phase) * 0.14
          m.y += m.vy
          m.phase += m.speed
          if (m.y < -12) {
            m.y = height + 12
            m.x = Math.random() * width
          }
          if (m.x < -12) m.x = width + 12
          if (m.x > width + 12) m.x = -12
        }

        const alpha = 0.35 + Math.sin(m.phase) * 0.35
        ctx.globalAlpha = Math.max(0.15, alpha)
        ctx.drawImage(m.sprite, m.x - m.size / 2, m.y - m.size / 2, m.size, m.size)
      }
      ctx.globalAlpha = 1

      if (!reducedMotion && isVisible) {
        rafId = requestAnimationFrame(draw)
      }
    }

    let io
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          const nextVis = Boolean(entries[0]?.isIntersecting)
          if (nextVis !== isVisible) {
            isVisible = nextVis
            if (isVisible && rafId === null) draw()
            if (!isVisible && rafId !== null) {
              cancelAnimationFrame(rafId)
              rafId = null
            }
          }
        },
        { threshold: 0.01 }
      )
      io.observe(canvas)
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible' && isVisible && rafId === null) {
        draw()
      } else if (document.visibilityState === 'hidden' && rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)

    draw()

    return () => {
      io?.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (rafId !== null) cancelAnimationFrame(rafId)
    }
  }, [active])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle diagonal soft golden light rays behind scroll */}
      <div
        style={{
          background:
            'conic-gradient(from 195deg at 50% 28%, transparent 0deg, rgba(214, 177, 112, 0.13) 26deg, transparent 58deg, rgba(251, 248, 239, 0.36) 92deg, transparent 132deg)',
        }}
        className="absolute inset-0 opacity-80"
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  )
}
