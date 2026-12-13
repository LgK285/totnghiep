import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

export default function OpeningCover({ invitation, onOpenStart, onOpened }) {
  const [phase, setPhase] = useState('idle')
  const reduce = useReducedMotion()
  const onOpenStartRef = useRef(onOpenStart)
  const onOpenedRef = useRef(onOpened)
  const { copy } = invitation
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
      className={`paper-grain outer-satin fixed inset-0 z-50 flex min-h-[100svh] items-center justify-center overflow-hidden px-3 py-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] ${
        phase === 'revealed' ? 'pointer-events-none' : ''
      }`}
      initial={{ opacity: 0 }}
      animate={{ opacity: phase === 'revealed' ? 0 : 1, y: phase === 'revealed' ? -10 : 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={phase === 'revealed'}
    >
      <motion.div
        className="relative z-[2] w-full max-w-[36rem]"
        initial={reduce ? false : { opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="invitation-envelope"
          animate={opened ? { y: reduce ? -8 : -22, scale: 0.985 } : { y: 0, scale: 1 }}
          transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Back & lower pocket of the light-blue envelope */}
          <div className="invitation-envelope__back" aria-hidden="true">
            <svg
              className="invitation-envelope__svg"
              viewBox="0 0 600 570"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="env-body-grad" x1="40" y1="20" x2="560" y2="560" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#e3eef5" />
                  <stop offset="48%" stopColor="#d5e4ee" />
                  <stop offset="100%" stopColor="#c9dbe7" />
                </linearGradient>
                <linearGradient id="env-pocket-left" x1="0" y1="360" x2="290" y2="570" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#d3e2ec" />
                  <stop offset="100%" stopColor="#dfe9f1" />
                </linearGradient>
                <linearGradient id="env-pocket-right" x1="600" y1="360" x2="310" y2="570" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#d1e0eb" />
                  <stop offset="100%" stopColor="#dce7f0" />
                </linearGradient>
                <linearGradient id="env-pocket-bottom" x1="300" y1="440" x2="300" y2="570" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#dce8f0" />
                  <stop offset="70%" stopColor="#d2e1ec" />
                  <stop offset="100%" stopColor="#c4d5e2" />
                </linearGradient>
                <filter id="flap-shadow" x="-6%" y="-6%" width="112%" height="118%">
                  <feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#4b6f8a" floodOpacity="0.18" />
                </filter>
              </defs>

              {/* Outer envelope rectangle */}
              <rect x="0" y="0" width="600" height="570" rx="4" fill="url(#env-body-grad)" />

              {/* Side & bottom pocket folds */}
              <path d="M0 345 L300 562 L0 568 Z" fill="url(#env-pocket-left)" />
              <path d="M600 345 L300 562 L600 568 Z" fill="url(#env-pocket-right)" />
              <path d="M10 566 Q 170 462 300 440 Q 430 462 590 566 Z" fill="url(#env-pocket-bottom)" />

              {/* Crisp subtle fold creases */}
              <path
                d="M10 566 L236 426 M590 566 L364 426"
                stroke="#9db7ca"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
              <path
                d="M12 567 L236 428 M588 567 L364 428"
                stroke="#f5fafe"
                strokeOpacity="0.55"
                strokeWidth="1"
              />

              {/* Subtle shadow cast onto envelope pocket by top flap */}
              <path
                d="M16 18 H584 V328 Q584 345 568 352 L300 468 L32 352 Q16 345 16 328 Z"
                fill="#dbe6ee"
                filter="url(#flap-shadow)"
              />
            </svg>
          </div>

          {/* Top white watercolor flap + interactive content */}
          <motion.article
            className="invitation-card"
            animate={opened ? { y: reduce ? -18 : -42, opacity: 0.94 } : { y: 0, opacity: 1 }}
            transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1], delay: opened ? 0.08 : 0 }}
          >
            <svg
              className="invitation-card__art"
              viewBox="0 0 600 570"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="flap-clip">
                  <path d="M16 16 H584 V328 Q584 345 568 352 L304 466 Q300 468 296 466 L32 352 Q16 345 16 328 Z" />
                </clipPath>

                <linearGradient id="flap-paper" x1="300" y1="16" x2="300" y2="468" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#fdfefe" />
                  <stop offset="72%" stopColor="#f8fbfd" />
                  <stop offset="100%" stopColor="#f2f7fa" />
                </linearGradient>

                <filter id="wc-soft" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="10" />
                </filter>
                <filter id="wc-edge" x="-15%" y="-15%" width="130%" height="130%">
                  <feGaussianBlur stdDeviation="4" />
                </filter>

                <linearGradient id="gold-frame-grad" x1="30" y1="30" x2="570" y2="450" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#c9aa6c" />
                  <stop offset="35%" stopColor="#b08e4f" />
                  <stop offset="68%" stopColor="#d3b679" />
                  <stop offset="100%" stopColor="#a78548" />
                </linearGradient>

                <linearGradient id="ribbon-satin-main" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#eff7fd" />
                  <stop offset="28%" stopColor="#c1dbed" />
                  <stop offset="52%" stopColor="#8db5d3" />
                  <stop offset="78%" stopColor="#d7eaf6" />
                  <stop offset="100%" stopColor="#7fa7c6" />
                </linearGradient>
                <linearGradient id="ribbon-satin-loop" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#f5fafe" />
                  <stop offset="45%" stopColor="#b7d4e8" />
                  <stop offset="100%" stopColor="#759dbe" />
                </linearGradient>
                <linearGradient id="ribbon-satin-left" x1="15" y1="215" x2="170" y2="410" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#e5f2fa" />
                  <stop offset="35%" stopColor="#b1cfe4" />
                  <stop offset="68%" stopColor="#dcecf6" />
                  <stop offset="100%" stopColor="#8db4d1" />
                </linearGradient>
                <filter id="ribbon-shadow" x="-20%" y="-20%" width="145%" height="145%">
                  <feDropShadow dx="-1" dy="3" stdDeviation="3" floodColor="#466984" floodOpacity="0.24" />
                </filter>

                <linearGradient id="cap-top" x1="258" y1="298" x2="344" y2="330" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#496580" />
                  <stop offset="55%" stopColor="#2c455d" />
                  <stop offset="100%" stopColor="#1e3449" />
                </linearGradient>
                <linearGradient id="cap-crown" x1="274" y1="322" x2="326" y2="346" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3c5771" />
                  <stop offset="50%" stopColor="#263f57" />
                  <stop offset="100%" stopColor="#1a2f43" />
                </linearGradient>
                <linearGradient id="tassel-gold" x1="330" y1="316" x2="338" y2="358" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ebd18d" />
                  <stop offset="55%" stopColor="#c7a359" />
                  <stop offset="100%" stopColor="#9e7c3a" />
                </linearGradient>

                <path id="thiep-moi-arc" d="M 175 104 Q 300 66 425 104" />
              </defs>

              {/* Base white flap */}
              <path
                d="M16 16 H584 V328 Q584 345 568 352 L304 466 Q300 468 296 466 L32 352 Q16 345 16 328 Z"
                fill="url(#flap-paper)"
              />

              {/* Clipped watercolor washes, speckles, gold frame, and left ribbon */}
              <g clipPath="url(#flap-clip)">
                {/* Top-left blue watercolor cloud */}
                <g filter="url(#wc-soft)" opacity="0.72">
                  <ellipse cx="62" cy="52" rx="85" ry="58" fill="#c7e0f0" />
                  <ellipse cx="122" cy="78" rx="68" ry="44" fill="#b7d5e9" />
                  <ellipse cx="38" cy="112" rx="62" ry="52" fill="#d3e7f4" />
                  <ellipse cx="94" cy="36" rx="54" ry="36" fill="#a8cbe3" opacity="0.65" />
                </g>
                <g filter="url(#wc-edge)" opacity="0.34">
                  <path d="M12 20 Q85 18 135 55 Q172 82 135 112 Q88 140 35 128 Q8 115 12 20 Z" fill="#b7d4e8" />
                </g>

                {/* Top-right blue watercolor cloud */}
                <g filter="url(#wc-soft)" opacity="0.72">
                  <ellipse cx="536" cy="56" rx="86" ry="62" fill="#c5deef" />
                  <ellipse cx="478" cy="80" rx="66" ry="46" fill="#b4d3e8" />
                  <ellipse cx="562" cy="128" rx="56" ry="58" fill="#d2e7f4" />
                  <ellipse cx="515" cy="40" rx="52" ry="34" fill="#a5c9e1" opacity="0.6" />
                </g>
                <g filter="url(#wc-edge)" opacity="0.32">
                  <path d="M588 18 Q512 22 465 56 Q436 86 472 115 Q522 146 575 135 Q592 105 588 18 Z" fill="#b4d2e7" />
                </g>

                {/* Mid/Bottom-left blue watercolor cloud */}
                <g filter="url(#wc-soft)" opacity="0.68">
                  <ellipse cx="48" cy="310" rx="76" ry="64" fill="#c5deef" />
                  <ellipse cx="105" cy="356" rx="72" ry="48" fill="#b4d2e7" />
                  <ellipse cx="165" cy="390" rx="58" ry="38" fill="#d3e7f4" />
                </g>

                {/* Mid/Bottom-right blue watercolor cloud */}
                <g filter="url(#wc-soft)" opacity="0.72">
                  <ellipse cx="550" cy="316" rx="76" ry="66" fill="#c1dced" />
                  <ellipse cx="496" cy="364" rx="78" ry="52" fill="#aecfe5" />
                  <ellipse cx="430" cy="396" rx="64" ry="42" fill="#cee5f3" />
                  <ellipse cx="545" cy="245" rx="48" ry="46" fill="#d8ebf6" />
                </g>

                {/* Soft faint wash behind bouquet */}
                <g filter="url(#wc-soft)" opacity="0.38">
                  <ellipse cx="300" cy="388" rx="140" ry="46" fill="#d8eaf5" />
                </g>

                {/* Subtle gold watercolor splatter dots */}
                <g fill="#c9a863">
                  <circle cx="88" cy="54" r="1.4" opacity="0.55" />
                  <circle cx="98" cy="68" r="1" opacity="0.45" />
                  <circle cx="76" cy="74" r="1.8" opacity="0.5" />
                  <circle cx="114" cy="48" r="1.1" opacity="0.4" />
                  <circle cx="486" cy="52" r="1.4" opacity="0.55" />
                  <circle cx="498" cy="64" r="2" opacity="0.6" />
                  <circle cx="512" cy="76" r="1.1" opacity="0.45" />
                  <circle cx="472" cy="78" r="1.3" opacity="0.45" />
                  <circle cx="536" cy="112" r="1.5" opacity="0.5" />
                  <circle cx="494" cy="108" r="1" opacity="0.45" />
                  <circle cx="518" cy="336" r="1.6" opacity="0.5" />
                  <circle cx="532" cy="322" r="1.1" opacity="0.45" />
                  <circle cx="482" cy="348" r="1.3" opacity="0.4" />
                  <circle cx="96" cy="316" r="1.2" opacity="0.45" />
                  <circle cx="114" cy="328" r="1.6" opacity="0.45" />
                  <circle cx="132" cy="245" r="1.2" opacity="0.38" />
                </g>

                {/* Double gold frame with classic notched top corners */}
                <path
                  d="M46 31 H554 A15 15 0 0 0 569 46 V324 Q569 337 556 343 L300 453 L44 343 Q31 337 31 324 V46 A15 15 0 0 0 46 31 Z"
                  stroke="url(#gold-frame-grad)"
                  strokeWidth="1.45"
                  fill="none"
                />
                <path
                  d="M50.4 36 H549.6 A20 20 0 0 0 564 50.4 V321 Q564 332 552 337 L300 446 L48 337 Q36 332 36 321 V50.4 A20 20 0 0 0 50.4 36 Z"
                  stroke="url(#gold-frame-grad)"
                  strokeWidth="0.85"
                  strokeOpacity="0.82"
                  fill="none"
                />

                {/* Bottom-left satin ribbon tail draping across the lower-left flap corner */}
                <g filter="url(#ribbon-shadow)">
                  <path
                    d="M14 214 C36 266 76 326 142 388 L170 412 L152 408 C102 358 54 302 14 236 Z"
                    fill="url(#ribbon-satin-left)"
                  />
                  <path
                    d="M15 220 C38 272 80 330 144 392"
                    stroke="#ffffff"
                    strokeOpacity="0.72"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 231 C42 286 88 342 154 405"
                    stroke="#6f96b6"
                    strokeOpacity="0.45"
                    strokeWidth="0.9"
                  />
                </g>
              </g>

              {/* Curved "THIỆP MỜI" + symmetric gold flourishes */}
              <text
                fill="#284c6f"
                fontFamily="var(--font-serif)"
                fontSize="29"
                fontWeight="600"
                letterSpacing="2.4"
              >
                <textPath href="#thiep-moi-arc" startOffset="50%" textAnchor="middle">
                  THIỆP MỜI
                </textPath>
              </text>

              {/* Left gold flourish */}
              <g stroke="#c2a162" strokeWidth="1.15" strokeLinecap="round" fill="none">
                <path d="M168 96 C180 96 186 89 194 92 C201 95 204 102 197 104 C191 106 188 100 193 97" />
                <path d="M174 103 C186 104 198 100 209 94" strokeOpacity="0.75" strokeWidth="0.9" />
              </g>
              {/* Right gold flourish */}
              <g stroke="#c2a162" strokeWidth="1.15" strokeLinecap="round" fill="none">
                <path d="M432 96 C420 96 414 89 406 92 C399 95 396 102 403 104 C409 106 412 100 407 97" />
                <path d="M426 103 C414 104 402 100 391 94" strokeOpacity="0.75" strokeWidth="0.9" />
              </g>

              {/* Gold 4-point starbursts & tiny stars */}
              <g fill="#c9a861">
                {/* Large left starburst */}
                <path d="M90 196 L92.6 207.4 L104 210 L92.6 212.6 L90 224 L87.4 212.6 L76 210 L87.4 207.4 Z" />
                <path d="M84 204 L96 216 M96 204 L84 216" stroke="#c9a861" strokeWidth="0.9" strokeLinecap="round" />
                <circle cx="102" cy="198" r="1.3" opacity="0.8" />
                <circle cx="78" cy="222" r="1" opacity="0.7" />
                {/* Top-left small star */}
                <path d="M116 86 L117.4 90.6 L122 92 L117.4 93.4 L116 98 L114.6 93.4 L110 92 L114.6 90.6 Z" opacity="0.85" />
                {/* Lower-left small star */}
                <path d="M95 270 L96.4 274.6 L101 276 L96.4 277.4 L95 282 L93.6 277.4 L89 276 L93.6 274.6 Z" opacity="0.8" />
                {/* Right side stars */}
                <path d="M518 266 L520 273 L527 275 L520 277 L518 284 L516 277 L509 275 L516 273 Z" />
                <path d="M494 316 L495.5 321.5 L501 323 L495.5 324.5 L494 330 L492.5 324.5 L487 323 L492.5 321.5 Z" opacity="0.85" />
                <circle cx="484" cy="260" r="1.4" opacity="0.75" />
              </g>

              {/* Single pastel blue butterfly on the right */}
              <g transform="translate(476 214) rotate(-24)">
                <path
                  d="M-1 -2 C-9 -17 -22 -24 -27 -17 C-32 -10 -24 5 -13 8 C-7 10 -2 6 -1 1 Z"
                  fill="#cde1f1"
                  fillOpacity="0.9"
                  stroke="#7f9fb8"
                  strokeWidth="0.9"
                />
                <path
                  d="M1 -2 C9 -17 22 -24 27 -17 C32 -10 24 5 13 8 C7 10 2 6 1 1 Z"
                  fill="#dcebf6"
                  fillOpacity="0.9"
                  stroke="#7f9fb8"
                  strokeWidth="0.9"
                />
                <path
                  d="M-1 2 C-10 3 -20 9 -18 17 C-16 24 -4 23 -1 14 Z"
                  fill="#bfd7ea"
                  fillOpacity="0.88"
                  stroke="#7f9fb8"
                  strokeWidth="0.85"
                />
                <path
                  d="M1 2 C10 3 20 9 18 17 C16 24 4 23 1 14 Z"
                  fill="#cfe2f1"
                  fillOpacity="0.88"
                  stroke="#7f9fb8"
                  strokeWidth="0.85"
                />
                {/* Wing veins */}
                <path
                  d="M-2 -1 C-9 -8 -16 -12 -23 -14 M-2 0 C-9 -4 -17 -4 -23 -2 M2 -1 C9 -8 16 -12 23 -14 M2 0 C9 -4 17 -4 23 -2 M-2 5 C-8 8 -13 12 -15 16 M2 5 C8 8 13 12 15 16"
                  stroke="#8ba8bf"
                  strokeWidth="0.65"
                  strokeOpacity="0.7"
                />
                {/* Body & antennae */}
                <ellipse cx="0" cy="4" rx="1.6" ry="8.5" fill="#5e7c94" />
                <path
                  d="M-0.6 -4 C-3 -10 -5 -12 -8 -13 M0.6 -4 C3 -10 5 -12 8 -13"
                  stroke="#5e7c94"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />
              </g>

              {/* Floral crescent wreath + Graduation Cap at bottom center */}
              <g>
                {/* Sweeping olive/eucalyptus stems */}
                <g stroke="#7b967b" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M276 384 C220 356 164 316 112 246" />
                  <path d="M262 390 C216 378 166 364 118 332" />
                  <path d="M324 384 C380 356 436 316 488 246" />
                  <path d="M338 390 C384 378 434 364 482 332" />
                  <path d="M286 388 C264 396 238 408 214 416" strokeWidth="1.3" />
                  <path d="M314 388 C336 396 362 408 386 416" strokeWidth="1.3" />
                </g>

                {/* Sage / olive leaves left branch */}
                <g fill="#a4bda0" stroke="#7c967a" strokeWidth="0.6">
                  <ellipse cx="118" cy="254" rx="5" ry="12" transform="rotate(-38 118 254)" />
                  <ellipse cx="144" cy="270" rx="5.5" ry="13" transform="rotate(-76 144 270)" />
                  <ellipse cx="136" cy="296" rx="5.5" ry="13" transform="rotate(-12 136 296)" />
                  <ellipse cx="168" cy="306" rx="5.5" ry="14" transform="rotate(-68 168 306)" />
                  <ellipse cx="154" cy="338" rx="6" ry="14" transform="rotate(-20 154 338)" />
                  <ellipse cx="192" cy="340" rx="6" ry="14" transform="rotate(-66 192 340)" />
                  <ellipse cx="132" cy="344" rx="5.5" ry="12.5" transform="rotate(-82 132 344)" />
                  <ellipse cx="182" cy="370" rx="6.5" ry="15" transform="rotate(-24 182 370)" />
                  <ellipse cx="218" cy="370" rx="6" ry="14" transform="rotate(-62 218 370)" />
                  <ellipse cx="240" cy="400" rx="7" ry="15" transform="rotate(-14 240 400)" fill="#8fa98d" />
                  <ellipse cx="210" cy="396" rx="6" ry="13" transform="rotate(-48 210 396)" fill="#98b295" />
                </g>

                {/* Sage / olive leaves right branch */}
                <g fill="#a4bda0" stroke="#7c967a" strokeWidth="0.6">
                  <ellipse cx="482" cy="254" rx="5" ry="12" transform="rotate(38 482 254)" />
                  <ellipse cx="456" cy="270" rx="5.5" ry="13" transform="rotate(76 456 270)" />
                  <ellipse cx="464" cy="296" rx="5.5" ry="13" transform="rotate(12 464 296)" />
                  <ellipse cx="432" cy="306" rx="5.5" ry="14" transform="rotate(68 432 306)" />
                  <ellipse cx="446" cy="338" rx="6" ry="14" transform="rotate(20 446 338)" />
                  <ellipse cx="408" cy="340" rx="6" ry="14" transform="rotate(66 408 340)" />
                  <ellipse cx="468" cy="344" rx="5.5" ry="12.5" transform="rotate(82 468 344)" />
                  <ellipse cx="418" cy="370" rx="6.5" ry="15" transform="rotate(24 418 370)" />
                  <ellipse cx="382" cy="370" rx="6" ry="14" transform="rotate(62 382 370)" />
                  <ellipse cx="360" cy="400" rx="7" ry="15" transform="rotate(14 360 400)" fill="#8fa98d" />
                  <ellipse cx="390" cy="396" rx="6" ry="13" transform="rotate(48 390 396)" fill="#98b295" />
                </g>

                {/* Tiny golden seed/wheat sprigs */}
                <g fill="#d5bc83" stroke="#b99c5d" strokeWidth="0.5">
                  <path d="M180 356 L160 368 M420 356 L440 368 M224 388 L206 406 M376 388 L394 406" fill="none" strokeWidth="0.9" />
                  <ellipse cx="164" cy="364" rx="2" ry="3.8" transform="rotate(-40 164 364)" />
                  <ellipse cx="154" cy="368" rx="2" ry="3.8" transform="rotate(-55 154 368)" />
                  <ellipse cx="436" cy="364" rx="2" ry="3.8" transform="rotate(40 436 364)" />
                  <ellipse cx="446" cy="368" rx="2" ry="3.8" transform="rotate(55 446 368)" />
                  <ellipse cx="212" cy="402" rx="2.2" ry="4" transform="rotate(-35 212 402)" />
                  <ellipse cx="388" cy="402" rx="2.2" ry="4" transform="rotate(35 388 402)" />
                </g>

                {/* Hydrangea cluster (left-center) */}
                <g>
                  <circle cx="256" cy="368" r="24" fill="#9bc0df" fillOpacity="0.45" />
                  {[
                    [242, 354, '#b8d6ee'],
                    [258, 350, '#a6cae7'],
                    [272, 358, '#c8e1f4'],
                    [236, 368, '#a2c6e4'],
                    [252, 366, '#d3e8f7'],
                    [268, 372, '#b2d2ec'],
                    [244, 382, '#c5dff3'],
                    [260, 384, '#9ec3e2'],
                    [275, 383, '#cbe3f5'],
                  ].map(([cx, cy, color], idx) => (
                    <g key={idx} transform={`translate(${cx} ${cy}) rotate(${idx * 23})`}>
                      <ellipse cx="0" cy="-6" rx="4.6" ry="5.5" fill={color} stroke="#82a9ca" strokeWidth="0.6" />
                      <ellipse cx="6" cy="0" rx="5.5" ry="4.6" fill={color} stroke="#82a9ca" strokeWidth="0.6" />
                      <ellipse cx="0" cy="6" rx="4.6" ry="5.5" fill={color} stroke="#82a9ca" strokeWidth="0.6" />
                      <ellipse cx="-6" cy="0" rx="5.5" ry="4.6" fill={color} stroke="#82a9ca" strokeWidth="0.6" />
                      <circle cx="0" cy="0" r="1.8" fill="#ebd69a" />
                    </g>
                  ))}
                </g>

                {/* Center & Right 5-petal watercolor blue blossoms */}
                {[
                  { x: 298, y: 378, s: 1.05, r: 10 },
                  { x: 334, y: 368, s: 0.95, r: -14 },
                  { x: 364, y: 362, s: 0.88, r: 22 },
                  { x: 394, y: 330, s: 0.72, r: -8 },
                  { x: 422, y: 312, s: 0.66, r: 18 },
                  { x: 444, y: 288, s: 0.6, r: -16 },
                  { x: 214, y: 348, s: 0.78, r: -18 },
                  { x: 180, y: 328, s: 0.72, r: 14 },
                  { x: 158, y: 302, s: 0.65, r: -24 },
                  { x: 142, y: 274, s: 0.56, r: 12 },
                ].map((f, idx) => (
                  <g key={idx} transform={`translate(${f.x} ${f.y}) rotate(${f.r}) scale(${f.s})`}>
                    {[0, 72, 144, 216, 288].map((deg) => (
                      <ellipse
                        key={deg}
                        cx="0"
                        cy="-8.5"
                        rx="5.4"
                        ry="7.6"
                        transform={`rotate(${deg})`}
                        fill={idx % 2 === 0 ? '#c9e2f4' : '#b7d6ee'}
                        stroke="#7ea4c4"
                        strokeWidth="0.7"
                      />
                    ))}
                    <circle cx="0" cy="0" r="3" fill="#dec077" />
                    <circle cx="0" cy="0" r="1.4" fill="#b99345" />
                  </g>
                ))}

                {/* Graduation Cap (Mortarboard) with golden tassel */}
                <g transform="translate(300 326) rotate(-5)">
                  {/* Skullcap crown */}
                  <path
                    d="M-24 2 L0 11 L24 2 L21 19 C11 26 -11 26 -21 19 Z"
                    fill="url(#cap-crown)"
                    stroke="#1c2f42"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  {/* Subtle crown highlight */}
                  <path d="M-16 8 C-7 12 7 12 16 8" stroke="#5a7794" strokeOpacity="0.45" strokeWidth="1" />
                  {/* Mortarboard diamond top */}
                  <path
                    d="M-44 -5 L0 -20 L44 -5 L0 11 Z"
                    fill="url(#cap-top)"
                    stroke="#1e3347"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />
                  <path d="M-40 -5 L0 -18 L40 -5" stroke="#6f8da9" strokeOpacity="0.5" strokeWidth="0.9" />
                  {/* Gold center button & draping tassel cord */}
                  <path
                    d="M0 -5 Q18 -3 31 1 L31 18"
                    stroke="#d7b86f"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <circle cx="0" cy="-5" r="2.6" fill="#d9ba73" stroke="#9e7f3e" strokeWidth="0.7" />
                  {/* Tassel fringe */}
                  <path
                    d="M31 18 L26 32 Q31 35 36 32 Z"
                    fill="url(#tassel-gold)"
                    stroke="#9c7a38"
                    strokeWidth="0.7"
                    strokeLinejoin="round"
                  />
                  <rect x="29.3" y="16" width="3.4" height="3.2" rx="1" fill="#e5c77e" stroke="#9c7a38" strokeWidth="0.6" />
                </g>
              </g>

              {/* Top-right satin ribbon & bow */}
              <g
                className={`invitation-ribbon-group transition-opacity duration-300 ${opened ? 'opacity-0' : 'opacity-100'}`}
                filter="url(#ribbon-shadow)"
              >
                {/* Ribbon band wrapping diagonal top-right corner */}
                <path
                  d="M442 15 L470 15 L585 68 L585 88 Z"
                  fill="url(#ribbon-satin-main)"
                  stroke="#f4faff"
                  strokeWidth="0.9"
                />
                <path d="M452 15 L585 76" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.2" />

                {/* Left & right draped tails below the bow */}
                <path
                  d="M542 62 C545 96 556 130 572 164 L585 152 C572 120 558 92 550 60 Z"
                  fill="url(#ribbon-satin-main)"
                  stroke="#f4faff"
                  strokeWidth="0.8"
                />
                <path
                  d="M548 60 C560 96 572 132 579 178 L587 166 C582 128 570 92 556 58 Z"
                  fill="url(#ribbon-satin-loop)"
                  stroke="#f4faff"
                  strokeWidth="0.8"
                />

                {/* Upper-left bow loop */}
                <path
                  d="M539 53 C513 30 481 19 473 33 C465 47 498 63 536 58 Z"
                  fill="url(#ribbon-satin-loop)"
                  stroke="#f7fbff"
                  strokeWidth="0.9"
                />
                <path d="M530 53 C506 38 486 32 478 35" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1" />

                {/* Lower-right bow loop */}
                <path
                  d="M547 58 C571 76 589 94 582 106 C575 118 549 96 541 62 Z"
                  fill="url(#ribbon-satin-loop)"
                  stroke="#f7fbff"
                  strokeWidth="0.9"
                />
                <path d="M551 64 C567 80 577 93 577 100" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1" />

                {/* Center bow knot */}
                <rect
                  x="535"
                  y="48"
                  width="14"
                  height="15"
                  rx="4.5"
                  transform="rotate(32 542 55.5)"
                  fill="#9ac0dc"
                  stroke="#f4faff"
                  strokeWidth="1"
                />
                <path d="M538 53 L546 58" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="1.2" strokeLinecap="round" />
              </g>
            </svg>

            {/* Crisp accessible HTML typography & interactive open button aligned to the 600x570 flap */}
            <div className="invitation-card__content">
              <h1>{invitation.event.title}</h1>
              <p className="invitation-card__subtitle">GRADUATION INVITATION</p>
              <p className="invitation-card__script">Mở để khám phá</p>

              <motion.button
                type="button"
                className="invitation-open"
                onClick={handleOpen}
                disabled={phase !== 'idle'}
                whileHover={reduce ? undefined : { scale: 1.04 }}
                whileTap={reduce ? undefined : { scale: 0.97 }}
                aria-label={copy.openCta}
              >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M8.5 11.4V5.7a1.25 1.25 0 0 1 2.5 0v4.3V5.1a1.25 1.25 0 0 1 2.5 0v4.9V6.4a1.2 1.2 0 0 1 2.4 0v4.4-2.2a1.2 1.2 0 0 1 2.4 0v6.3a5.4 5.4 0 0 1-5.4 5.4h-.8a5 5 0 0 1-3.8-1.7l-3-3.3a1.45 1.45 0 0 1 2.1-2l1.6 1.5v-3.4Z"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.2 7.8 3.6 6.4M9.7 3.3V1.5M14.2 4.3 15.6 2.9"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
                <span>
                  <strong>MỞ THIỆP</strong>
                  <small>TOUCH TO OPEN</small>
                </span>
              </motion.button>
            </div>
          </motion.article>

          {/* Realistic 3D antique gold wax seal with laurel wreath, GRADUATION & diploma scroll */}
          <motion.div
            className="invitation-seal-wrap"
            animate={opened ? { scale: 0.82, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            aria-hidden="true"
          >
            <svg className="invitation-seal-svg" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <radialGradient id="wax-outer" cx="38%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#f3dc9b" />
                  <stop offset="32%" stopColor="#d5b060" />
                  <stop offset="70%" stopColor="#ad843b" />
                  <stop offset="100%" stopColor="#7f5c23" />
                </radialGradient>
                <radialGradient id="wax-inner" cx="35%" cy="30%" r="68%">
                  <stop offset="0%" stopColor="#ebd18d" />
                  <stop offset="48%" stopColor="#c79e4e" />
                  <stop offset="100%" stopColor="#946e2b" />
                </radialGradient>
                <linearGradient id="wax-rim" x1="20" y1="18" x2="100" y2="102" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#fff0be" stopOpacity="0.9" />
                  <stop offset="50%" stopColor="#c79f4f" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#694b19" stopOpacity="0.85" />
                </linearGradient>
                <filter id="seal-drop" x="-15%" y="-15%" width="130%" height="135%">
                  <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#3e331f" floodOpacity="0.34" />
                </filter>
              </defs>

              {/* Organic wavy wax edge */}
              <g filter="url(#seal-drop)">
                <path
                  d="M60 7 C71 6 79 11 87 13 C95 16 105 22 106 33 C107 43 113 49 112 60 C111 71 108 82 101 91 C94 100 84 108 73 108 C62 108 55 113 44 109 C34 105 22 101 16 91 C10 81 7 70 9 59 C11 48 9 37 16 28 C23 19 32 11 43 11 C50 11 54 7 60 7 Z"
                  fill="url(#wax-outer)"
                />
                {/* Soft melted rim highlight */}
                <path
                  d="M60 11 C70 10 78 14 85 17 C92 19 100 25 102 35 C103 44 108 49 108 60 C107 70 104 80 98 88 C91 96 82 103 72 104 C62 104 55 108 45 105 C36 101 25 97 20 88 C15 79 12 69 13 59 C15 49 13 39 20 31 C26 23 34 15 44 15 C51 15 54 11 60 11 Z"
                  stroke="#f9e6ad"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
              </g>

              {/* Raised circular rim */}
              <circle cx="60" cy="59" r="37" fill="url(#wax-inner)" stroke="url(#wax-rim)" strokeWidth="2.8" />
              <circle cx="60" cy="59" r="32.5" stroke="#7c5b22" strokeOpacity="0.45" strokeWidth="1" />
              <circle cx="60" cy="59" r="31.3" stroke="#fbe6a8" strokeOpacity="0.55" strokeWidth="0.8" />

              {/* Embossed left & right laurel branches */}
              <g fill="#ebd18d" fillOpacity="0.82" stroke="#7d5c23" strokeOpacity="0.45" strokeWidth="0.4">
                {/* Left laurel leaves */}
                <ellipse cx="35" cy="54" rx="2.3" ry="4.8" transform="rotate(-14 35 54)" />
                <ellipse cx="36" cy="45" rx="2.3" ry="4.6" transform="rotate(8 36 45)" />
                <ellipse cx="40" cy="37" rx="2.2" ry="4.4" transform="rotate(32 40 37)" />
                <ellipse cx="47" cy="32" rx="2.1" ry="4.2" transform="rotate(56 47 32)" />
                <ellipse cx="55" cy="30" rx="2" ry="4" transform="rotate(78 55 30)" />
                <ellipse cx="36" cy="64" rx="2.2" ry="4.6" transform="rotate(-32 36 64)" />
                <ellipse cx="41" cy="73" rx="2.1" ry="4.4" transform="rotate(-52 41 73)" />
                <ellipse cx="48" cy="80" rx="2" ry="4.2" transform="rotate(-70 48 80)" />

                {/* Right laurel leaves */}
                <ellipse cx="85" cy="54" rx="2.3" ry="4.8" transform="rotate(14 85 54)" />
                <ellipse cx="84" cy="45" rx="2.3" ry="4.6" transform="rotate(-8 84 45)" />
                <ellipse cx="80" cy="37" rx="2.2" ry="4.4" transform="rotate(-32 80 37)" />
                <ellipse cx="73" cy="32" rx="2.1" ry="4.2" transform="rotate(-56 73 32)" />
                <ellipse cx="65" cy="30" rx="2" ry="4" transform="rotate(-78 65 30)" />
                <ellipse cx="84" cy="64" rx="2.2" ry="4.6" transform="rotate(32 84 64)" />
                <ellipse cx="79" cy="73" rx="2.1" ry="4.4" transform="rotate(52 79 73)" />
                <ellipse cx="72" cy="80" rx="2" ry="4.2" transform="rotate(70 72 80)" />
              </g>

              {/* Embossed GRADUATION text */}
              <text
                x="60"
                y="60"
                textAnchor="middle"
                fill="#7a581f"
                fillOpacity="0.65"
                fontFamily="var(--font-serif)"
                fontSize="8.8"
                fontWeight="600"
                letterSpacing="0.6"
              >
                GRADUATION
              </text>
              <text
                x="60"
                y="59.2"
                textAnchor="middle"
                fill="#f6e1a2"
                fillOpacity="0.88"
                fontFamily="var(--font-serif)"
                fontSize="8.8"
                fontWeight="600"
                letterSpacing="0.6"
              >
                GRADUATION
              </text>

              {/* Embossed diploma scroll & ribbon bow below text */}
              <g transform="translate(60 72)">
                <rect x="-12" y="-3" width="24" height="5.5" rx="2.6" fill="#ebd18d" stroke="#7d5c23" strokeOpacity="0.55" strokeWidth="0.6" />
                <circle cx="-11.5" cy="-0.2" r="2.2" fill="#cfa757" stroke="#7d5c23" strokeOpacity="0.55" strokeWidth="0.5" />
                <circle cx="11.5" cy="-0.2" r="2.2" fill="#cfa757" stroke="#7d5c23" strokeOpacity="0.55" strokeWidth="0.5" />
                <path d="M-2 -3.2 L2 -3.2 L1.6 2.8 L-1.6 2.8 Z" fill="#b48a3e" />
                <path d="M-1 2.5 L-4 6.5 M1 2.5 L4 6.5" stroke="#ebd18d" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="0" cy="0" r="1.7" fill="#f7e3a5" stroke="#7d5c23" strokeOpacity="0.55" strokeWidth="0.5" />
              </g>
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
