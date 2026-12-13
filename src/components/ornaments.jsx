export function CornerFlourish({ className = '', position = 'tl' }) {
  const rotate = {
    tl: 'rotate-0',
    tr: 'rotate-90',
    br: 'rotate-180',
    bl: '-rotate-90',
  }[position]

  return (
    <svg
      className={`pointer-events-none text-sage ${rotate} ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 108C18 72 42 48 78 42"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      <path
        d="M28 104C34 86 48 70 72 62"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.8"
      />
      <path
        d="M78 42c8-14 22-18 32-16"
        stroke="currentColor"
        strokeWidth="1"
      />
      <ellipse cx="74" cy="40" rx="7" ry="11" fill="#F7D6DC" opacity="0.95" />
      <ellipse cx="86" cy="48" rx="5" ry="8" fill="#D46A7E" opacity="0.55" />
      <path
        d="M52 78c8-2 12 6 8 12-8 2-12-6-8-12Z"
        fill="#AECBE5"
        opacity="0.85"
      />
      <path
        d="M40 92c7-1 10 5 6 10-7 1-10-5-6-10Z"
        fill="#AECBE5"
        opacity="0.7"
      />
      <circle cx="18" cy="102" r="1.4" fill="#D9537F" />
    </svg>
  )
}

export function DividerBloom({ className = '' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-10 bg-gold/70" />
      <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
        <path d="M11 17C9 12 5 9 1 8" stroke="#AECBE5" strokeWidth="1" />
        <path d="M11 17C13 12 17 9 21 8" stroke="#AECBE5" strokeWidth="1" />
        <ellipse cx="11" cy="7" rx="4" ry="6" fill="#F7D6DC" />
        <circle cx="11" cy="7" r="1.4" fill="#D46A7E" />
      </svg>
      <span className="h-px w-10 bg-gold/70" />
    </div>
  )
}

export function PetalField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <span className="petal left-[12%] top-[-10%]" />
      <span className="petal left-[48%] top-[-18%]" />
      <span className="petal left-[78%] top-[-8%]" />
    </div>
  )
}
