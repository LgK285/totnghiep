import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

export default function GalleryLightbox({ images, index, onClose, onPrev, onNext }) {
  const open = index !== null
  const photo = open ? images[index] : null
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function onKey(event) {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }

    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, onPrev, onNext])

  const content = (
    <AnimatePresence>
      {open && photo ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-[rgba(41,72,95,0.92)] p-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh lớn"
          onClick={onClose}
        >
          <img
            src={photo.src}
            alt={photo.alt}
            className="block h-auto w-auto max-h-full max-w-full object-contain"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            ref={closeRef}
            type="button"
            className="fixed top-[max(1rem,env(safe-area-inset-top))] left-[max(1rem,env(safe-area-inset-left))] z-10 flex h-11 w-11 items-center justify-center rounded-full text-paper"
            onClick={onClose}
            aria-label="Đóng"
          >
            <X size={28} />
          </button>
          <button
            type="button"
            className="fixed top-1/2 left-3 z-10 -translate-y-1/2 text-paper md:left-8"
            onClick={(event) => {
              event.stopPropagation()
              onPrev()
            }}
            aria-label="Ảnh trước"
          >
            <ChevronLeft size={36} />
          </button>
          <button
            type="button"
            className="fixed top-1/2 right-3 z-10 -translate-y-1/2 text-paper md:right-8"
            onClick={(event) => {
              event.stopPropagation()
              onNext()
            }}
            aria-label="Ảnh sau"
          >
            <ChevronRight size={36} />
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )

  if (typeof document === 'undefined') return content
  return createPortal(content, document.body)
}
