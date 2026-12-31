import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export function useCardTilt() {
  const onPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (prefersReducedMotion()) return
    if (event.pointerType === 'touch') return
    const el = event.currentTarget
    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    el.style.transition = 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms ease'
    el.style.transform = `perspective(1100px) translateZ(50px) rotateX(${-14 * y}deg) rotateY(${16 * x}deg)`
  }

  const onPointerLeave = (event: ReactPointerEvent<HTMLElement>) => {
    const el = event.currentTarget
    if (prefersReducedMotion()) {
      el.style.removeProperty('transition')
      el.style.removeProperty('transform')
      return
    }
    // Spring overshoot back to resting 3D angle on exit
    el.style.transition = 'transform 720ms cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 500ms ease'
    el.style.removeProperty('transform')
  }

  return { onPointerMove, onPointerLeave }
}

export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    el.classList.add('is-pending')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending')
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.06 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}

export function useDeckScrollTilt<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return

    let rafId = 0
    const update = () => {
      rafId = 0
      const rect = el.getBoundingClientRect()
      const t = Math.min(1, Math.max(-1, (rect.top - window.innerHeight * 0.35) / window.innerHeight))
      el.style.transform = `perspective(1800px) rotateX(${t * -16}deg)`
    }

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return ref
}
