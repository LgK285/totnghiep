import { motion } from 'motion/react'
import { useState } from 'react'
import FramedPhoto from './FramedPhoto'
import GalleryLightbox from './GalleryLightbox'
import SectionReveal from './SectionReveal'

export default function PhotoGallery({ invitation }) {
  const images = invitation.gallery
  const [index, setIndex] = useState(null)

  function openAt(i) {
    setIndex(i)
  }

  function onPrev() {
    setIndex((current) => (current === null ? 0 : (current + images.length - 1) % images.length))
  }

  function onNext() {
    setIndex((current) => (current === null ? 0 : (current + 1) % images.length))
  }

  return (
    <SectionReveal
      id="gallery"
      className="mx-auto max-w-[1100px] px-[clamp(1.25rem,4vw,2rem)] py-16 md:py-24"
    >
      <p className="text-center font-sans text-[0.68rem] tracking-[0.38em] text-rose uppercase">
        Portraits
      </p>
      <h2 className="mt-3 text-center font-serif text-[clamp(2rem,4vw,3.5rem)] text-rose">Khoảnh khắc</h2>
      <p className="mx-auto mt-4 max-w-md text-center font-sans text-sm text-ink/55">
        Một chiếc album nho nhỏ ghi lại những khoảnh khắc xinh xẻo trước khi gia nhập thị trường lao động
      </p>

      <div className="mt-12 grid grid-cols-2 gap-3 rounded-[2rem] border border-line/80 bg-blush/25 p-3 md:grid-cols-3 md:gap-5 md:p-5">
        {images.map((image, i) => (
          <motion.button
            type="button"
            key={`${image.src}-${i}`}
            className={`w-full cursor-pointer overflow-hidden border-0 bg-transparent p-0 ${
              i === 0
                ? 'col-span-2 aspect-[3/2] md:col-span-3 md:aspect-[3/2]'
                : 'aspect-[4/5]'
            }`}
            onClick={() => openAt(i)}
            whileHover={{ scale: 1.012 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            aria-label={`Mở ảnh: ${image.alt}`}
          >
            <FramedPhoto
              src={image.src}
              alt={image.alt}
              objectPosition={image.objectPosition}
              fit={i === 0 ? 'contain' : 'cover'}
              className="h-full w-full transition-shadow duration-300 hover:shadow-xl"
              imgClassName={
                i === 0
                  ? 'h-full w-full'
                  : 'h-full w-full transition-transform duration-700 ease-out hover:scale-[1.04]'
              }
            />
          </motion.button>
        ))}
      </div>

      <GalleryLightbox
        images={images}
        index={index}
        onClose={() => setIndex(null)}
        onPrev={onPrev}
        onNext={onNext}
      />
    </SectionReveal>
  )
}
