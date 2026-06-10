import { useEffect, useRef, useState } from 'react'
import { useMotionValueEvent, type MotionValue } from 'framer-motion'

const FRAME_COUNT = 210
const framePath = (i: number) =>
  `/frames/frame_${String(i).padStart(3, '0')}.webp`

/**
 * Scrollytelling canvas (Apple-style image-sequence). Preloads the frame set,
 * then paints the frame that matches the given scroll progress (0→1) onto a
 * <canvas>, cover-fitted and retina-aware. The result: the user "scrolls
 * through" the 3D animation. Reduced-motion users get a static mid-frame.
 */
export function ScrollyCanvas({
  progress,
  className,
}: {
  progress: MotionValue<number>
  className?: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const currentFrame = useRef(-1)
  const [loaded, setLoaded] = useState(0)

  // Preload every frame.
  useEffect(() => {
    let mounted = true
    const imgs: HTMLImageElement[] = []
    let count = 0
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image()
      img.src = framePath(i)
      img.onload = img.onerror = () => {
        if (!mounted) return
        count++
        setLoaded(count)
      }
      imgs.push(img)
    }
    imagesRef.current = imgs
    return () => {
      mounted = false
    }
  }, [])

  // Draw a given frame index, cover-fitting the canvas.
  const draw = (index: number) => {
    const canvas = canvasRef.current
    const img = imagesRef.current[index]
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const cw = canvas.clientWidth
    const ch = canvas.clientHeight
    if (canvas.width !== cw * dpr || canvas.height !== ch * dpr) {
      canvas.width = cw * dpr
      canvas.height = ch * dpr
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, cw, ch)

    // contain fit — keep the whole (transparent) object visible, no crop
    const ir = img.naturalWidth / img.naturalHeight
    const cr = cw / ch
    let dw = cw
    let dh = ch
    if (ir > cr) dh = cw / ir
    else dw = ch * ir
    const dx = (cw - dw) / 2
    const dy = (ch - dh) / 2
    ctx.drawImage(img, dx, dy, dw, dh)
  }

  // Repaint when scroll progress changes.
  const render = (p: number) => {
    const clamped = Math.max(0, Math.min(1, p))
    const frame = Math.min(
      FRAME_COUNT - 1,
      Math.round(clamped * (FRAME_COUNT - 1)),
    )
    if (frame === currentFrame.current) return
    currentFrame.current = frame
    requestAnimationFrame(() => draw(frame))
  }

  useMotionValueEvent(progress, 'change', render)

  // Initial paint once enough frames are ready / on resize.
  useEffect(() => {
    currentFrame.current = -1
    render(progress.get())
    const onResize = () => {
      currentFrame.current = -1
      render(progress.get())
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loaded])

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden
    />
  )
}
