import SectionReveal from './SectionReveal'

export default function EventSchedule({ invitation }) {
  const items = invitation.schedule
  if (!items?.length) return null

  return (
    <SectionReveal
      id="schedule"
      className="mx-auto max-w-[1100px] px-[clamp(1.25rem,4vw,2rem)] py-8 md:py-16"
    >
      <p className="text-center font-sans text-[0.68rem] tracking-[0.38em] text-rose uppercase">
        The hours
      </p>
      <h2 className="mt-3 text-center font-serif text-[clamp(2rem,4vw,3.5rem)] text-rose">Lịch trình</h2>

      <ol className="relative mx-auto mt-14 max-w-2xl rounded-[2rem] border border-line bg-paper/70 px-5 py-8 shadow-[0_24px_70px_-52px_rgba(41,72,95,0.55)] md:px-8">
        {items.map((item) => (
          <li
            key={`${item.time}-${item.title}`}
            className="relative mb-10 flex items-start gap-5 last:mb-0 md:gap-8"
          >
            <div className="flex w-[7.75rem] shrink-0 items-center justify-end gap-2.5 pt-0.5 md:w-[8.75rem] md:gap-3">
              <p className="whitespace-nowrap font-serif text-xl text-gold">{item.time}</p>
              <span className="relative z-[1] h-2.5 w-2.5 shrink-0 rounded-full border border-gold bg-ivory" />
            </div>
            <div>
              <h3 className="font-serif text-2xl">{item.title}</h3>
              <p className="mt-1 font-sans text-sm leading-relaxed text-ink/65">{item.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </SectionReveal>
  )
}
