import { Music2 } from 'lucide-react'
import { forwardRef, useCallback, useImperativeHandle, useRef, useState } from 'react'

const MusicToggle = forwardRef(function MusicToggle({ music, visible }, ref) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState('')

  const play = useCallback(async () => {
    const node = audioRef.current
    if (!node) return
    try {
      await node.play()
      setPlaying(true)
      setError('')
    } catch {
      setError('Không phát được nhạc. Hãy kiểm tra file âm thanh rồi thử lại.')
      setPlaying(false)
    }
  }, [])

  useImperativeHandle(ref, () => ({ play }), [play])

  if (!music?.enabled || !music.src) return null

  function toggle() {
    const node = audioRef.current
    if (!node) return
    if (playing) {
      node.pause()
      setPlaying(false)
      return
    }
    void play()
  }

  return (
    <div
      className={`fixed top-[max(1rem,env(safe-area-inset-top))] right-[max(1rem,env(safe-area-inset-right))] z-40 flex flex-col items-end ${
        visible ? 'visible' : 'invisible'
      }`}
    >
      <button
        type="button"
        className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/70 bg-paper text-ink shadow-[0_10px_24px_-16px_rgba(41,72,95,0.7)]"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
      >
        <span className="relative flex">
          <Music2 size={24} />
          {!playing ? (
            <span
              className="absolute top-1/2 left-1/2 h-0.5 w-8 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-current"
              aria-hidden="true"
            />
          ) : null}
        </span>
      </button>
      {error ? (
        <p className="mt-2 max-w-[12rem] text-right font-sans text-[0.7rem] text-rose">{error}</p>
      ) : null}
      <audio
        ref={audioRef}
        src={music.src}
        loop
        preload="none"
        onEnded={() => setPlaying(false)}
        onError={() => {
          setError('Không tải được file nhạc. Hãy kiểm tra đường dẫn trong cấu hình.')
          setPlaying(false)
        }}
      />
    </div>
  )
})

export default MusicToggle
