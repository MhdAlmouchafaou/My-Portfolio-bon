import { useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * Fullscreen image viewer. Shows the image at its natural proportions (never
 * cropped), with previous/next navigation, keyboard control (←/→/Esc) and
 * click-outside-to-close. `index` null = closed.
 */
export function Lightbox({
  images,
  index,
  onClose,
  onChange,
}: {
  images: string[]
  index: number | null
  onClose: () => void
  onChange: (i: number) => void
}) {
  const open = index !== null

  const prev = useCallback(() => {
    if (index === null) return
    onChange((index - 1 + images.length) % images.length)
  }, [index, images.length, onChange])

  const next = useCallback(() => {
    if (index === null) return
    onChange((index + 1) % images.length)
  }, [index, images.length, onChange])

  // Keyboard navigation + scroll lock.
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose, prev, next])

  const multiple = images.length > 1

  return (
    <AnimatePresence>
      {open && index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center bg-ink/95 backdrop-blur-sm"
          onClick={onClose}
        >
          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Fermer"
            className="absolute top-5 right-5 z-10 flex size-11 items-center justify-center rounded-full border border-paper/20 text-paper transition-colors hover:bg-paper hover:text-ink"
          >
            <X className="size-5" />
          </button>

          {/* Counter */}
          {multiple && (
            <span className="absolute top-7 left-6 font-mono text-xs tracking-widest text-paper/60">
              {String(index + 1).padStart(2, '0')} /{' '}
              {String(images.length).padStart(2, '0')}
            </span>
          )}

          {/* Prev */}
          {multiple && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                prev()
              }}
              aria-label="Précédente"
              className="absolute left-4 z-10 flex size-12 items-center justify-center rounded-full border border-paper/20 text-paper transition-colors hover:bg-paper hover:text-ink md:left-8"
            >
              <ChevronLeft className="size-6" />
            </button>
          )}

          {/* Image — natural ratio, fits the viewport */}
          <motion.img
            key={images[index]}
            src={images[index]}
            alt=""
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
          />

          {/* Next */}
          {multiple && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                next()
              }}
              aria-label="Suivante"
              className="absolute right-4 z-10 flex size-12 items-center justify-center rounded-full border border-paper/20 text-paper transition-colors hover:bg-paper hover:text-ink md:right-8"
            >
              <ChevronRight className="size-6" />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
