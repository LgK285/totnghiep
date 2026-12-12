import { AnimatePresence } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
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
    <div className="min-h-svh bg-ivory text-ink">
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
        className={opened ? 'relative z-0' : 'invisible h-0 overflow-hidden'}
        aria-hidden={!opened}
      >
        <HeroSection invitation={invitation} onExplore={() => scrollTo('message')} />
        <PersonalMessage invitation={invitation} />
        <EventDetails invitation={invitation} />
        <EventSchedule invitation={invitation} />
        <PhotoGallery invitation={invitation} />
        <RSVPForm invitation={invitation} />
        <Footer invitation={invitation} onBackToTop={backToTop} />
      </main>

      <MusicToggle ref={musicToggleRef} music={invitation.music} visible={opened} />
    </div>
  )
}
