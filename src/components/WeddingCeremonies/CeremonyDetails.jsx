import { useState } from 'react'
import { Calendar, CalendarPlus, ChevronDown, Clock, MapPin, Shirt } from 'lucide-react'
import { getJourneyTheme } from './weddingCeremoniesData'

/**
 * Smooth In-Place Editorial Ceremony Details:
 * Updates typography smoothly in place without DOM remounting or scroll jumps.
 */
export function CeremonyDetails({
  ceremony,
  index = 0,
  mainWedding,
  getGoogleCalendarUrl,
}) {
  const [detailsOpen, setDetailsOpen] = useState(false)

  if (!ceremony) return null
  const theme = getJourneyTheme(ceremony.id, index)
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
      {/* Chapter & Atmosphere Mood Line */}
      <div className="flex flex-wrap items-center gap-2">
        <span
          style={{
            backgroundColor: theme.accentSoft,
            color: theme.accentColor,
            borderColor: theme.borderTint,
          }}
          className="inline-flex items-center rounded-full border px-3 py-0.5 text-[9px] font-semibold tracking-[0.2em] uppercase transition-colors duration-300 sm:px-3.5 sm:py-1 sm:text-[10px]"
        >
          Celebration {theme.chapter}
        </span>
        <span className="text-[9px] font-semibold tracking-[0.2em] text-[#98713B] uppercase sm:text-[10px]">
          {ceremony.day} &bull; {theme.moodLabel}
        </span>
      </div>

      {/* Script Title */}
      <h3 className="mt-1.5 font-script text-4xl leading-[1.08] text-[#59404F] transition-all duration-300 sm:mt-3 sm:text-[3.75rem]">
        {ceremony.name}
      </h3>

      {/* Fine Gold Ornament Line */}
      <div className="my-2.5 flex items-center gap-2 sm:my-4 sm:gap-2.5" aria-hidden="true">
        <span className="h-[1px] w-12 bg-gradient-to-r from-[#98713B] to-transparent sm:w-14" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#98713B]" />
        <span className="h-[1px] w-8 bg-[#C6A46B]/45 sm:w-10" />
      </div>

      {/* Consistent-Height Description Prevents Vertical Layout Jump */}
      {ceremony.description && (
        <p className="min-h-[3.75rem] font-serif text-sm leading-relaxed text-[#59404F]/92 sm:min-h-[4.75rem] sm:text-lg">
          {ceremony.description}
        </p>
      )}

      {/* Compact 2x2 Schedule Grid */}
      <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2.5 border-y border-[#C6A46B]/45 py-3 text-xs sm:mt-4 sm:gap-4 sm:py-4 sm:text-sm">
        <div className="flex items-start gap-2">
          <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#98713B] sm:h-4 sm:w-4" />
          <div className="min-w-0">
            <dt className="text-[8px] font-semibold tracking-[0.2em] text-[#80603C] uppercase sm:text-[9px]">
              Date
            </dt>
            <dd className="mt-0.5 truncate font-serif text-xs font-semibold text-[#59404F] sm:text-base">
              {ceremony.date}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#98713B] sm:h-4 sm:w-4" />
          <div className="min-w-0">
            <dt className="text-[8px] font-semibold tracking-[0.2em] text-[#80603C] uppercase sm:text-[9px]">
              Timing
            </dt>
            <dd className="mt-0.5 truncate font-serif text-xs text-[#59404F] sm:text-base">
              {ceremony.time}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#713B48] sm:h-4 sm:w-4" />
          <div className="min-w-0">
            <dt className="text-[8px] font-semibold tracking-[0.2em] text-[#80603C] uppercase sm:text-[9px]">
              Venue
            </dt>
            <dd className="mt-0.5 font-serif text-xs font-semibold leading-snug text-[#59404F] sm:text-base">
              {ceremony.venue}
            </dd>
          </div>
        </div>

        {ceremony.dressCode && (
          <div className="flex items-start gap-2">
            <Shirt className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#98713B] sm:h-4 sm:w-4" />
            <div className="min-w-0">
              <dt className="text-[8px] font-semibold tracking-[0.2em] text-[#80603C] uppercase sm:text-[9px]">
                Dress Code
              </dt>
              <dd className="mt-0.5 truncate font-serif text-xs italic text-[#59404F] sm:text-base">
                {ceremony.dressCode}
              </dd>
            </div>
          </div>
        )}
      </dl>

      {/* Action Row */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-3">
        <button
          type="button"
          onClick={() => setDetailsOpen((o) => !o)}
          aria-expanded={detailsOpen}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#713B48] bg-[#713B48] px-4 py-2 text-[9px] font-semibold tracking-[0.18em] text-[#FAF7F0] uppercase shadow-sm transition hover:bg-[#59404F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] sm:px-5 sm:py-2.5 sm:text-[10px]"
        >
          <span>{detailsOpen ? 'Hide Details' : 'Event Details'}</span>
          <ChevronDown
            className={`h-3 w-3 transition-transform duration-200 sm:h-3.5 sm:w-3.5 ${
              detailsOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {mapHref && (
          <a
            href={mapHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#98713B]/70 bg-[#FAF7F0]/90 px-3.5 py-2 text-[9px] font-semibold tracking-[0.16em] text-[#80603C] uppercase transition hover:border-[#713B48] hover:bg-[#F2E8D8] hover:text-[#713B48] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#98713B] sm:px-4 sm:py-2.5 sm:text-[10px]"
          >
            <MapPin className="h-3 w-3 text-[#713B48] sm:h-3.5 sm:w-3.5" />
            <span>Directions</span>
          </a>
        )}
      </div>

      {/* Expandable Inline Full Details */}
      {detailsOpen && (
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
      )}
    </div>
  )
}
