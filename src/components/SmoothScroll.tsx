import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Wraps the app in Lenis smooth scrolling, driven by the GSAP ticker so that
 * ScrollTrigger and Lenis share one clock (no jitter between the smoothed
 * scroll and scrubbed animations). Disabled automatically when the user
 * prefers reduced motion, falling back to native scroll.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const lenis = new Lenis({
      duration: 0.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1,
      autoRaf: false,
    })

    // Keep ScrollTrigger in sync with every Lenis frame.
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Allow [data-scroll-to] anchors to drive Lenis.
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest<HTMLElement>(
        '[data-scroll-to]',
      )
      if (!target) return
      const selector = target.getAttribute('data-scroll-to')
      if (!selector) return
      const el = document.querySelector(selector)
      if (el) {
        e.preventDefault()
        lenis.scrollTo(el as HTMLElement, { offset: 0 })
      }
    }
    document.addEventListener('click', onClick)

    return () => {
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [reduced])

  return <>{children}</>
}
