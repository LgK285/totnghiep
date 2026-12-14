import { useState } from 'react'
import { submitRsvp } from '../lib/rsvp'
import SectionReveal from './SectionReveal'

const initial = {
  name: '',
  attending: '',
  guests: '0',
  message: '',
}

export default function RSVPForm({ invitation }) {
  const { rsvp } = invitation
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  function update(field, value) {
    setValues((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  function validate() {
    const next = {}
    if (!values.name.trim()) next.name = 'Vui lòng nhập họ và tên.'
    if (!values.attending) next.attending = 'Vui lòng chọn Có hoặc Không.'
    if (rsvp.guestCountEnabled && values.attending === 'yes') {
      const count = Number(values.guests)
      if (Number.isNaN(count) || count < 0 || count > rsvp.maxGuests) {
        next.guests = `Số khách đi cùng từ 0 đến ${rsvp.maxGuests}.`
      }
    }
    return next
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    setStatus('submitting')
    try {
      await submitRsvp({
        name: values.name.trim(),
        attending: values.attending === 'yes',
        guests: values.attending === 'yes' ? Number(values.guests) : 0,
        message: values.message.trim(),
      })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <SectionReveal
      id="rsvp"
      className="mx-auto max-w-[1100px] px-[clamp(1.25rem,4vw,2rem)] py-16 md:py-24"
    >
      <div className="mx-auto max-w-xl rounded-[2rem] border border-line bg-paper/90 px-6 py-12 shadow-[0_24px_70px_-48px_rgba(41,72,95,0.58)] md:px-12">
        <p className="text-center font-sans text-[0.68rem] tracking-[0.38em] text-rose uppercase">
          Kindly reply
        </p>
        <h2 className="mt-3 text-center font-serif text-[clamp(2rem,4vw,3.4rem)] text-rose">{rsvp.title}</h2>
        <p className="mt-3 text-center font-sans text-sm text-ink/60">{rsvp.subtitle}</p>

        {status === 'success' ? (
          <p className="mt-10 text-center font-serif text-xl leading-relaxed text-ink/80" role="status">
            {values.attending === 'no'
              ? (rsvp.declineNote ?? 'Rất tiếc vì không thể gặp được bạn')
              : rsvp.successNote}
          </p>
        ) : (
          <form className="mt-10 space-y-7" onSubmit={handleSubmit} noValidate>
            <label className="block text-left">
              <span className="font-sans text-[0.68rem] tracking-[0.24em] text-ink/50 uppercase">
                Họ và tên
              </span>
              <input
                className="mt-2 w-full border-0 border-b border-line bg-transparent py-2 font-serif text-lg outline-none focus:border-gold"
                value={values.name}
                onChange={(event) => update('name', event.target.value)}
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name ? <p className="mt-2 text-sm text-rose">{errors.name}</p> : null}
            </label>

            <fieldset>
              <legend className="font-sans text-[0.68rem] tracking-[0.24em] text-ink/50 uppercase">
                Xác nhận tham dự
              </legend>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  { value: 'yes', label: 'Có, mình sẽ đến' },
                  { value: 'no', label: 'Rất tiếc, không thể đến' },
                ].map((option) => {
                  const selected = values.attending === option.value
                  return (
                    <label
                      key={option.value}
                      className={`flex min-h-12 cursor-pointer items-center justify-center border px-3 py-3 text-center font-sans text-sm transition-colors ${
                        selected ? 'border-gold bg-blush/40' : 'border-line bg-transparent'
                      }`}
                    >
                      <input
                        type="radio"
                        name="attending"
                        value={option.value}
                        className="sr-only"
                        checked={selected}
                        onChange={() => update('attending', option.value)}
                      />
                      {option.label}
                    </label>
                  )
                })}
              </div>
              {errors.attending ? (
                <p className="mt-2 text-sm text-rose">{errors.attending}</p>
              ) : null}
            </fieldset>

            {rsvp.guestCountEnabled && values.attending === 'yes' ? (
              <label className="block text-left">
                <span className="font-sans text-[0.68rem] tracking-[0.24em] text-ink/50 uppercase">
                  Số khách đi cùng
                </span>
                <select
                  className="mt-2 w-full border-0 border-b border-line bg-transparent py-2 font-serif text-lg outline-none focus:border-gold"
                  value={values.guests}
                  onChange={(event) => update('guests', event.target.value)}
                >
                  {Array.from({ length: rsvp.maxGuests + 1 }, (_, i) => (
                    <option key={i} value={i}>
                      {i}
                    </option>
                  ))}
                </select>
                {errors.guests ? <p className="mt-2 text-sm text-rose">{errors.guests}</p> : null}
              </label>
            ) : null}

            <label className="block text-left">
              <span className="font-sans text-[0.68rem] tracking-[0.24em] text-ink/50 uppercase">
                Lời nhắn
              </span>
              <textarea
                className="mt-2 min-h-[6rem] w-full resize-y border-0 border-b border-line bg-transparent py-2 font-serif text-lg outline-none focus:border-gold"
                value={values.message}
                onChange={(event) => update('message', event.target.value)}
                maxLength={400}
              />
            </label>

            {status === 'error' ? (
              <p className="text-sm text-rose">Không gửi được lúc này. Vui lòng thử lại.</p>
            ) : null}

            <button type="submit" className="btn-invite w-full" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Đang gửi…' : 'Gửi xác nhận'}
            </button>
          </form>
        )}
      </div>
    </SectionReveal>
  )
}
