import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useLang } from '@/i18n/LanguageContext'

/**
 * Brand typography band — two rows of the name slide in opposite directions
 * as you scroll. One solid, one outlined. Sized down from the earlier giant
 * so it reads cleanly while still feeling bold and characterful.
 */
export function BrandType() {
  const ref = useRef<HTMLElement>(null)
  const { t } = useLang()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const xLeft = useTransform(scrollYProgress, [0, 1], ['5%', '-22%'])
  const xRight = useTransform(scrollYProgress, [0, 1], ['-22%', '5%'])

  return (
    <section
      ref={ref}
      className="relative hidden flex-col justify-center gap-4 overflow-hidden bg-ink py-24 text-paper md:flex md:gap-6 md:py-32"
    >
      <motion.div style={{ x: xLeft }} className="whitespace-nowrap">
        <span className="font-display text-[clamp(2.5rem,8vw,7rem)] leading-[0.9] font-semibold tracking-tight uppercase">
          MHD Almouchafaou&nbsp;&nbsp;—&nbsp;&nbsp;MHD Almouchafaou
        </span>
      </motion.div>

      <div className="flex items-center justify-center gap-4 font-mono text-[10px] tracking-widest text-paper/60 uppercase md:text-xs">
        <span className="h-px w-10 bg-paper/30" />
        {t.brand.keywords}
        <span className="h-px w-10 bg-paper/30" />
      </div>

      <motion.div style={{ x: xRight }} className="whitespace-nowrap">
        <span
          className="font-serif text-[clamp(2.5rem,8vw,7rem)] leading-[0.9] italic tracking-tight"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1.5px var(--color-paper)',
          }}
        >
          fullstack&nbsp; — &nbsp;fullstack&nbsp; — &nbsp;fullstack
        </span>
      </motion.div>
    </section>
  )
}
