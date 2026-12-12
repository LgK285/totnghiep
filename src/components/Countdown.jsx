import { useEffect, useState } from 'react'
import { diffToParts, pad2, parseEventDate } from '../lib/datetime'

function Unit({ value, label }) {
  return (
    <div className="min-w-[4.2rem] text-center" aria-hidden="true">
      <p className="font-serif text-[clamp(1.8rem,4vw,2.6rem)] leading-none text-ink">{pad2(value)}</p>
      <p className="mt-2 font-sans text-[0.58rem] tracking-[0.28em] text-ink/50 uppercase">{label}</p>
    </div>
  )
}

export default function Countdown({ dateISO, expiredLabel, expiredLabelEn }) {
  const [parts, setParts] = useState(() => {
    const target = parseEventDate(dateISO)
    return target
      ? diffToParts(target)
      : { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 }
  })

  useEffect(() => {
    const target = parseEventDate(dateISO)
    if (!target) {
      setParts({ expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 })
      return undefined
    }
    const tick = () => setParts(diffToParts(target))
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [dateISO])

  if (parts.expired) {
    return (
      <div className="text-center" role="status">
        <p className="font-serif text-[clamp(1.6rem,3vw,2.2rem)] italic">{expiredLabel}</p>
        <p className="mt-1 font-sans text-[0.68rem] tracking-[0.28em] text-ink/45 uppercase">
          {expiredLabelEn}
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-end justify-center gap-5 sm:gap-8">
      <Unit value={parts.days} label="Ngày" />
      <span className="mb-7 hidden h-8 w-px bg-gold/50 sm:block" aria-hidden="true" />
      <Unit value={parts.hours} label="Giờ" />
      <span className="mb-7 hidden h-8 w-px bg-gold/50 sm:block" aria-hidden="true" />
      <Unit value={parts.minutes} label="Phút" />
      <span className="mb-7 hidden h-8 w-px bg-gold/50 sm:block" aria-hidden="true" />
      <Unit value={parts.seconds} label="Giây" />
    </div>
  )
}
