import { ArrowUp } from 'lucide-react'
import { CornerFlourish } from './ornaments'

export default function Footer({ invitation, onBackToTop }) {
  const { graduate, copy } = invitation

  return (
    <footer className="relative overflow-hidden px-[clamp(1.25rem,4vw,2rem)] pt-16 pb-[max(3rem,env(safe-area-inset-bottom))] text-center">
      <CornerFlourish className="absolute bottom-4 left-4 h-16 w-16" position="bl" />
      <CornerFlourish className="absolute right-4 bottom-4 h-16 w-16" position="br" />
      <p className="font-sans text-[0.68rem] tracking-[0.34em] text-rose uppercase">With love</p>
      <p className="mt-4 font-serif text-[clamp(1.6rem,3vw,2.4rem)] italic">{copy.thankYou}</p>
      <p className="mt-8 font-serif text-2xl">{graduate.fullName}</p>
      <p className="mt-1 font-sans text-[0.7rem] tracking-[0.32em] text-ink/45 uppercase">
         {graduate.classOf}
      </p>
      <button type="button" className="btn-invite mt-10" onClick={onBackToTop}>
        <ArrowUp size={14} aria-hidden="true" />
        Về đầu trang
      </button>
    </footer>
  )
}
