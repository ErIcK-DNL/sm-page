import { useEffect, useRef } from 'react'

/** Tamaño de cada punto del rastro (debe coincidir con el CSS de .trail-dot). */
const TRAIL_SIZE = 240
/** Cantidad de puntos simultáneos en pantalla (se reciclan). */
const TRAIL_LENGTH = 14
/** Distancia mínima (px) entre puntos para no saturar al mover lento. */
const MIN_DISTANCE = 26
/** Duración de la desvanecida de cada punto. */
const FADE_DURATION = 600

/**
 * Rastro de luz que deja el cursor al moverse: cada punto aparece
 * donde pasó el cursor y se desvanece enseguida.
 * Se oculta en dispositivos táctiles y con prefers-reduced-motion.
 */
export default function CursorGlow() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current

    if (
      !container ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    // Pool de puntos reutilizados (evita crear/eliminar nodos en cada movimiento).
    const dots = Array.from({ length: TRAIL_LENGTH }, () => {
      const dot = document.createElement('div')
      dot.className = 'trail-dot'
      dot.style.width = `${TRAIL_SIZE}px`
      dot.style.height = `${TRAIL_SIZE}px`
      container.appendChild(dot)
      return dot
    })

    let index = 0
    let lastX = Number.NEGATIVE_INFINITY
    let lastY = Number.NEGATIVE_INFINITY

    const spawn = (x: number, y: number) => {
      const dot = dots[index]
      index = (index + 1) % dots.length

      // Reinicia la animación anterior del punto reutilizado.
      dot.getAnimations().forEach((animation) => animation.cancel())
      dot.style.transform = `translate3d(${x - TRAIL_SIZE / 2}px, ${y - TRAIL_SIZE / 2}px, 0)`
      dot.animate([{ opacity: 0.85 }, { opacity: 0 }], {
        duration: FADE_DURATION,
        easing: 'ease-out',
        fill: 'forwards',
      })
    }

    const handleMouseMove = (event: MouseEvent) => {
      const dx = event.clientX - lastX
      const dy = event.clientY - lastY

      // Solo soltar un punto si se movió suficiente distancia.
      if (dx * dx + dy * dy >= MIN_DISTANCE * MIN_DISTANCE) {
        lastX = event.clientX
        lastY = event.clientY
        spawn(event.clientX, event.clientY)
      }
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      dots.forEach((dot) => dot.remove())
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
    />
  )
}
