import React, { useEffect, useRef } from 'react'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
}

interface ParticleNetworkProps {
  className?: string
  density?: number
}

/**
 * Animation B — Particle Network
 * Lightweight Canvas 2D network of small floating particles with delicate
 * connecting lines at low opacity so foreground typography stays crisp.
 */
export const ParticleNetwork: React.FC<ParticleNetworkProps> = ({
  className = '',
  density = 42,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let animationFrameId = 0
    let width = 0
    let height = 0
    let particles: Particle[] = []

    const initParticles = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = width < 768 ? Math.floor(density * 0.55) : density
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: Math.random() * 1.6 + 1,
        alpha: Math.random() * 0.35 + 0.18,
      }))
    }

    const drawFrame = (stepMotion: boolean) => {
      ctx.clearRect(0, 0, width, height)
      const maxDist = 135

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (stepMotion) {
          p.x += p.vx
          p.y += p.vy

          if (p.x < 0 || p.x > width) p.vx *= -1
          if (p.y < 0 || p.y > height) p.vy *= -1
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(37, 99, 235, ${p.alpha})`
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j]
          const dx = p.x - q.x
          const dy = p.y - q.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.14
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(59, 130, 246, ${lineAlpha})`
            ctx.lineWidth = 0.85
            ctx.stroke()
          }
        }
      }
    }

    initParticles()

    if (prefersReducedMotion) {
      drawFrame(false)
    } else {
      const render = () => {
        drawFrame(true)
        animationFrameId = window.requestAnimationFrame(render)
      }
      render()
    }

    const handleResize = () => {
      initParticles()
      if (prefersReducedMotion) drawFrame(false)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId)
    }
  }, [density])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  )
}
