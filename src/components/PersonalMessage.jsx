import { DividerBloom } from './ornaments'
import SectionReveal from './SectionReveal'

export default function PersonalMessage({ invitation }) {
  const { copy, graduate } = invitation

  return (
    <SectionReveal
      id="message"
      className="relative mx-auto max-w-[1100px] px-[clamp(1.25rem,4vw,2rem)] py-16 md:py-24"
    >
      <div className="paper-grain relative mx-auto max-w-[38rem] rounded-[2rem] border border-line bg-paper/90 px-6 py-12 text-center shadow-[0_24px_70px_-42px_rgba(41,72,95,0.58)] md:px-14 md:py-16">
        <div className="pointer-events-none absolute inset-3 border border-gold/30" />
        <p className="relative font-sans text-[0.65rem] tracking-[0.36em] text-rose uppercase">A letter</p>
        <h2 className="relative mt-4 font-serif text-[clamp(2rem,4vw,3.4rem)] leading-tight font-medium text-rose">
          {copy.messageTitle}
        </h2>
        <DividerBloom className="relative mt-6 mb-8" />
        <p className="relative whitespace-pre-line font-sans text-[clamp(0.92rem,1.4vw,1.08rem)] leading-[1.9] text-ink/80">
          {copy.message}
        </p>
        <div className="relative mt-10">
          <p className="font-sans text-[0.62rem] tracking-[0.28em] text-ink/40 uppercase">With love</p>
          <p className="mt-2 font-serif text-[1.85rem] text-rose italic">{graduate.signature}</p>
        </div>
      </div>
    </SectionReveal>
  )
}
