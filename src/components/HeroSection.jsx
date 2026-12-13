import { motion } from 'motion/react'
import FramedPhoto from './FramedPhoto'
import { CornerFlourish, DividerBloom } from './ornaments'

export default function HeroSection({ invitation, onExplore }) {
  const { graduate, event, copy, school, heroPhotos } = invitation
  const { main: hero, accent } = heroPhotos

  return (
    <section
      id="hero"
      tabIndex={-1}
      className="relative mx-auto grid max-w-[1100px] items-center gap-8 overflow-hidden px-[clamp(1.25rem,4vw,2rem)] pt-[clamp(3rem,8vh,6rem)] pb-16 outline-none md:grid-cols-12 md:gap-12 md:pb-24"
    >
      <CornerFlourish className="absolute top-6 left-3 hidden h-16 w-16 md:block" position="tl" />

      <div className="order-1 md:col-span-6">
        <p className="font-sans text-[0.68rem] tracking-[0.38em] text-rose uppercase">{event.kicker}</p>
        <h1 className="mt-4 font-serif text-[clamp(2.5rem,6vw,5.1rem)] leading-[0.95] font-medium text-rose">
          {event.title}
        </h1>
        <p className="mt-5 flex items-baseline gap-2 whitespace-nowrap">
          <span className="font-serif text-[clamp(1.7rem,6vw,3rem)] leading-[1.15] font-medium text-rose">
            {graduate.fullName.slice(0, -graduate.firstName.length).trim()}
          </span>
          <span className="font-script text-[clamp(1.9rem,6vw,2.9rem)] leading-none text-rose">
            {graduate.firstName}
          </span>
        </p>
        <p className="mt-3 font-sans text-[0.72rem] tracking-[0.32em] text-ink/55 uppercase">
          Student {graduate.classOf}
        </p>
        <p className="mt-1 font-serif text-lg text-ink/70 italic">
          {graduate.honorific} · {school.faculty}
        </p>
        <DividerBloom className="mt-7 mb-6 justify-start" />
        <p className="max-w-md font-sans text-[clamp(0.9rem,1.3vw,1.05rem)] leading-relaxed text-ink/80">
          {copy.heroInvite}
        </p>
        <motion.button
          type="button"
          className="btn-invite mt-8"
          onClick={onExplore}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
        >
          {copy.exploreCta}
        </motion.button>
      </div>

      <div className="relative order-2 mx-auto w-full max-w-[22rem] md:col-span-6 md:mx-0 md:max-w-none">
        <FramedPhoto
          src={hero.src}
          alt={hero.alt}
          objectPosition={hero.objectPosition}
          className="aspect-[3/4] w-full"
        />
        {accent ? (
          <div className="absolute -bottom-6 -left-2 hidden w-[38%] sm:block md:-left-8">
            <FramedPhoto
              src={accent.src}
              alt={accent.alt}
              objectPosition={accent.objectPosition}
              className="aspect-square w-full shadow-[0_16px_30px_-22px_rgba(41,72,95,0.55)]"
            />
          </div>
        ) : null}
        <p className="mt-10 text-center font-sans text-[0.65rem] tracking-[0.22em] text-ink/45 uppercase md:mt-12 md:text-right">
          {school.name}
        </p>
      </div>
    </section>
  )
}
