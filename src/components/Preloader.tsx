import { useRef, useState } from 'react'
import { profile } from '@/data/portfolio'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'

/**
 * Intro preloader (GSAP). One master timeline:
 *   1. the name rises letter by letter while a counter runs 0 → 100 and a
 *      hairline fills underneath;
 *   2. name and counter slide out upward;
 *   3. a two-layer curtain (ink, then electric blue) lifts off the page.
 * onDone fires as the curtain starts lifting, so the hero intro overlaps it.
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone
  const [done, setDone] = useState(false)

  useGSAP(
    () => {
      const finish = () => onDoneRef.current()

      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: reduce)', () => {
        setDone(true)
        finish()
      })

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(root)
        const counter = q('[data-counter]')[0] as HTMLElement
        const split = SplitText.create(q('[data-name]'), {
          type: 'chars',
          mask: 'chars',
        })

        // Start the intro from the top of the page with scroll locked.
        window.scrollTo(0, 0)
        document.body.style.overflow = 'hidden'

        const count = { v: 0 }
        const tl = gsap.timeline({
          defaults: { ease: 'expo.out' },
          onComplete: () => setDone(true),
        })

        tl.from(
          q('[data-meta]'),
          { autoAlpha: 0, y: -12, duration: 0.8, stagger: 0.08 },
          0,
        )
          .from(
            split.chars,
            { yPercent: 110, duration: 1.1, stagger: 0.06 },
            0.15,
          )
          .to(
            count,
            {
              v: 100,
              duration: 1.6,
              ease: 'power3.inOut',
              onUpdate: () => {
                counter.textContent = String(Math.round(count.v))
              },
            },
            0.1,
          )
          .fromTo(
            q('[data-bar]'),
            { scaleX: 0 },
            { scaleX: 1, duration: 1.6, ease: 'power3.inOut' },
            0.1,
          )
          // Exit: content leaves first…
          .to(
            split.chars,
            { yPercent: -110, duration: 0.7, ease: 'expo.in', stagger: 0.03 },
            '+=0.15',
          )
          .to(
            q('[data-out]'),
            { yPercent: -110, autoAlpha: 0, duration: 0.6, ease: 'expo.in' },
            '<',
          )
          // …then the curtain lifts and the hero begins underneath.
          .add(() => {
            document.body.style.overflow = ''
            finish()
          })
          .to(q('[data-curtain="ink"]'), {
            yPercent: -100,
            duration: 1.1,
            ease: 'expo.inOut',
          })
          .to(
            q('[data-curtain="blue"]'),
            { yPercent: -100, duration: 1.1, ease: 'expo.inOut' },
            '<0.08',
          )

        return () => {
          document.body.style.overflow = ''
        }
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  if (done) return null

  return (
    <div
      ref={root}
      className="pointer-events-none fixed inset-0 z-[10000]"
      aria-hidden
    >
      {/* Accent layer revealed for a split second as the ink lifts */}
      <div data-curtain="blue" className="bg-electric absolute inset-0" />

      <div
        data-curtain="ink"
        className="bg-ink text-paper pointer-events-auto absolute inset-0 flex flex-col justify-between px-6 py-8 md:px-12 md:py-12"
      >
        <div className="flex items-center justify-between font-mono text-xs tracking-widest uppercase">
          <span data-meta>Portfolio © 2026</span>
          <span data-meta>{profile.location}</span>
        </div>

        <div className="flex flex-1 items-center">
          <p data-name className="text-display leading-none font-medium">
            {profile.name}
            <span className="text-electric font-serif italic">.</span>
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex items-end justify-end overflow-hidden">
            <span
              data-out
              className="inline-block font-serif text-6xl tabular-nums md:text-8xl"
            >
              <span data-counter>0</span>
            </span>
          </div>
          <div className="bg-paper/15 h-px w-full">
            <div data-bar className="bg-paper h-full w-full origin-left" />
          </div>
        </div>
      </div>
    </div>
  )
}
