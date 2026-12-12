import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { CornerFlourish, PetalField } from './ornaments'

export default function OpeningCover({ invitation, onOpenStart, onOpened }) {
  const [phase, setPhase] = useState('idle')
  const reduce = useReducedMotion()
  const onOpenStartRef = useRef(onOpenStart)
  const onOpenedRef = useRef(onOpened)
  const { graduate, copy } = invitation
  const opened = phase !== 'idle'

  useEffect(() => {
    onOpenStartRef.current = onOpenStart
    onOpenedRef.current = onOpened
  }, [onOpenStart, onOpened])

  useEffect(() => {
    if (phase !== 'opening') return undefined
    const revealId = window.setTimeout(() => setPhase('revealed'), reduce ? 0 : 820)
    return () => window.clearTimeout(revealId)
  }, [phase, reduce])

  useEffect(() => {
    if (phase !== 'revealed') return undefined
    const doneId = window.setTimeout(() => onOpenedRef.current?.(), reduce ? 80 : 720)
    return () => window.clearTimeout(doneId)
  }, [phase, reduce])

  function handleOpen() {
    if (phase !== 'idle') return
    onOpenStartRef.current?.()
    if (reduce) {
      setPhase('revealed')
      return
    }
    setPhase('opening')
  }

  return (
    <motion.div
      className={`paper-grain fixed inset-0 z-50 flex min-h-[100svh] items-center justify-center overflow-hidden px-5 py-[max(2.5rem,env(safe-area-inset-top))] pb-[max(2.5rem,env(safe-area-inset-bottom))] ${
        phase === 'revealed' ? 'pointer-events-none' : ''
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: phase === 'revealed' ? 0 : 1, y: phase === 'revealed' ? -10 : 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1] }}
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(235,207,211,0.48), transparent 55%), #FBF7F1',
      }}
      aria-hidden={phase === 'revealed'}
    >
      <PetalField />
      <CornerFlourish className="absolute top-4 left-4 h-20 w-20 md:h-28 md:w-28" position="tl" />
      <CornerFlourish className="absolute top-4 right-4 h-20 w-20 md:h-28 md:w-28" position="tr" />
      <CornerFlourish className="absolute bottom-4 left-4 h-20 w-20 md:h-28 md:w-28" position="bl" />
      <CornerFlourish className="absolute right-4 bottom-4 h-20 w-20 md:h-28 md:w-28" position="br" />

      <motion.div
        className="relative z-[2] flex w-full max-w-md flex-col items-center text-center"
        initial={reduce ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="font-sans text-[0.72rem] tracking-[0.42em] text-rose uppercase"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
        >
          {copy.invitedLabel}
        </motion.p>
        <motion.p
          className="mt-2 font-sans text-[0.66rem] tracking-[0.34em] text-ink/70 uppercase"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.36 }}
        >
          {copy.occasionLabel}
        </motion.p>

        <div
          className={`relative mt-8 mb-8 h-[15.5rem] w-[min(88vw,24rem)] sm:h-[17rem] ${
            opened ? 'overflow-visible' : 'overflow-hidden'
          }`}
          style={{ perspective: '1400px' }}
        >
          <div className="absolute inset-0 rounded-sm border border-[#d9c4b4] bg-[linear-gradient(145deg,#f0dfd1,#e5cbbb)] shadow-[0_28px_55px_-22px_rgba(73,59,57,0.55)]" />
          <div className="absolute inset-[10px] rounded-[2px] bg-[linear-gradient(180deg,#f6ddd9,#fbf7f1_62%)]" />

          <motion.article
            className={`absolute top-[16%] left-1/2 flex h-[122%] w-[84%] -translate-x-1/2 flex-col items-center border border-line/80 bg-paper px-5 pt-7 text-center shadow-[0_12px_28px_-18px_rgba(73,59,57,0.5)] ${
              opened ? 'z-[6]' : 'z-[2]'
            }`}
            animate={opened ? { y: reduce ? -36 : -126, opacity: 1 } : { y: 20, opacity: 0 }}
            aria-hidden={!opened}
            transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1], delay: opened ? 0.12 : 0 }}
          >
            <p className="font-script text-[1.85rem] leading-none text-rose">Celebrate</p>
            <h1 className="mt-2 font-serif text-[clamp(1.55rem,5vw,2.1rem)] leading-tight font-medium text-ink">
              {graduate.fullName}
            </h1>
            <p className="mt-3 max-w-[16rem] font-sans text-[0.8rem] leading-relaxed text-ink/70">
              {copy.openingNote}
            </p>
          </motion.article>

          <div className="absolute inset-x-0 bottom-0 z-[3] h-[49%] border-t border-[#d4b9a6] bg-[linear-gradient(180deg,#ead3c2,#ddc0ad)]" />

          <motion.div
            className="absolute inset-x-0 top-0 z-[4] h-[52%] origin-top"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateX: opened ? (reduce ? 0 : 172) : 0 }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background: 'linear-gradient(180deg, #f7eadc 0%, #d9b7a6 100%)',
                boxShadow: 'inset 0 0 0 1px rgba(198,165,107,0.35)',
                backfaceVisibility: 'hidden',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background: 'linear-gradient(180deg, #e3c4c7, #bd8790)',
                transform: 'rotateX(180deg)',
                backfaceVisibility: 'hidden',
              }}
            />
            <div className="wax-seal absolute top-[58%] left-1/2 z-[5] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
              <span className="font-serif text-sm tracking-widest text-paper">{graduate.classOf}</span>
            </div>
          </motion.div>
        </div>

        <motion.button
          type="button"
          className="btn-invite"
          onClick={handleOpen}
          disabled={phase !== 'idle'}
          initial={reduce ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: phase === 'idle' ? 1 : 0.45, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {copy.openCta}
        </motion.button>
      </motion.div>
    </motion.div>
  )
}
