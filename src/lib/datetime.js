const HCM_TZ = 'Asia/Ho_Chi_Minh'

export function parseEventDate(iso) {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? null : date
}

export function formatEventDate(iso, options = {}) {
  const date = parseEventDate(iso)
  if (!date) return ''
  return new Intl.DateTimeFormat('vi-VN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: HCM_TZ,
    ...options,
  }).format(date)
}

export function formatEventTime(iso) {
  const date = parseEventDate(iso)
  if (!date) return ''
  return new Intl.DateTimeFormat('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: HCM_TZ,
  }).format(date)
}

export function getTimeParts(iso, timeZone = HCM_TZ) {
  const date = parseEventDate(iso)
  if (!date) return null
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date)
  const get = (type) => parts.find((part) => part.type === type)?.value
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour') === '24' ? '00' : get('hour'),
    minute: get('minute'),
    second: get('second'),
  }
}

export function diffToParts(target) {
  const now = Date.now()
  const distance = target.getTime() - now
  if (distance <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  const totalSeconds = Math.floor(distance / 1000)
  return {
    expired: false,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  }
}

export function pad2(value) {
  return String(value).padStart(2, '0')
}
