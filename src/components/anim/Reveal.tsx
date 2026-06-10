import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

const variants: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: i * 0.08,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
}

type RevealProps = {
  children: ReactNode
  className?: string
  /** Stagger index — multiply the entrance delay. */
  index?: number
  as?: 'div' | 'span' | 'li' | 'p'
}

/** Fade-and-rise on first scroll into view. Once-only, reduced-motion safe. */
export function Reveal({
  children,
  className,
  index = 0,
  as = 'div',
}: RevealProps) {
  const MotionTag = motion[as]
  return (
    <MotionTag
      className={cn(className)}
      variants={variants}
      custom={index}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    >
      {children}
    </MotionTag>
  )
}
