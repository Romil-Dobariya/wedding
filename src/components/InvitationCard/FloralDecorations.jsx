function BotanicalAccentSvg({ className = '', mirrored = false }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
      className={`${className} ${mirrored ? 'rotate-180' : ''}`}
    >
      <path d="M14 148 C26 96, 62 52, 134 22" stroke="#98713B" strokeWidth="1.2" strokeOpacity="0.62" strokeLinecap="round" />
      <path d="M28 118 C48 106, 78 102, 108 110" stroke="#80603C" strokeWidth="0.95" strokeOpacity="0.45" strokeLinecap="round" />

      <g className="inv-leaf-sway">
        <path d="M52 78 C66 56, 94 52, 108 64 C90 80, 68 86, 52 78 Z" fill="#A6A88C" fillOpacity="0.58" stroke="#80603C" strokeOpacity="0.35" strokeWidth="0.8" />
        <path d="M84 48 C96 28, 122 24, 136 34 C120 48, 98 54, 84 48 Z" fill="#B6B89E" fillOpacity="0.55" stroke="#80603C" strokeOpacity="0.3" strokeWidth="0.8" />
      </g>

      <g className="inv-leaf-sway" style={{ animationDelay: '-2.6s' }}>
        <path d="M36 120 C52 104, 78 104, 92 118 C74 130, 50 130, 36 120 Z" fill="#A6A88C" fillOpacity="0.52" stroke="#98713B" strokeOpacity="0.3" strokeWidth="0.8" />
        <path d="M112 28 C126 16, 148 16, 160 28 C144 38, 126 38, 112 28 Z" fill="#D8B4B0" fillOpacity="0.48" />
      </g>

      <g transform="translate(106 42)">
        <circle cx="0" cy="0" r="10" fill="#D8B4B0" fillOpacity="0.72" stroke="#713B48" strokeOpacity="0.28" strokeWidth="0.8" />
        <circle cx="0" cy="0" r="4.5" fill="#FBF8EF" stroke="#98713B" strokeOpacity="0.5" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="2" fill="#98713B" />
      </g>
      <circle cx="142" cy="24" r="3" fill="#98713B" fillOpacity="0.65" />
      <circle cx="72" cy="94" r="2.2" fill="#98713B" fillOpacity="0.55" />
    </svg>
  )
}

export function FloralDecorations({ pointerX = 0, pointerY = 0, isHovered = false }) {
  const roseSrcSet = `${import.meta.env.BASE_URL}images/watercolor-rose-corner-sm.webp 480w, ${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp 900w`
  const lx = isHovered ? pointerX * 16 : 0
  const ly = isHovered ? pointerY * 16 : 0

  return (
    <>
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${lx}px, ${ly}px, 0)`,
          transition: 'transform 0.35s ease-out',
        }}
        className="pointer-events-none absolute -left-3 -top-3 z-[3] h-40 w-40 sm:left-1 sm:top-1 sm:h-60 sm:w-60"
      >
        <div className="inv-floral-auto-breathe relative h-full w-full">
          <img
            src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
            srcSet={roseSrcSet}
            sizes="(max-width: 640px) 176px, 256px"
            width={900}
            height={900}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain object-left-top opacity-92"
          />
          <BotanicalAccentSvg className="absolute left-3 top-3 h-28 w-28 sm:h-40 sm:w-40" />
        </div>
      </div>

      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${-lx}px, ${-ly}px, 0)`,
          transition: 'transform 0.35s ease-out',
        }}
        className="pointer-events-none absolute -bottom-3 -right-3 z-[3] h-40 w-40 sm:bottom-1 sm:right-1 sm:h-60 sm:w-60"
      >
        <div className="inv-floral-auto-breathe relative h-full w-full" style={{ animationDelay: '-3.5s' }}>
          <img
            src={`${import.meta.env.BASE_URL}images/watercolor-rose-corner.webp`}
            srcSet={roseSrcSet}
            sizes="(max-width: 640px) 176px, 256px"
            width={900}
            height={900}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full rotate-180 object-contain object-left-top opacity-92"
          />
          <BotanicalAccentSvg mirrored className="absolute bottom-3 right-3 h-28 w-28 sm:h-40 sm:w-40" />
        </div>
      </div>
    </>
  )
}
