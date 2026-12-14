import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

function LinenDefs({ idPrefix }) {
  return (
    <defs>
      {/* Woven blue linen fabric pattern matching the tactile slubbed texture */}
      <pattern id={`${idPrefix}-weave`} width="36" height="36" patternUnits="userSpaceOnUse">
        {/* Horizontal weft threads */}
        <path
          d="M0 1.5 H36 M0 5.5 H36 M0 9.5 H36 M0 13.5 H36 M0 17.5 H36 M0 21.5 H36 M0 25.5 H36 M0 29.5 H36 M0 33.5 H36"
          stroke="#ffffff"
          strokeWidth="0.65"
          strokeOpacity="0.12"
        />
        <path
          d="M0 3.5 H36 M0 7.5 H36 M0 11.5 H36 M0 15.5 H36 M0 19.5 H36 M0 23.5 H36 M0 27.5 H36 M0 31.5 H36 M0 35.5 H36"
          stroke="#35526d"
          strokeWidth="0.6"
          strokeOpacity="0.1"
        />
        {/* Vertical warp threads */}
        <path
          d="M1.5 0 V36 M5.5 0 V36 M9.5 0 V36 M13.5 0 V36 M17.5 0 V36 M21.5 0 V36 M25.5 0 V36 M29.5 0 V36 M33.5 0 V36"
          stroke="#ffffff"
          strokeWidth="0.65"
          strokeOpacity="0.11"
        />
        <path
          d="M3.5 0 V36 M7.5 0 V36 M11.5 0 V36 M15.5 0 V36 M19.5 0 V36 M23.5 0 V36 M27.5 0 V36 M31.5 0 V36 M35.5 0 V36"
          stroke="#304c66"
          strokeWidth="0.6"
          strokeOpacity="0.1"
        />
        {/* Natural uneven linen slub accents */}
        <path
          d="M2 11.5 H16 M20 27.5 H34 M7.5 4 V19 M25.5 16 V32"
          stroke="#e8f2fa"
          strokeWidth="0.95"
          strokeOpacity="0.15"
        />
        <path
          d="M10 19.5 H26 M15.5 6 V22 M31.5 10 V28"
          stroke="#2f4a63"
          strokeWidth="0.9"
          strokeOpacity="0.12"
        />
      </pattern>

      <linearGradient id={`${idPrefix}-inner-grad`} x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#c4d8e8" />
        <stop offset="45%" stopColor="#b0c7dc" />
        <stop offset="100%" stopColor="#97b3cc" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-side-left`} x1="0%" y1="45%" x2="100%" y2="55%">
        <stop offset="0%" stopColor="#9ab6ce" />
        <stop offset="68%" stopColor="#8faec8" />
        <stop offset="100%" stopColor="#7c9ab5" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-side-right`} x1="100%" y1="45%" x2="0%" y2="55%">
        <stop offset="0%" stopColor="#9bb7cf" />
        <stop offset="68%" stopColor="#8daac5" />
        <stop offset="100%" stopColor="#7b99b4" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-bottom-grad`} x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#a7c1d7" />
        <stop offset="32%" stopColor="#9bb6ce" />
        <stop offset="100%" stopColor="#8aa7c2" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-flap-grad`} x1="25%" y1="0%" x2="78%" y2="100%">
        <stop offset="0%" stopColor="#acc6dc" />
        <stop offset="48%" stopColor="#a2bdd5" />
        <stop offset="100%" stopColor="#90adc7" />
      </linearGradient>

      <linearGradient id={`${idPrefix}-flap-inner-grad`} x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#b7cde0" />
        <stop offset="100%" stopColor="#cbe0ef" />
      </linearGradient>

      <filter id={`${idPrefix}-fold-blur`} x="-10%" y="-10%" width="120%" height="120%">
        <feGaussianBlur stdDeviation="2.4" />
      </filter>
    </defs>
  )
}

