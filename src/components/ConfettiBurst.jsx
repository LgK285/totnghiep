import { useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

const COLORS = [
  '#8fb6d9',
  '#b8d6ed',
  '#6e97bd',
  '#d6b56e',
  '#ead295',
  '#b99a61',
  '#fffdf8',
  '#f2ccd6',
]

function randomBetween(min, max) {
  return min + Math.random() * (max - min)
}

function createParticle(originX, originY, angleDeg, speedMin, speedMax) {
  const angle = (angleDeg * Math.PI) / 180
  const speed = randomBetween(speedMin, speedMax)
  const shapeRoll = Math.random()
  const shape = shapeRoll < 0.62 ? 'rect' : shapeRoll < 0.88 ? 'ribbon' : 'circle'

  return {
    x: originX + randomBetween(-18, 18),
    y: originY + randomBetween(-14, 14),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    w: shape === 'ribbon' ? randomBetween(4, 6) : randomBetween(6, 10),
    h: shape === 'ribbon' ? randomBetween(13, 20) : randomBetween(5, 8),
    shape,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    rotation: randomBetween(0, Math.PI * 2),
    rotSpeed: randomBetween(-5.5, 5.5),
    tilt: randomBetween(0, Math.PI * 2),
    tiltSpeed: randomBetween(4, 9),
    wobble: randomBetween(0, Math.PI * 2),
    wobbleSpeed: randomBetween(3, 6),
    wobbleAmp: randomBetween(18, 42),
    gravity: randomBetween(360, 520),
    drag: randomBetween(0.985, 0.992),
    life: 0,
    maxLife: randomBetween(2.6, 3.8),
  }
}

export default function ConfettiBurst({ active }) {
  const canvasRef = useRef(null)
  const [finished, setFinished] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!active || reduce || finished) return undefined

    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const particles = []
    let waveTwoSpawned = false

    function spawnWaveOne() {
      const centerX = width * 0.5
      const centerY = height * 0.56
      const minDim = Math.min(width, height)
      const baseSpeed = Math.max(420, minDim * 0.78)

      // Center upward fan as the invitation letter rises out of the envelope
      for (let i = 0; i < 42; i += 1) {
        particles.push(
          createParticle(
            centerX,
            centerY,
            randomBetween(-130, -50),
            baseSpeed * 0.55,
            baseSpeed * 1.15,
          ),
        )
      }

      // Left & right celebratory side cannons
      for (let i = 0; i < 24; i += 1) {
        particles.push(
          createParticle(
            width * 0.12,
            height * 0.72,
            randomBetween(-76, -34),
            baseSpeed * 0.75,
            baseSpeed * 1.35,
          ),
        )
        particles.push(
          createParticle(
            width * 0.88,
            height * 0.72,
            randomBetween(-146, -104),
            baseSpeed * 0.75,
            baseSpeed * 1.35,
          ),
        )
      }
    }

    function spawnWaveTwo() {
      const minDim = Math.min(width, height)
      const baseSpeed = Math.max(360, minDim * 0.65)

      // Second celebratory burst when entering the main website
      for (let i = 0; i < 28; i += 1) {
        particles.push(
          createParticle(
            width * 0.08,
            height * 0.34,
            randomBetween(-42, 16),
            baseSpeed * 0.55,
            baseSpeed * 1.1,
          ),
        )
        particles.push(
          createParticle(
            width * 0.92,
            height * 0.34,
            randomBetween(164, 222),
            baseSpeed * 0.55,
            baseSpeed * 1.1,
          ),
        )
      }
      for (let i = 0; i < 20; i += 1) {
        particles.push(
          createParticle(
            randomBetween(width * 0.25, width * 0.75),
            -10,
            randomBetween(72, 108),
            120,
            260,
          ),
        )
      }
      waveTwoSpawned = true
    }

    const waveOneTimer = window.setTimeout(spawnWaveOne, 480)
    const waveTwoTimer = window.setTimeout(spawnWaveTwo, 2050)

    let rafId = 0
    let lastTime = performance.now()

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.032)
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i]
        p.life += dt
        if (p.life >= p.maxLife || p.y > height + 40) {
          particles.splice(i, 1)
          continue
        }

        const dragFactor = Math.pow(p.drag, dt * 60)
        p.vx *= dragFactor
        p.vy = p.vy * dragFactor + p.gravity * dt
        p.wobble += p.wobbleSpeed * dt
        p.x += p.vx * dt + Math.cos(p.wobble) * p.wobbleAmp * dt
        p.y += p.vy * dt
        p.rotation += p.rotSpeed * dt
        p.tilt += p.tiltSpeed * dt

        const fadeStart = p.maxLife * 0.68
        const alpha =
          p.life > fadeStart
            ? Math.max(0, 1 - (p.life - fadeStart) / (p.maxLife - fadeStart))
            : 1

        ctx.save()
        ctx.globalAlpha = alpha * 0.92
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rotation)
        ctx.scale(1, Math.cos(p.tilt))
        ctx.fillStyle = p.color

        if (p.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(0, 0, p.w * 0.42, 0, Math.PI * 2)
          ctx.fill()
        } else {
          ctx.fillRect(-p.w * 0.5, -p.h * 0.5, p.w, p.h)
        }

        ctx.restore()
      }

      if (waveTwoSpawned && particles.length === 0) {
        setFinished(true)
        return
      }

      rafId = window.requestAnimationFrame(tick)
    }

    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.clearTimeout(waveOneTimer)
      window.clearTimeout(waveTwoTimer)
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [active, reduce, finished])

  if (!active || reduce || finished) return null

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[60]"
      aria-hidden="true"
    />
  )
}
