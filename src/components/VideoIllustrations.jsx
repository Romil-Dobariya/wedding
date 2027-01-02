/**
 * Bespoke Video-Matched Illustrations:
 * - Scalloped Mughal Arch Frame
 * - Hanging Floral Chandelier (left & right)
 * - Courtyard Fountain & Cypress Balustrade
 * - Custom Haldi, Mehendi, Sangeet & Mandap Watercolor-Style SVGs
 * - Pastel Butterfly for Send-a-Blessing finale
 */

export function ScallopedArchFrame({ className = '', stroke = '#C6A169', showTopFlower = true, children }) {
  return (
    <div
      className={`relative mx-auto w-full max-w-2xl overflow-hidden rounded-t-[200px] rounded-b-[36px] border-2 bg-gradient-to-b from-[#FFFDF8] via-[#FAF2E3] to-[#F3E4CA] px-6 py-16 text-center shadow-[0_18px_42px_rgba(139,97,35,0.14)] sm:px-14 sm:py-20 ${className}`}
      style={{ borderColor: stroke }}
    >
      <div
        className="pointer-events-none absolute inset-[10px] rounded-t-[190px] rounded-b-[26px] border opacity-60"
        style={{ borderColor: stroke }}
      />
      {/* Top-Left & Bottom-Right Transparent Watercolor Ivory Roses */}
      {showTopFlower && (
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
          className="pointer-events-none absolute left-2 top-2 z-0 h-56 w-56 object-contain object-left-top sm:left-4 sm:top-4 sm:h-76 sm:w-76"
        />
      )}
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
        className="pointer-events-none absolute bottom-2 right-2 z-0 h-56 w-56 rotate-180 object-contain object-left-top sm:bottom-4 sm:right-4 sm:h-76 sm:w-76"
      />
      {/* Top Apex Gold Diamond Ornament */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-3.5 h-3 w-3 -translate-x-1/2 rotate-45 border border-[#B69054] bg-[#F5E6D3]"
      />
      <div className="relative z-10">{children}</div>
    </div>
  )
}

export function HangingFloralChandelier({ className = '' }) {
  return (
    <svg viewBox="0 0 80 120" fill="none" className={className} aria-hidden="true">
      <line x1="40" y1="0" x2="40" y2="38" stroke="#C6A169" strokeWidth="1.2" />
      <circle cx="40" cy="40" r="3.5" fill="#E9D9C4" stroke="#B69054" strokeWidth="1" />
      {/* Floral dome */}
      <path d="M16 64 C22 44 58 44 64 64 Z" fill="#F2D7D5" stroke="#C6A169" strokeWidth="1" />
      <circle cx="28" cy="58" r="5" fill="#E6B8B5" />
      <circle cx="40" cy="55" r="6" fill="#F9E5E3" />
      <circle cx="52" cy="58" r="5" fill="#E6B8B5" />
      {/* Hanging pearl strands */}
      {[22, 31, 40, 49, 58].map((x, i) => (
        <g key={x}>
          <line x1={x} y1="64" x2={x} y2={i === 2 ? 96 : i % 2 === 1 ? 86 : 78} stroke="#C6A169" strokeWidth="0.9" />
          <circle cx={x} cy={i === 2 ? 98 : i % 2 === 1 ? 88 : 80} r="2.2" fill="#E9D9C4" />
        </g>
      ))}
    </svg>
  )
}

export function RoseCrestDivider({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px w-14 bg-gradient-to-r from-transparent to-[#C6A169]" />
      <svg width="34" height="24" viewBox="0 0 34 24" fill="none">
        <ellipse cx="10" cy="14" rx="6" ry="3.5" transform="rotate(-20 10 14)" fill="#A8B49A" />
        <ellipse cx="24" cy="14" rx="6" ry="3.5" transform="rotate(20 24 14)" fill="#A8B49A" />
        <circle cx="17" cy="11" r="6.5" fill="#E8B8B6" stroke="#C6A169" strokeWidth="0.8" />
        <circle cx="17" cy="11" r="3" fill="#D48B89" />
      </svg>
      <div className="h-px w-14 bg-gradient-to-l from-transparent to-[#C6A169]" />
    </div>
  )
}

export function CourtyardFountainScene({ className = '' }) {
  return (
    <svg viewBox="0 0 420 190" fill="none" className={className} aria-hidden="true">
      {/* Distant cypress trees */}
      {[42, 74, 346, 378].map((cx, i) => (
        <ellipse
          key={cx}
          cx={cx}
          cy={i % 2 === 0 ? 78 : 88}
          rx="14"
          ry={i % 2 === 0 ? 48 : 38}
          fill={i % 2 === 0 ? '#7E9170' : '#96A787'}
        />
      ))}

      {/* Balustrade railing left & right */}
      <rect x="20" y="122" width="130" height="8" rx="2" fill="#EADBC8" stroke="#C6A169" strokeWidth="0.8" />
      <rect x="270" y="122" width="130" height="8" rx="2" fill="#EADBC8" stroke="#C6A169" strokeWidth="0.8" />
      <rect x="20" y="148" width="130" height="10" rx="2" fill="#DFCBB2" />
      <rect x="270" y="148" width="130" height="10" rx="2" fill="#DFCBB2" />
      {[34, 58, 82, 106, 130, 286, 310, 334, 358, 382].map((x) => (
        <rect key={x} x={x} y="130" width="7" height="18" rx="2" fill="#F4E9D9" />
      ))}

      {/* Floral Urns on pedestals */}
      {[135, 285].map((ux) => (
        <g key={ux}>
          <rect x={ux - 14} y="114" width="28" height="44" rx="2" fill="#EBDAC5" stroke="#C6A169" strokeWidth="0.8" />
          <path d={`M${ux - 12} 96 H${ux + 12} L${ux + 8} 114 H${ux - 8} Z`} fill="#DFCBB2" />
          <circle cx={ux - 8} cy="90" r="8" fill="#E8B8B6" />
          <circle cx={ux + 8} cy="90" r="8" fill="#F4D6D4" />
          <circle cx={ux} cy="84" r="9" fill="#F7E3DF" />
          <circle cx={ux} cy="84" r="4" fill="#A8B49A" />
        </g>
      ))}

      {/* Central Stone Water Fountain */}
      <ellipse cx="210" cy="160" rx="76" ry="18" fill="#DCE9EB" stroke="#C6A169" strokeWidth="1.2" />
      <ellipse cx="210" cy="158" rx="64" ry="12" fill="#BBD5DA" className="animate-water-ripple" />
      <rect x="203" y="106" width="14" height="50" rx="3" fill="#EADBC8" stroke="#C6A169" strokeWidth="0.8" />
      <ellipse cx="210" cy="112" rx="32" ry="7" fill="#F4E9D9" stroke="#C6A169" strokeWidth="0.9" />
      <ellipse cx="210" cy="88" rx="18" ry="5" fill="#F4E9D9" stroke="#C6A169" strokeWidth="0.9" />

      {/* Delicate Water Spray Arcs */}
      <path d="M210 74 C198 76 194 94 192 110" stroke="#EAF4F6" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
      <path d="M210 74 C222 76 226 94 228 110" stroke="#EAF4F6" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
      <path d="M188 114 C172 124 166 140 164 154" stroke="#EAF4F6" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
      <path d="M232 114 C248 124 254 140 256 154" stroke="#EAF4F6" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
    </svg>
  )
}

export function CeremonyIllustration({ type }) {
  if (type === 'haldi') {
    return (
      <svg viewBox="0 0 140 90" fill="none" className="mx-auto h-24 w-36" aria-hidden="true">
        <ellipse cx="70" cy="72" rx="50" ry="11" fill="#F3E1B9" stroke="#C6A169" strokeWidth="1" />
        {/* Brass haldi bowls */}
        <path d="M40 52 H70 C70 64 40 64 40 52 Z" fill="#E3B341" stroke="#9C7824" strokeWidth="1" />
        <ellipse cx="55" cy="52" rx="15" ry="5" fill="#F8D254" />
        <path d="M74 56 H98 C98 66 74 66 74 56 Z" fill="#D9A73B" stroke="#9C7824" strokeWidth="1" />
        <ellipse cx="86" cy="56" rx="12" ry="4" fill="#FCE068" />
        {/* Marigolds & petals */}
        <circle cx="30" cy="64" r="6" fill="#F5B82E" />
        <circle cx="108" cy="64" r="6" fill="#F5B82E" />
        <circle cx="62" cy="40" r="5" fill="#F7C948" />
        <circle cx="76" cy="42" r="4.5" fill="#E8A69A" />
      </svg>
    )
  }

  if (type === 'mehendi') {
    return (
      <svg viewBox="0 0 140 90" fill="none" className="mx-auto h-24 w-36" aria-hidden="true">
        <ellipse cx="70" cy="72" rx="48" ry="10" fill="#E6ECDF" stroke="#A8B49A" strokeWidth="1" />
        {/* Henna bowl */}
        <path d="M48 48 H92 C90 66 50 66 48 48 Z" fill="#7C946B" stroke="#596A4D" strokeWidth="1" />
        <ellipse cx="70" cy="48" rx="22" ry="6" fill="#637A54" />
        {/* Henna cones & jasmine */}
        <polygon points="34,64 48,46 53,50" fill="#C6A169" />
        <polygon points="104,64 90,46 85,50" fill="#C6A169" />
        <circle cx="70" cy="36" r="5" fill="#FFFDF8" stroke="#A8B49A" strokeWidth="0.8" />
        <circle cx="58" cy="40" r="4" fill="#F2D7D5" />
        <circle cx="82" cy="40" r="4" fill="#F2D7D5" />
      </svg>
    )
  }

  if (type === 'sangeet') {
    return (
      <svg viewBox="0 0 140 90" fill="none" className="mx-auto h-24 w-36" aria-hidden="true">
        {/* Festive arch canopy */}
        <path d="M24 74 V34 C24 16 116 16 116 34 V74" stroke="#C6A169" strokeWidth="1.5" fill="#F9E9E8" fillOpacity="0.65" />
        <path d="M24 34 Q70 50 116 34" stroke="#D8A6A1" strokeWidth="3" fill="none" />
        {/* Glowing dholak / lanterns */}
        <ellipse cx="70" cy="60" rx="18" ry="10" fill="#C6A169" stroke="#8C6630" strokeWidth="1" />
        <circle cx="44" cy="42" r="4" fill="#FFE6A3" />
        <circle cx="96" cy="42" r="4" fill="#FFE6A3" />
        <circle cx="70" cy="28" r="5" fill="#FFE6A3" />
      </svg>
    )
  }

  // Wedding mandap
  return (
    <svg viewBox="0 0 140 96" fill="none" className="mx-auto h-24 w-36" aria-hidden="true">
      <path d="M26 36 C40 12 100 12 114 36 Z" fill="#E8C5C0" stroke="#B18A4B" strokeWidth="1.2" />
      <rect x="30" y="36" width="7" height="46" fill="#FAF0E2" stroke="#B18A4B" strokeWidth="1" />
      <rect x="103" y="36" width="7" height="46" fill="#FAF0E2" stroke="#B18A4B" strokeWidth="1" />
      <path d="M37 40 Q70 56 103 40" stroke="#D8A6A1" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M70 62 C75 69 76 75 70 80 C64 75 65 69 70 62 Z" fill="#F29E4C" />
      <rect x="20" y="82" width="100" height="6" rx="2" fill="#EAD9C5" stroke="#B18A4B" strokeWidth="1" />
    </svg>
  )
}

export function FloatingButterfly({ color = '#E8C5C0', className = '' }) {
  return (
    <svg viewBox="0 0 40 32" fill="none" className={className} aria-hidden="true">
      <g className="animate-wing-beat">
        <path d="M20 16 C12 4, 2 6, 4 16 C6 22, 14 22, 20 18 Z" fill={color} stroke="#B18A4B" strokeWidth="0.6" />
        <path d="M20 18 C13 20, 8 28, 14 29 C18 30, 19 24, 20 18 Z" fill="#F8F0E6" />
        <path d="M20 16 C28 4, 38 6, 36 16 C34 22, 26 22, 20 18 Z" fill={color} stroke="#B18A4B" strokeWidth="0.6" />
        <path d="M20 18 C27 20, 32 28, 26 29 C22 30, 21 24, 20 18 Z" fill="#F8F0E6" />
      </g>
      <line x1="20" y1="10" x2="20" y2="25" stroke="#806B59" strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}
