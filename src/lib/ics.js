import { getTimeParts } from './datetime'

const DEFAULT_TZ = 'Asia/Ho_Chi_Minh'

function resolveTimeZone(timezone) {
  if (!timezone) return DEFAULT_TZ
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: timezone })
    return timezone
  } catch {
    return DEFAULT_TZ
  }
}

function toGoogleUtcStamp(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '')
}

export function getGoogleCalendarUrl({ title, description, location, dateISO, endISO, timezone }) {
  const start = toGoogleUtcStamp(dateISO)
  const end = toGoogleUtcStamp(endISO)
  if (!start || !end) return ''

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title || '',
    dates: `${start}/${end}`,
    details: description || '',
    location: location || '',
    ctz: resolveTimeZone(timezone),
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

function escapeIcs(value) {
  return String(value || '')
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
}

function fold(line) {
  if (line.length <= 74) return line
  const chunks = []
  let rest = line
  chunks.push(rest.slice(0, 74))
  rest = rest.slice(74)
  while (rest.length) {
    chunks.push(` ${rest.slice(0, 73)}`)
    rest = rest.slice(73)
  }
  return chunks.join('\r\n')
}

function icsStamp(parts) {
  return `${parts.year}${parts.month}${parts.day}T${parts.hour}${parts.minute}${parts.second}`
}

export function buildIcs({ title, description, location, dateISO, endISO, timezone }) {
  const tz = resolveTimeZone(timezone)
  const start = getTimeParts(dateISO, tz)
  const end = getTimeParts(endISO, tz)
  if (!start || !end) return null

  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}/, '')

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Graduation Invitation//VN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    `TZID:${tz}`,
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    'TZOFFSETFROM:+0700',
    'TZOFFSETTO:+0700',
    'TZNAME:ICT',
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:graduation-${start.year}${start.month}${start.day}@invitation.local`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=${tz}:${icsStamp(start)}`,
    `DTEND;TZID=${tz}:${icsStamp(end)}`,
    `SUMMARY:${escapeIcs(title)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]

  return `${lines.map(fold).join('\r\n')}\r\n`
}

export function downloadIcs(event) {
  const ics = buildIcs(event)
  if (!ics) return false
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'graduation-invitation.ics'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
  return true
}
