import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

/**
 * Fluid cursor — two layers that trail the (still-visible) native pointer:
 *   • a small dot that follows almost instantly (crisp)
 *   • a larger ring that lags behind with a soft spring (the fluid feel)
 * On interactive elements the ring grows and the dot tucks inside; if the
 * element carries data-cursor-label, the ring fills dark and shows the text.
 * Pointer-fine devices only.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [down, setDown] = useState(false)
  const [label, setLabel] = useState('')

  // Raw pointer position.
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  // Dot: snappy. Ring: soft + laggy → that smooth trailing motion.
  const dotX = useSpring(x, { stiffness: 900, damping: 45, mass: 0.3 })
  const dotY = useSpring(y, { stiffness: 900, damping: 45, mass: 0.3 })
  const ringX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.6 })
  const ringY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.6 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    setEnabled(true)

    const move = (e: MouseEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const el = (e.target as HTMLElement)?.closest<HTMLElement>(
        'a, button, [data-cursor]',
      )
      setHovering(!!el)
      setLabel(el?.getAttribute('data-cursor-label') ?? '')
    }
    const onDown = () => setDown(true)
    const onUp = () => setDown(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
    }
  }, [x, y])

  if (!enabled) return null

  const ringSize = label ? 80 : hovering ? 48 : 30

  return (
    <>
      {/* Trailing ring */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] flex items-center justify-center rounded-full border-paper text-[10px] font-medium tracking-wide uppercase mix-blend-difference"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
          borderStyle: 'solid',
        }}
        animate={{
          width: ringSize,
          height: ringSize,
          scale: down ? 0.8 : 1,
          borderWidth: label ? 0 : 1.5,
          backgroundColor: label
            ? 'rgba(245,243,238,1)'
            : 'rgba(245,243,238,0)',
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 22 }}
      >
        {label ? <span className="text-ink">{label}</span> : null}
      </motion.div>

      {/* Crisp dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] size-2 rounded-full bg-paper mix-blend-difference"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%' }}
        animate={{ opacity: label ? 0 : 1, scale: down ? 0.6 : 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </>
  )
}
