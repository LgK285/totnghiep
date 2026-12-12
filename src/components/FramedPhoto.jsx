import { useState } from 'react'

function Fallback({ alt }) {
  return (
    <div className="flex h-full min-h-[12rem] w-full flex-col items-center justify-center bg-[linear-gradient(180deg,#f4e7df,#ebcfd3_55%,#d8c4b4)] px-4 text-center">
      <span className="font-serif text-4xl italic text-ink/40">*</span>
      <p className="mt-2 max-w-[16rem] font-sans text-[0.72rem] tracking-[0.18em] text-ink/55 uppercase">
        {alt || 'Ảnh chân dung'}
      </p>
    </div>
  )
}

export default function FramedPhoto({
  src,
  alt,
  objectPosition = '50% 20%',
  className = '',
  imgClassName = '',
  framed = true,
}) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className={`${framed ? 'frame-photo' : ''} overflow-hidden ${className}`}>
      {failed ? (
        <Fallback alt={alt} />
      ) : (
        <img
          src={src}
          alt={alt}
          className={`h-full w-full object-cover ${imgClassName}`}
          style={{ objectPosition }}
          onError={() => setFailed(true)}
        />
      )}
    </figure>
  )
}