function BotanicalWaxSeal() {
  return (
    <svg
      className="h-full w-full overflow-visible"
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="seal-body-grad" cx="34%" cy="28%" r="74%">
          <stop offset="0%" stopColor="#f2ede4" />
          <stop offset="42%" stopColor="#e3dbd0" />
          <stop offset="78%" stopColor="#cfc6b8" />
          <stop offset="100%" stopColor="#b9b0a1" />
        </radialGradient>

        <radialGradient id="seal-well-grad" cx="38%" cy="34%" r="70%">
          <stop offset="0%" stopColor="#e7e0d4" />
          <stop offset="62%" stopColor="#dbd3c5" />
          <stop offset="100%" stopColor="#c9c0b1" />
        </radialGradient>

        <linearGradient id="seal-ring-grad" x1="28" y1="26" x2="112" y2="114" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#faf7f1" />
          <stop offset="45%" stopColor="#e3dbd0" />
          <stop offset="100%" stopColor="#b2a898" />
        </linearGradient>

        <filter id="seal-cast-shadow" x="-25%" y="-20%" width="150%" height="155%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#273e54" floodOpacity="0.34" />
        </filter>
      </defs>

      {/* Organic hand-pressed melted wax silhouette */}
      <g filter="url(#seal-cast-shadow)">
        <path
          d="M70 11 C82 11 91 16 101 20 C111 24 120 33 122 45 C124 55 129 64 127 76 C125 88 119 101 109 110 C99 119 87 125 74 125 C61 125 50 129 38 122 C26 115 17 104 14 91 C11 78 10 66 14 54 C18 42 20 30 31 22 C42 14 56 11 70 11 Z"
          fill="url(#seal-body-grad)"
        />
        {/* Soft glossy highlight along the top-left melted rim */}
        <path
          d="M22 86 C16 70 18 52 24 38 C32 23 49 15 68 15 C84 15 98 20 109 29"
          stroke="#fbf9f4"
          strokeOpacity="0.62"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Soft inner valley shadow around raised ring */}
        <circle cx="70" cy="70" r="46" stroke="#a69c8c" strokeOpacity="0.32" strokeWidth="2.5" />
      </g>

      {/* Raised circular wax stamp rim */}
      <circle
        cx="70"
        cy="70"
        r="41.5"
        fill="url(#seal-well-grad)"
        stroke="url(#seal-ring-grad)"
        strokeWidth="5.2"
      />
      <circle cx="70" cy="70" r="37" stroke="#b3a998" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="70" cy="70" r="35.6" stroke="#faf7f0" strokeOpacity="0.65" strokeWidth="0.9" />

      {/* Embossed botanical sprig (shadow pass then raised ivory pass) */}
      <g>
        {/* Emboss shadow */}
        <g
          transform="translate(1.2 1.4)"
          stroke="#a39887"
          fill="#a39887"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.72"
        >
          <path d="M61 98 C64 81 69 64 76 42" fill="none" strokeWidth="2.1" />
          <path d="M64 78 C57 73 53 66 54 58" fill="none" strokeWidth="1.5" />
          <path d="M67 66 C60 60 55 54 56 46" fill="none" strokeWidth="1.4" />
          <path d="M68 74 C76 70 83 66 88 59" fill="none" strokeWidth="1.45" />
          <path d="M72 58 C79 54 84 49 87 43" fill="none" strokeWidth="1.35" />

          <ellipse cx="52" cy="73" rx="3.4" ry="6.2" transform="rotate(-48 52 73)" />
          <ellipse cx="54" cy="61" rx="3" ry="5.5" transform="rotate(-30 54 61)" />
          <ellipse cx="80" cy="73" rx="3.3" ry="5.8" transform="rotate(52 80 73)" />
          <ellipse cx="86" cy="64" rx="2.9" ry="5" transform="rotate(36 86 64)" />
          <ellipse cx="64" cy="52" rx="2.7" ry="4.8" transform="rotate(-24 64 52)" />

          <circle cx="56" cy="45" r="2.7" />
          <circle cx="52" cy="49" r="2.2" />
          <circle cx="60" cy="43" r="2.1" />
          <circle cx="76" cy="39" r="2.8" />
          <circle cx="81" cy="41" r="2.4" />
          <circle cx="71" cy="41" r="2.2" />
          <circle cx="88" cy="42" r="2.4" />
          <circle cx="84" cy="47" r="2.1" />
          <circle cx="89" cy="57" r="2.2" />
        </g>

        {/* Raised cream-ivory embossed sprig */}
        <g stroke="#efe9de" fill="#ede7dc" strokeLinecap="round" strokeLinejoin="round">
          <path d="M61 98 C64 81 69 64 76 42" fill="none" strokeWidth="2.1" />
          <path d="M64 78 C57 73 53 66 54 58" fill="none" strokeWidth="1.5" />
          <path d="M67 66 C60 60 55 54 56 46" fill="none" strokeWidth="1.4" />
          <path d="M68 74 C76 70 83 66 88 59" fill="none" strokeWidth="1.45" />
          <path d="M72 58 C79 54 84 49 87 43" fill="none" strokeWidth="1.35" />

          <ellipse cx="52" cy="73" rx="3.4" ry="6.2" transform="rotate(-48 52 73)" />
          <ellipse cx="54" cy="61" rx="3" ry="5.5" transform="rotate(-30 54 61)" />
          <ellipse cx="80" cy="73" rx="3.3" ry="5.8" transform="rotate(52 80 73)" />
          <ellipse cx="86" cy="64" rx="2.9" ry="5" transform="rotate(36 86 64)" />
          <ellipse cx="64" cy="52" rx="2.7" ry="4.8" transform="rotate(-24 64 52)" />

          <circle cx="56" cy="45" r="2.7" />
          <circle cx="52" cy="49" r="2.2" />
          <circle cx="60" cy="43" r="2.1" />
          <circle cx="76" cy="39" r="2.8" />
          <circle cx="81" cy="41" r="2.4" />
          <circle cx="71" cy="41" r="2.2" />
          <circle cx="88" cy="42" r="2.4" />
          <circle cx="84" cy="47" r="2.1" />
          <circle cx="89" cy="57" r="2.2" />
        </g>

        {/* Subtle crisp top-left highlight */}
        <g transform="translate(-0.5 -0.6)" stroke="#fbf8f2" fill="none" strokeLinecap="round" opacity="0.55">
          <path d="M61 98 C64 81 69 64 76 42" strokeWidth="0.7" />
          <circle cx="76" cy="39" r="1.4" />
          <circle cx="56" cy="45" r="1.3" />
          <circle cx="88" cy="42" r="1.1" />
        </g>
      </g>
    </svg>
  )
}

