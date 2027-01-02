import { useState } from 'react'
import { Calendar, CalendarPlus, ChevronDown, Clock, MapPin, Navigation, Shirt } from 'lucide-react'
import { TapHandHint } from '../TapHandHint'

export function CeremonyDetails({
  ceremony,
  mainWedding,
  getGoogleCalendarUrl,
}) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const [directionsTapped, setDirectionsTapped] = useState(false)

  if (!ceremony) return null
  const mapHref = ceremony.mapUrl || mainWedding?.mapUrl
  const calendarHref = getGoogleCalendarUrl
    ? getGoogleCalendarUrl({
      name: ceremony.name,
      isoStart: ceremony.isoStart || mainWedding?.isoDate,
      isoEnd: ceremony.isoEnd,
      venue: `${ceremony.venue}, ${ceremony.subVenue || ''}`,
    })
    : null

  return (
    <div className="relative text-left">
      <h3 className="font-script text-4xl leading-[1.08] text-[#59404F] sm:text-[3.75rem]">
        {ceremony.name}
      </h3>

      <div className="my-2.5 flex items-center gap-2 sm:my-4 sm:gap-2.5" aria-hidden="true">
        <span className="h-[1px] w-12 bg-gradient-to-r from-[#98713B] to-transparent sm:w-14" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#98713B]" />
        <span className="h-[1px] w-8 bg-[#C6A46B]/45 sm:w-10" />
      </div>

      {ceremony.description && (
        <p className="min-h-[3.75rem] font-serif text-base leading-relaxed text-[#4A1823]/92 sm:min-h-[4.75rem] sm:text-xl">
          {ceremony.description}
        </p>
      )}

      <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-3.5 border-y border-[#C6A46B]/55 py-4 text-sm sm:mt-4 sm:gap-4 sm:py-5 sm:text-base">
        <div className="flex items-start gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFB053]/80 bg-[#FFF6E0] shadow-xs sm:h-11 sm:w-11">
            <Calendar className="h-5 w-5 text-[#6A0920] sm:h-5.5 sm:w-5.5" />
          </span>
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#6E4B1A] uppercase">
              Date
            </dt>
            <dd className="mt-0.5 font-serif text-sm font-semibold text-[#3B0E18] sm:text-lg">
              {ceremony.date}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFB053]/80 bg-[#FFF6E0] shadow-xs sm:h-11 sm:w-11">
            <Clock className="h-5 w-5 text-[#6A0920] sm:h-5.5 sm:w-5.5" />
          </span>
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#6E4B1A] uppercase">
              Timing
            </dt>
            <dd className="mt-0.5 font-serif text-sm font-medium text-[#3B0E18] sm:text-lg">
              {ceremony.time}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFB053]/80 bg-[#FFF6E0] shadow-xs sm:h-11 sm:w-11">
            <MapPin className="h-5 w-5 text-[#6A0920] sm:h-5.5 sm:w-5.5" />
          </span>
          <div className="min-w-0">
            <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#6E4B1A] uppercase">
              Venue
            </dt>
            <dd className="mt-0.5 font-serif text-sm font-semibold leading-snug text-[#3B0E18] sm:text-lg">
              {ceremony.venue}
            </dd>
          </div>
        </div>

        {ceremony.dressCode && (
          <div className="flex items-start gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DFB053]/80 bg-[#FFF6E0] shadow-xs sm:h-11 sm:w-11">
              <Shirt className="h-5 w-5 text-[#6A0920] sm:h-5.5 sm:w-5.5" />
            </span>
            <div className="min-w-0">
              <dt className="text-[11px] font-semibold tracking-[0.14em] text-[#6E4B1A] uppercase">
                Dress Code
              </dt>
              <dd className="mt-0.5 font-serif text-sm italic text-[#3B0E18] sm:text-lg">
                {ceremony.dressCode}
              </dd>
            </div>
          </div>
        )}
      </dl>

      <div className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-3">
        <button
          type="button"
          onClick={() => setDetailsOpen((o) => !o)}
          aria-expanded={detailsOpen}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#713B48] bg-[#713B48] px-4 py-2 text-[9px] font-semibold tracking-[0.18em] text-[#FAF7F0] uppercase shadow-sm transition hover:bg-[#59404F] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] sm:px-5 sm:py-2.5 sm:text-[10px]"
        >
          <span>{detailsOpen ? 'Hide Details' : 'Event Details'}</span>
          <ChevronDown
            className={`h-3 w-3 transition-transform duration-200 sm:h-3.5 sm:w-3.5 ${detailsOpen ? 'rotate-180' : ''
              }`}
          />
        </button>

        {mapHref && (
          <div className="relative inline-flex">
            <a
              href={mapHref}
              target="_blank"
              rel="noreferrer"
              onClick={() => setDirectionsTapped(true)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#DFB053] bg-gradient-to-r from-[#6A0920] to-[#8E0E2C] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#FCE7A2] uppercase shadow-sm transition hover:scale-[1.03] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFB053]"
            >
              <Navigation className="h-5 w-5 fill-[#FCE7A2]/25 text-[#FCE7A2]" />
              <span>Directions</span>
            </a>
            {!directionsTapped && (
              <TapHandHint
                compact
                className="absolute -bottom-5 left-1/2 z-30 -translate-x-1/2"
              />
            )}
          </div>
        )}
      </div>

      {/* Pure CSS Grid-Row Animated Expandable Details */}
      <div className={`royal-drawer ${detailsOpen ? 'is-open' : ''}`}>
        <div>
          <div className="mt-3 rounded-2xl border border-[#C6A46B]/55 bg-[#FAF7F0]/92 p-3.5 text-xs text-[#59404F] shadow-inner sm:p-4">
            <div className="grid gap-2 sm:grid-cols-2">
              <div>
                <p className="text-[8px] font-semibold tracking-[0.2em] text-[#98713B] uppercase">
                  Full Address
                </p>
                <p className="mt-0.5">
                  {ceremony.venue}
                  {ceremony.subVenue ? ` — ${ceremony.subVenue}` : ''}
                </p>
              </div>
              <div>
                <p className="text-[8px] font-semibold tracking-[0.2em] text-[#98713B] uppercase">
                  Schedule &amp; Attire
                </p>
                <p className="mt-0.5">
                  {ceremony.day}, {ceremony.date} &bull; {ceremony.dressCode}
                </p>
              </div>
            </div>

            {calendarHref && (
              <div className="mt-2.5 border-t border-[#C6A46B]/30 pt-2.5">
                <a
                  href={calendarHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.16em] text-[#713B48] uppercase underline-offset-4 hover:underline sm:text-[10px]"
                >
                  <CalendarPlus className="h-3.5 w-3.5 text-[#98713B]" />
                  <span>Add {ceremony.name} to Google Calendar</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
