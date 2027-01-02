function FloralGoldCrestDivider() {
  return (
    <div aria-hidden="true" className="my-5 flex items-center justify-center gap-3">
      <span className="h-[1px] w-14 bg-gradient-to-r from-transparent via-[#98713B]/65 to-[#98713B] sm:w-20" />
      <svg width="38" height="24" viewBox="0 0 38 24" fill="none">
        <ellipse cx="10" cy="13" rx="6.5" ry="3.2" transform="rotate(-22 10 13)" fill="#A6A88C" fillOpacity="0.82" />
        <ellipse cx="28" cy="13" rx="6.5" ry="3.2" transform="rotate(22 28 13)" fill="#A6A88C" fillOpacity="0.82" />
        <circle cx="19" cy="11.5" r="6.5" fill="#D8B4B0" stroke="#98713B" strokeWidth="0.85" />
        <circle cx="19" cy="11.5" r="2.6" fill="#713B48" />
        <circle cx="19" cy="11.5" r="1" fill="#FBF8EF" />
      </svg>
      <span className="h-[1px] w-14 bg-gradient-to-l from-transparent via-[#98713B]/65 to-[#98713B] sm:w-20" />
    </div>
  )
}

export function AnimatedCoupleNames({ couple }) {
  return (
    <div className="relative py-2">
      <FloralGoldCrestDivider />

      <div className="mx-auto max-w-md px-2">
        <div
          tabIndex={0}
          style={{ animationDelay: '0.18s' }}
          className="inv-couple-trigger royal-ink-reveal inline-block cursor-default rounded-lg px-3 py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#98713B]"
        >
          <h2 className="inv-couple-script inv-couple-gold-hover text-5xl leading-[1.15] tracking-wide sm:text-6xl md:text-[4.25rem]">
            {couple.groomName}
          </h2>
        </div>

        <p className="mt-1 font-sans text-sm font-medium tracking-[0.03em] text-[#6E4B1A] sm:text-base">
          {couple.groomParents}
        </p>
      </div>

      <div className="my-3.5 flex items-center justify-center gap-3">
        <span className="h-[1px] w-8 bg-gradient-to-r from-transparent to-[#98713B]/50" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#98713B]/70" />
        <span className="font-serif text-3xl italic text-[#713B48] sm:text-4xl">&amp;</span>
        <span className="h-1.5 w-1.5 rotate-45 bg-[#98713B]/70" />
        <span className="h-[1px] w-8 bg-gradient-to-l from-transparent to-[#98713B]/50" />
      </div>

      <div className="mx-auto max-w-md px-2">
        <div
          tabIndex={0}
          style={{ animationDelay: '0.38s' }}
          className="inv-couple-trigger royal-ink-reveal inline-block cursor-default rounded-lg px-3 py-1 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#98713B]"
        >
          <h2 className="inv-couple-script inv-couple-gold-hover text-5xl leading-[1.15] tracking-wide sm:text-6xl md:text-[4.25rem]">
            {couple.brideName}
          </h2>
        </div>

        <p className="mt-1 font-sans text-sm font-medium tracking-[0.03em] text-[#6E4B1A] sm:text-base">
          {couple.brideParents}
        </p>
      </div>

      <FloralGoldCrestDivider />
    </div>
  )
}
