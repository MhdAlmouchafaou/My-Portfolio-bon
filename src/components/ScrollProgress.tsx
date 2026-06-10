import { motion, useScroll, useSpring } from 'framer-motion'

/**
 * Thin scroll progress bar pinned to the left edge. A quiet, always-present
 * cue of how far through the experience the visitor is. Mix-blend keeps it
 * visible over both light and dark sections.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div className="pointer-events-none fixed top-0 left-0 z-[60] h-dvh w-px bg-ink/10 mix-blend-difference">
      <motion.div
        style={{ scaleY, transformOrigin: 'top' }}
        className="h-full w-full bg-paper"
      />
    </div>
  )
}
