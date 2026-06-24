import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import { ScrollyCanvas } from '@/components/ScrollyCanvas'
import { useLang } from '@/i18n/LanguageContext'

/**
 * Hero — light/Swiss, with a scrollytelling 3D object at center. A tall scroll
 * track keeps the canvas pinned; as you scroll, the (background-removed) 3D
 * receipt plays through its animation frame by frame. Oversized type frames it
 * left/right and parts away as the sequence advances.
 */
export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const { t } = useLang()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  const leftX = useTransform(scrollYProgress, [0, 0.55], ['0%', '-55%'])
  const rightX = useTransform(scrollYProgress, [0, 0.55], ['0%', '55%'])
  // Single, monotonic scroll-driven fade (1 → 0). No re-appearing.
  const titleOpacity = useTransform(scrollYProgress, [0.12, 0.34], [1, 0])
  const cueOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])
  const objScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  // Entrance: animate ONLY transform (y), never opacity — so it can't
  // conflict with the scroll-driven opacity above and flicker.
  const enter = (delay: number) => ({
    initial: { y: 40 },
    animate: ready ? { y: 0 } : { y: 40 },
    transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] as const },
  })

  return (
    <section ref={ref} className="relative h-[320vh] bg-paper">
      <div className="sticky top-0 flex h-dvh flex-col items-center justify-center overflow-hidden px-6">
        {/* Scrollytelling object (transparent), centered */}
        <motion.div
          style={{ scale: objScale }}
          initial={{ opacity: 0 }}
          animate={{ opacity: ready ? 1 : 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute top-1/2 left-1/2 h-[78vh] w-[min(90vw,540px)] -translate-x-1/2 -translate-y-1/2"
        >
          <ScrollyCanvas progress={scrollYProgress} className="h-full w-full" />
        </motion.div>

        {/* Oversized type, framing the object. A single opacity owner per
            element: the inner wrapper handles the one-time entrance fade,
            the outer applies the scroll-driven exit fade. */}
        <motion.div
          style={{ opacity: titleOpacity }}
          className="relative z-10 flex w-full max-w-[1600px] flex-col items-center text-center"
        >
          <motion.div style={{ x: leftX }} className="self-start">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: ready ? 1 : 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
            >
              <motion.div {...enter(0.35)}>
                <span className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-ink-soft uppercase">
                  <span className="inline-block h-px w-10 bg-ink/30" />
                  {t.hero.eyebrow}
                </span>
                <h1 className="font-display text-[clamp(2.5rem,8.5vw,8.5rem)] leading-[0.85] font-semibold tracking-tight">
                  {t.hero.titleLine1}
                </h1>
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div style={{ x: rightX }} className="self-end text-right">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: ready ? 1 : 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: 'easeOut' }}
            >
              <motion.div {...enter(0.5)}>
                <h1 className="font-serif text-[clamp(2.5rem,8.5vw,8.5rem)] leading-[0.85] italic">
                  {t.hero.titleLine2}
                </h1>
                <span className="mt-4 block font-mono text-xs tracking-widest text-ink-soft uppercase">
                  {t.hero.role}
                </span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Bottom cue */}
        <motion.div
          style={{ opacity: cueOpacity }}
          className="absolute right-6 bottom-8 left-6 z-10 flex items-end justify-between md:right-12 md:left-12"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, delay: 0.8, ease: 'easeOut' }}
            className="max-w-xs text-balance text-sm leading-relaxed text-ink-soft"
          >
            {t.hero.tagline}
          </motion.p>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.9, delay: 0.9, ease: 'easeOut' }}
            className="flex items-center gap-2 font-mono text-xs tracking-widest text-ink uppercase"
          >
            {t.hero.scroll}
            <ArrowDownRight className="size-4 animate-bounce" />
          </motion.span>
        </motion.div>
      </div>
    </section>
  )
}
