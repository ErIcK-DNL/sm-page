import { useEffect, useRef } from 'react'

const GLOW_SIZE = 560

/**
 * Resplandor radial que sigue al cursor en toda la página.
 * Se oculta en dispositivos táctiles y cuando el usuario
 * prefiere menos movimiento (prefers-reduced-motion).
 */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const glow = glowRef.current

    if (
      !glow ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    let frame = 0
    let x = 0
    let y = 0

    // Actualiza la posición en el siguiente frame (evita bloquear el scroll).
    const paint = () => {
      glow.style.transform = `translate3d(${x - GLOW_SIZE / 2}px, ${y - GLOW_SIZE / 2}px, 0)`
      frame = 0
    }

    const handleMouseMove = (event: MouseEvent) => {
      x = event.clientX
      y = event.clientY
      glow.style.opacity = '1'
      if (frame === 0) frame = requestAnimationFrame(paint)
    }

    const handleMouseLeave = () => {
      glow.style.opacity = '0'
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      if (frame !== 0) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-40 opacity-0 transition-opacity duration-500"
      style={{
        width: GLOW_SIZE,
        height: GLOW_SIZE,
        background:
          'radial-gradient(circle, rgba(34,211,238,0.13) 0%, rgba(34,211,238,0.05) 40%, transparent 65%)',
      }}
    />
  )
}