function formatShortDate(dateISO) {
  const date = new Date(dateISO)
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  return `${day} · ${month} · ${year}`
}

export default function OpeningCover({ invitation, onOpenStart, onOpened }) {
  // Phases: 'idle' -> 'opening' -> 'rising' -> 'presenting' -> 'entering'
  const [phase, setPhase] = useState('idle')
  const [hovered, setHovered] = useState(false)
  const [flapBehind, setFlapBehind] = useState(false)
  const [letterFront, setLetterFront] = useState(false)
  const reduce = useReducedMotion()
  const onOpenStartRef = useRef(onOpenStart)
  const onOpenedRef = useRef(onOpened)

  const { graduate, event, copy, school } = invitation

  useEffect(() => {
    onOpenStartRef.current = onOpenStart
    onOpenedRef.current = onOpened
  }, [onOpenStart, onOpened])

  useEffect(() => {
    if (phase === 'idle') return undefined

    const timers = []

    if (phase === 'opening') {
      timers.push(window.setTimeout(() => setFlapBehind(true), 330))
      timers.push(window.setTimeout(() => setPhase('rising'), 520))
    } else if (phase === 'rising') {
      timers.push(window.setTimeout(() => setLetterFront(true), 520))
      timers.push(window.setTimeout(() => setPhase('presenting'), 760))
    } else if (phase === 'presenting') {
      timers.push(window.setTimeout(() => setPhase('entering'), reduce ? 450 : 880))
    } else if (phase === 'entering') {
      timers.push(window.setTimeout(() => onOpenedRef.current?.(), reduce ? 220 : 540))
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [phase, reduce])

  function handleOpen() {
    if (phase !== 'idle') return
    setHovered(false)
    onOpenStartRef.current?.()
    if (reduce) {
      setFlapBehind(true)
      setLetterFront(true)
      setPhase('presenting')
      return
    }
    setPhase('opening')
  }

  const isIdle = phase === 'idle'
  const isEnvelopeDropping = phase === 'rising' || phase === 'presenting' || phase === 'entering'
  const isEnvelopeHidden = phase === 'presenting' || phase === 'entering'
  const isEntering = phase === 'entering'

  const envelopeY = phase === 'rising' ? '44%' : isEnvelopeHidden ? '70%' : '0%'
  const envelopeTransition = {
    duration: isEnvelopeDropping ? 0.76 : 0.35,
    ease: [0.22, 1, 0.36, 1],
  }

  const letterAnimate =
    phase === 'idle'
      ? { y: '0%', scale: 0.95, opacity: 1 }
      : phase === 'opening'
        ? { y: '-12%', scale: 0.97, opacity: 1 }
        : phase === 'rising'
          ? { y: '-48%', scale: 1.01, opacity: 1 }
          : phase === 'presenting'
            ? { y: '0%', scale: 1.08, opacity: 1 }
            : { y: '-4%', scale: 1.16, opacity: 0 }

  return (
    <motion.div
      className={`linen-backdrop fixed inset-0 z-50 isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 py-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] ${
        isEntering ? 'pointer-events-none' : ''
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: isEntering ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: isEntering ? 0.52 : 0.45, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={isEntering}
    >
      <div className="sky-clouds" aria-hidden="true">
        <span className="sky-star sky-star-one" />
        <span className="sky-star sky-star-two" />
        <span className="sky-star sky-star-three" />
        <span className="sky-heart sky-heart-one" />
        <span className="sky-heart sky-heart-two" />
        <span className="sky-heart sky-heart-three" />
      </div>
      <motion.div
        className="linen-envelope-stage"
        initial={reduce ? false : { opacity: 0, y: 18, scale: 0.97 }}
        animate={{
          opacity: 1,
          y: isIdle && hovered && !reduce ? -4 : 0,
          scale: 1,
        }}
        transition={{ duration: isIdle && hovered ? 0.3 : 0.72, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Interactive trigger button covering the envelope while idle */}
        {isIdle ? (
          <button
            type="button"
            className="linen-envelope-trigger"
            onClick={handleOpen}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            aria-label={copy.openCta}
          />
        ) : null}

        {/* Layer 1: Envelope inner back wall */}
        <motion.div
          className="linen-layer linen-layer--back"
          style={{ zIndex: 1 }}
          animate={{
            y: envelopeY,
            opacity: isEnvelopeHidden ? 0 : 1,
            scale: isEnvelopeHidden ? 0.94 : 1,
          }}
          transition={envelopeTransition}
          aria-hidden="true"
        >
          <svg viewBox="0 0 620 390" className="h-full w-full" fill="none">
            <LinenDefs idPrefix="env-back" />
            <rect x="0" y="0" width="620" height="390" rx="5" fill="url(#env-back-inner-grad)" />
            <rect x="0" y="0" width="620" height="390" rx="5" fill="url(#env-back-weave)" />
            {/* Subtle inner V-shadow inside pocket mouth */}
            <path d="M0 0 L310 184 L620 0 V390 H0 Z" fill="#526f89" fillOpacity="0.14" />
          </svg>
        </motion.div>

        {/* Layer 2 -> 5: Inner Invitation Letter Card rising out of the envelope */}
        <motion.article
          className="linen-letter"
          style={{ zIndex: letterFront ? 5 : 2 }}
          initial={false}
          animate={letterAnimate}
          transition={{
            duration: phase === 'entering' ? 0.52 : 0.78,
            ease: [0.22, 1, 0.36, 1],
          }}
          aria-hidden={phase === 'idle'}
        >
          <div className="linen-letter__inner">
            <div className="linen-letter__frame" aria-hidden="true" />
            <p className="linen-letter__kicker">{copy.occasionLabel}</p>
            <h1 className="linen-letter__title">{event.title}</h1>
            <div className="linen-letter__divider" aria-hidden="true">
              <span />
              <i />
              <span />
            </div>
            <p className="linen-letter__name">{graduate.fullName}</p>
            <p className="linen-letter__meta">
              {school.name} · {graduate.classOf}
            </p>
            <p className="linen-letter__date">
              {formatShortDate(event.dateISO)} · {event.timezone}
            </p>
          </div>
        </motion.article>

        {/* Layer 3: Front pocket (left + right + bottom flaps with open top V-notch) */}
        <motion.div
          className="linen-layer linen-layer--pocket"
          style={{ zIndex: 3 }}
          animate={{
            y: envelopeY,
            opacity: isEnvelopeHidden ? 0 : 1,
            scale: isEnvelopeHidden ? 0.94 : 1,
          }}
          transition={envelopeTransition}
          aria-hidden="true"
        >
          <svg viewBox="0 0 620 390" className="h-full w-full" fill="none">
            <LinenDefs idPrefix="env-pocket" />

            {/* Left side flap */}
            <path d="M0 0 L248 195 L0 390 Z" fill="url(#env-pocket-side-left)" />
            <path d="M0 0 L248 195 L0 390 Z" fill="url(#env-pocket-weave)" />

            {/* Right side flap */}
            <path d="M620 0 L372 195 L620 390 Z" fill="url(#env-pocket-side-right)" />
            <path d="M620 0 L372 195 L620 390 Z" fill="url(#env-pocket-weave)" />

            {/* Soft crease shadow under bottom flap diagonal edges */}
            <g filter="url(#env-pocket-fold-blur)" opacity="0.34">
              <path
                d="M0 390 L236 164 Q310 132 384 164 L620 390"
                stroke="#39556f"
                strokeWidth="7"
                fill="none"
              />
            </g>

            {/* Bottom flap */}
            <path
              d="M0 390 L236 165 Q310 134 384 165 L620 390 Z"
              fill="url(#env-pocket-bottom-grad)"
            />
            <path
              d="M0 390 L236 165 Q310 134 384 165 L620 390 Z"
              fill="url(#env-pocket-weave)"
            />

            {/* Crisp folded edge highlight & shadow seam along bottom flap */}
            <path
              d="M2 389 L236 166 Q310 135 384 166 L618 389"
              stroke="#d6e6f2"
              strokeOpacity="0.64"
              strokeWidth="1.25"
              fill="none"
            />
            <path
              d="M0 388 L236 164 Q310 133 384 164 L620 388"
              stroke="#58748f"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              fill="none"
            />
          </svg>
        </motion.div>

        {/* Layer 4 -> 1: 3D Top Flap */}
        <motion.div
          className="linen-flap-positioner"
          style={{ zIndex: flapBehind ? 1 : 4 }}
          animate={{
            y: envelopeY,
            opacity: isEnvelopeHidden ? 0 : 1,
            scale: isEnvelopeHidden ? 0.94 : 1,
          }}
          transition={envelopeTransition}
          aria-hidden="true"
        >
          <motion.div
            className="linen-flap-3d"
            initial={false}
            animate={{ rotateX: phase === 'idle' ? 0 : 180 }}
            transition={{
              duration: reduce ? 0.01 : 0.68,
              delay: phase === 'opening' && !reduce ? 0.06 : 0,
              ease: [0.32, 0.04, 0.24, 1],
            }}
          >
            {/* Front face of top flap */}
            <div className="linen-flap-face linen-flap-face--front">
              <svg viewBox="0 0 620 390" className="h-full w-full overflow-visible" fill="none">
                <LinenDefs idPrefix="env-flap-f" />
                <defs>
                  <filter id="flap-drop" x="-8%" y="-6%" width="116%" height="124%">
                    <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#2f4b66" floodOpacity="0.32" />
                  </filter>
                </defs>
                <g filter="url(#flap-drop)">
                  <path
                    d="M0 0 H620 C618 24 609 41 592 58 L334 256 Q310 274 286 256 L28 58 C11 41 2 24 0 0 Z"
                    fill="url(#env-flap-f-flap-grad)"
                  />
                  <path
                    d="M0 0 H620 C618 24 609 41 592 58 L334 256 Q310 274 286 256 L28 58 C11 41 2 24 0 0 Z"
                    fill="url(#env-flap-f-weave)"
                  />
                  {/* Subtle edge highlight along the top flap cut */}
                  <path
                    d="M1 1 C3 24 12 41 28 58 L286 256 Q310 274 334 256 L592 58 C608 41 617 24 619 1"
                    stroke="#dceaf4"
                    strokeOpacity="0.54"
                    strokeWidth="1.15"
                    fill="none"
                  />
                </g>
              </svg>
            </div>

            {/* Inner back face of top flap (seen after flipping open) */}
            <div className="linen-flap-face linen-flap-face--back">
              <svg viewBox="0 0 620 390" className="h-full w-full" fill="none">
                <LinenDefs idPrefix="env-flap-b" />
                <path
                  d="M0 0 H620 C618 24 609 41 592 58 L334 256 Q310 274 286 256 L28 58 C11 41 2 24 0 0 Z"
                  fill="url(#env-flap-b-flap-inner-grad)"
                />
                <path
                  d="M0 0 H620 C618 24 609 41 592 58 L334 256 Q310 274 286 256 L28 58 C11 41 2 24 0 0 Z"
                  fill="url(#env-flap-b-weave)"
                />
              </svg>
            </div>
          </motion.div>
        </motion.div>

        {/* Layer 5: Ivory Botanical Wax Seal */}
        <div className="linen-wax-seal" style={{ zIndex: 5 }} aria-hidden="true">
          <motion.div
            className="h-full w-full"
            initial={false}
            animate={
              phase === 'idle'
                ? { scale: 1, y: 0, opacity: 1 }
                : { scale: 0.84, y: -12, opacity: 0 }
            }
            transition={{ duration: reduce ? 0.01 : 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <BotanicalWaxSeal />
          </motion.div>
        </div>
      </motion.div>

      <motion.p
        className="mt-6 font-sans text-[0.7rem] tracking-[0.26em] text-ink/55 uppercase select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isIdle ? 1 : 0 }}
        transition={{ duration: 0.35, delay: isIdle ? 0.4 : 0 }}
        aria-hidden={!isIdle}
      >
        Chạm vào phong bì để mở thiệp
      </motion.p>
    </motion.div>
  )
}
