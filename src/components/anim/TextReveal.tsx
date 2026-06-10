import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type TextRevealProps = {
  text: string
  className?: string
  /** Delay before the first word starts, in seconds. */
  delay?: number
  /** Render each line inside its own clip mask (default true). */
  el?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
}

/**
 * Word-by-word masked reveal — each word rises from behind a clip box.
 * The signature "award site" headline animation. Splits on spaces and
 * preserves wrapping so it works on any width.
 */
export function TextReveal({
  text,
  className,
  delay = 0,
  el = 'span',
}: TextRevealProps) {
  const words = text.split(' ')
  const MotionTag = motion[el]

  return (
    <MotionTag
      className={cn('flex flex-wrap', className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      aria-label={text}
      transition={{ staggerChildren: 0.045, delayChildren: delay }}
    >
      {words.map((word, i) => (
        <span key={i} className="line-mask mr-[0.25em]" aria-hidden>
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: { y: '110%' },
              show: {
                y: '0%',
                transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
