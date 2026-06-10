import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { profile } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { useLang } from '@/i18n/LanguageContext'

/**
 * Intro preloader — a counter races 0→100 while the name reveals, then the
 * whole panel slides up to unveil the hero. The "curtain raise" that sets
 * the tone on award sites. Calls onDone when finished so the hero can start.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion()
  const { t } = useLang()
  const [count, setCount] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (reduced) {
      setCount(100)
      setDone(true)
      onDone()
      return
    }

    // Lock scroll while the curtain is up.
    document.body.style.overflow = 'hidden'

    let raf = 0
    let current = 0
    const duration = 2000
    let startTs = 0

    const tick = (ts: number) => {
      if (!startTs) startTs = ts
      const p = Math.min((ts - startTs) / duration, 1)
      // ease-out so it lingers near the end
      current = Math.round((1 - Math.pow(1 - p, 3)) * 100)
      setCount(current)
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setDone(true)
        document.body.style.overflow = ''
        onDone()
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = ''
    }
  }, [reduced, onDone])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col justify-between bg-ink px-6 py-8 text-paper md:px-12 md:py-12"
          exit={{ y: '-100%' }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Top row */}
          <div className="flex items-center justify-between font-mono text-xs tracking-widest uppercase">
            <span>Portfolio © 2026</span>
            <span>{profile.location}</span>
          </div>

          {/* Center name reveal */}
          <div className="flex flex-1 items-center">
            <h1 className="overflow-hidden text-display font-medium leading-none">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 1,
                  delay: 0.2,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {profile.name}
                <span className="font-serif italic text-electric">.</span>
              </motion.span>
            </h1>
          </div>

          {/* Counter */}
          <div className="flex items-end justify-between">
            <span className="font-mono text-xs tracking-widest uppercase opacity-70">
              {t.preloader.tagline}
            </span>
            <span className="font-serif text-6xl tabular-nums md:text-8xl">
              {count}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
