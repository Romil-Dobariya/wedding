import { memo } from 'react'
import { CEREMONY_JOURNEY_THEMES } from './weddingCeremoniesData'

const HALDI_PETALS = [
  { id: 'hp1', left: '9%', top: '18%', color: '#F5C953', size: 12, delay: '0s', mobile: true },
  { id: 'hp2', left: '88%', top: '24%', color: '#F9DB7A', size: 10, delay: '1.4s', mobile: true },
  { id: 'hp3', left: '14%', top: '78%', color: '#E8B842', size: 11, delay: '2.2s', mobile: false },
  { id: 'hp4', left: '84%', top: '76%', color: '#F5C953', size: 10, delay: '0.8s', mobile: false },
]

const FAIRY_LIGHTS = [
  { id: 'fl1', left: '10%', top: '20%', size: 7, delay: '0s', mobile: true },
  { id: 'fl2', left: '22%', top: '12%', size: 5, delay: '0.9s', mobile: false },
  { id: 'fl3', left: '82%', top: '14%', size: 6, delay: '0.4s', mobile: true },
  { id: 'fl4', left: '91%', top: '28%', size: 5, delay: '1.3s', mobile: false },
  { id: 'fl5', left: '15%', top: '82%', size: 6, delay: '1.8s', mobile: false },
  { id: 'fl6', left: '86%', top: '80%', size: 7, delay: '0.6s', mobile: true },
]

const THEME_ENTRIES = Object.entries(CEREMONY_JOURNEY_THEMES)

/**
 * Lightweight Adaptive Atmosphere Backdrop:
 * Pre-mounts each ceremony's gradient layer and crossfades via pure GPU opacity
 * instead of repainting radial gradients on the main thread.
 */
export const CeremonyBackground = memo(function CeremonyBackground({ ceremonyId = 'haldi' }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* GPU-Only Opacity Crossfade Background Layers */}
      {THEME_ENTRIES.map(([id, item]) => (
        <div
          key={id}
          style={{ background: item.atmosphereBg }}
          className={`absolute inset-0 transition-opacity duration-500 ease-out ${
            ceremonyId === id ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      {/* Delicate Watercolor Corner Roses */}
      <img
        src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
        srcSet={`${import.meta.env.BASE_URL}images/watercolor-rose-corner-sm.webp 480w, ${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp 900w`}
        sizes="(max-width: 640px) 160px, 224px"
        width={900}
        height={900}
        alt=""
        loading="lazy"
        decoding="async"
        className="journey-leaf-sway absolute -left-3 -top-3 h-36 w-36 object-contain object-left-top opacity-70 sm:left-1 sm:top-1 sm:h-52 sm:w-52"
      />
      <img
        src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
        srcSet={`${import.meta.env.BASE_URL}images/watercolor-rose-corner-sm.webp 480w, ${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp 900w`}
        sizes="(max-width: 640px) 160px, 224px"
        width={900}
        height={900}
        alt=""
        loading="lazy"
        decoding="async"
        className="journey-leaf-sway absolute -bottom-3 -right-3 h-36 w-36 rotate-180 object-contain object-left-top opacity-70 sm:bottom-1 sm:right-1 sm:h-52 sm:w-52"
        style={{ animationDelay: '-2.5s' }}
      />

      {/* Subtle Ceremony Motifs (smooth CSS opacity toggles) */}
      <div className={`transition-opacity duration-300 ${ceremonyId === 'haldi' ? 'opacity-100' : 'opacity-0'}`}>
        {HALDI_PETALS.map((p) => (
          <span
            key={p.id}
            style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: p.delay }}
            className={`journey-petal absolute ${p.mobile ? 'block' : 'hidden sm:block'}`}
          >
            <svg viewBox="0 0 24 18" className="h-full w-full" fill="none">
              <path d="M2 10 C6 2, 17 1, 22 7 C19 14, 9 17, 2 10 Z" fill={p.color} fillOpacity="0.72" />
            </svg>
          </span>
        ))}
      </div>

      <div className={`transition-opacity duration-300 ${ceremonyId === 'mehendi' ? 'opacity-45' : 'opacity-0'}`}>
        <svg viewBox="0 0 200 200" fill="none" className="absolute right-6 top-6 h-28 w-28 sm:right-10 sm:top-10 sm:h-36 sm:w-36">
          <path
            d="M100 20 C122 54, 122 86, 100 100 C78 86, 78 54, 100 20 Z M180 100 C146 122, 114 122, 100 100 C114 78, 146 78, 180 100 Z M100 180 C78 146, 78 114, 100 100 C122 114, 122 146, 100 180 Z M20 100 C54 78, 86 78, 100 100 C86 122, 54 122, 20 100 Z"
            stroke="#5D7A56"
            strokeWidth="1.2"
          />
          <circle cx="100" cy="100" r="8" fill="#D9B9B6" stroke="#98713B" strokeWidth="1" />
        </svg>
      </div>

      <div
        className={`transition-opacity duration-300 ${
          ceremonyId === 'sangeet' ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {FAIRY_LIGHTS.map((fl) => (
          <span
            key={fl.id}
            style={{
              left: fl.left,
              top: fl.top,
              width: fl.size,
              height: fl.size,
              animationDelay: fl.delay,
            }}
            className={`journey-twinkle absolute rounded-full bg-[#C6A46B] shadow-[0_0_12px_rgba(198,164,107,0.85)] ${
              fl.mobile ? 'block' : 'hidden sm:block'
            }`}
          />
        ))}
      </div>

      <div className={`transition-opacity duration-300 ${ceremonyId === 'wedding' ? 'opacity-100' : 'opacity-0'}`}>
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C6A46B]/25" />
      </div>
    </div>
  )
})
