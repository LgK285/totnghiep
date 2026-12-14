import { CalendarPlus, Download, ExternalLink, MapPin } from 'lucide-react'
import { useState } from 'react'
import { getMapsUrl } from '../data/invitation'
import { formatEventDate, formatEventTime } from '../lib/datetime'
import { downloadIcs, getGoogleCalendarUrl } from '../lib/ics'
import Countdown from './Countdown'
import SectionReveal from './SectionReveal'

export default function EventDetails({ invitation }) {
  const { event, copy, school, graduate } = invitation
  const [calendarOpen, setCalendarOpen] = useState(false)

  const calendarEvent = {
    title: `${event.title} — ${graduate.fullName}`,
    description: copy.heroInvite,
    location: `${event.venueName}, ${event.address}`,
    dateISO: event.dateISO,
    endISO: event.endISO,
    timezone: event.timezone,
  }

  const googleCalendarUrl = getGoogleCalendarUrl(calendarEvent)

  function handleDownloadIcs() {
    downloadIcs(calendarEvent)
    setCalendarOpen(false)
  }

  return (
    <SectionReveal
      id="details"
      className="mx-auto max-w-[1100px] px-[clamp(1.25rem,4vw,2rem)] py-16 md:py-24"
    >
      <p className="text-center font-sans text-[0.68rem] tracking-[0.38em] text-rose uppercase">
        The gathering
      </p>
      <h2 className="mt-3 text-center font-serif text-[clamp(2rem,4vw,3.5rem)] text-rose">Ngày lễ</h2>
      <div className="mx-auto mt-10 mb-14 h-px w-24 shimmer-line" />

      <Countdown
        dateISO={event.dateISO}
        expiredLabel={copy.celebrationBegun}
        expiredLabelEn={copy.celebrationBegunEn}
      />

      <div className="mx-auto mt-16 grid max-w-3xl gap-5 rounded-[2rem] border border-line bg-paper/75 p-7 shadow-[0_20px_60px_-48px_rgba(41,72,95,0.55)] md:grid-cols-3 md:gap-6 md:p-9">
        <div className="text-center">
          <p className="font-sans text-[0.62rem] tracking-[0.3em] text-ink/45 uppercase">Ngày</p>
          <p className="mt-3 font-serif text-2xl leading-snug capitalize">
            {formatEventDate(event.dateISO)}
          </p>
        </div>
        <div className="text-center md:border-x md:border-line">
          <p className="font-sans text-[0.62rem] tracking-[0.3em] text-ink/45 uppercase">Thời gian</p>
          <p className="mt-3 font-serif text-2xl">
            {formatEventTime(event.dateISO)} – {formatEventTime(event.endISO)}
          </p>
          <p className="mt-1 font-sans text-[0.7rem] text-ink/45">{event.timezone}</p>
        </div>
        <div className="text-center">
          <p className="font-sans text-[0.62rem] tracking-[0.3em] text-ink/45 uppercase">Địa điểm</p>
          <p className="mt-3 font-serif text-2xl leading-snug">{event.venueName}</p>
          <p className="mt-1 font-sans text-sm text-ink/65">{event.venueDetail}</p>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-xl text-center font-sans text-sm leading-relaxed text-ink/70">
        {school.name}
        <br />
        {event.address}
      </p>
      <p className="mt-3 text-center font-sans text-[0.7rem] text-ink/40 italic">{school.note}</p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
        <a className="btn-invite" href={getMapsUrl(event.mapsQuery)} target="_blank" rel="noreferrer">
          <MapPin size={15} aria-hidden="true" />
          Xem bản đồ
        </a>
        <button
          type="button"
          className="btn-invite"
          onClick={() => setCalendarOpen((prev) => !prev)}
          aria-expanded={calendarOpen}
        >
          <CalendarPlus size={15} aria-hidden="true" />
          Thêm vào lịch
        </button>
      </div>

      {calendarOpen ? (
        <div className="mx-auto mt-4 flex max-w-md flex-wrap items-center justify-center gap-3 rounded-2xl border border-line bg-paper/90 px-4 py-3 shadow-[0_16px_38px_-28px_rgba(41,72,95,0.45)]">
          <a
            className="btn-invite"
            href={googleCalendarUrl}
            target="_blank"
            rel="noreferrer"
            onClick={() => setCalendarOpen(false)}
          >
            <ExternalLink size={14} aria-hidden="true" />
            Google Calendar
          </a>
          <button type="button" className="btn-invite" onClick={handleDownloadIcs}>
            <Download size={14} aria-hidden="true" />
            Tải file (.ics)
          </button>
        </div>
      ) : null}
    </SectionReveal>
  )
}
