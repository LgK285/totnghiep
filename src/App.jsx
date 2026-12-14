import { AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import ConfettiBurst from './components/ConfettiBurst'
import EventDetails from './components/EventDetails'
import EventSchedule from './components/EventSchedule'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import MusicToggle from './components/MusicToggle'
import OpeningCover from './components/OpeningCover'
import PersonalMessage from './components/PersonalMessage'
import PhotoGallery from './components/PhotoGallery'
import RSVPForm from './components/RSVPForm'
import { invitation } from './data/invitation'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [showCover, setShowCover] = useState(true)
  const musicToggleRef = useRef(null)

  useEffect(() => {
    if (!showCover) return undefined
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [showCover])

  function handleOpenStart() {
    setOpened(true)
    void musicToggleRef.current?.play()
  }

  function handleCoverDone() {
    setShowCover(false)
    window.requestAnimationFrame(() => {
      window.scrollTo(0, 0)
      document.getElementById('hero')?.focus({ preventScroll: true })
    })
  }

  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function backToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="relative isolate min-h-svh bg-transparent text-ink">
      <AnimatePresence>
        {showCover ? (
          <OpeningCover
            key="opening"
            invitation={invitation}
            onOpenStart={handleOpenStart}
            onOpened={handleCoverDone}
          />
        ) : null}
      </AnimatePresence>

      <main
        className={opened ? 'relative z-10 isolate' : 'invisible h-0 overflow-hidden'}
        aria-hidden={!opened}
      >
        <div className="sky-clouds" aria-hidden="true">
          <span className="sky-star sky-star-one" />
          <span className="sky-star sky-star-two" />
          <span className="sky-star sky-star-three" />
          <span className="sky-heart sky-heart-one" />
          <span className="sky-heart sky-heart-two" />
          <span className="sky-heart sky-heart-three" />
        </div>
        <HeroSection invitation={invitation} onExplore={() => scrollTo('message')} />
        <PersonalMessage invitation={invitation} />
        <EventDetails invitation={invitation} />
        <EventSchedule invitation={invitation} />
        <PhotoGallery invitation={invitation} />
        <RSVPForm invitation={invitation} />
        <Footer invitation={invitation} onBackToTop={backToTop} />
      </main>

      <ConfettiBurst active={opened} />
      <MusicToggle ref={musicToggleRef} music={invitation.music} visible={opened} />
    </div>
  )
}
