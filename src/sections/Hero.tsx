import { useEffect, useRef } from 'react'
import { ArrowDownRight } from 'lucide-react'
import { gsap, SplitText, useGSAP } from '@/lib/gsap'
import { useLang } from '@/i18n/LanguageContext'

/**
 * Hero — light/Swiss, full screen, animated with GSAP.
 *
 * Intro (plays when the preloader lifts):
 *   • a hairline grid draws itself across the screen;
 *   • the name label decodes (ScrambleText) after its rule extends;
 *   • each title letter rises from its own mask with a slight tilt
 *     (SplitText), line 1 from the left, line 2 from the right;
 *   • the electric dot pops, then the role decodes and the scroll cue lands.
 *
 * Scroll (ScrollTrigger, scrubbed, no pinning): as the hero leaves, the
 * letters of each line tear apart to opposite sides, skewing and fading,
 * while the whole block drifts slower than the page for depth.
 *
 * Pointer (fine pointers only): the two lines float in opposite directions
 * with the cursor, the grid counter-moves slightly.
 *
 * Remounted per language so SplitText always works on fresh text.
 */
export function Hero({ ready }: { ready: boolean }) {
  const { lang } = useLang()
  return <HeroInner key={lang} ready={ready} />
}

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

function HeroInner({ ready }: { ready: boolean }) {
  const { t } = useLang()
  const root = useRef<HTMLElement>(null)
  const intro = useRef<gsap.core.Timeline | null>(null)
  const readyRef = useRef(ready)
  readyRef.current = ready

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()

      /* ---------------- Intro + scroll (motion allowed) ---------------- */
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const splitOpts = {
          type: 'words,chars',
          mask: 'words' as const,
          wordsClass: 'hw',
          charsClass: 'hc',
        }
        const split1 = SplitText.create(q('[data-title="1"]'), splitOpts)
        const split2 = SplitText.create(q('[data-title="2"]'), splitOpts)
        // Clip vertically only, so letters can still fly out sideways on scroll.
        gsap.set([...split1.masks, ...split2.masks], {
          overflowX: 'visible',
          overflowY: 'clip',
        })

        const chars1 = split1.chars
        const chars2 = split2.chars
        const vLines = q('[data-grid-v]')
        const hLines = q('[data-grid-h]')
        const eyebrowRule = q('[data-eyebrow-rule]')
        const eyebrow = q('[data-eyebrow]')
        const role = q('[data-role]')
        const dot = q('[data-dot]')
        const cue = q('[data-cue]')
        const arrow = q('[data-cue-arrow]')

        // Initial states (applied before first paint).
        gsap.set(chars1, {
          yPercent: 120,
          rotate: 9,
          transformOrigin: '0% 100%',
        })
        gsap.set(chars2, {
          yPercent: 120,
          rotate: -9,
          transformOrigin: '100% 100%',
        })
        gsap.set(vLines, { scaleY: 0, transformOrigin: '50% 0%' })
        gsap.set(hLines, { scaleX: 0, transformOrigin: '0% 50%' })
        gsap.set(eyebrowRule, { scaleX: 0, transformOrigin: '0% 50%' })
        gsap.set([eyebrow, role], { autoAlpha: 0 })
        gsap.set(dot, { scale: 0, transformOrigin: '50% 75%' })
        gsap.set(cue, { autoAlpha: 0, y: 24 })

        const arrowLoop = gsap.to(arrow, {
          x: 4,
          y: 4,
          duration: 0.9,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          paused: true,
        })

        const scramble = (delay = 0.3) => ({
          text: '{original}',
          chars: SCRAMBLE_CHARS,
          revealDelay: delay,
          speed: 0.6,
        })

        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: 'expo.out' },
        })
        tl.to(
          vLines,
          { scaleY: 1, duration: 1.8, ease: 'expo.inOut', stagger: 0.12 },
          0,
        )
          .to(
            hLines,
            { scaleX: 1, duration: 1.8, ease: 'expo.inOut', stagger: 0.14 },
            0.1,
          )
          .to(eyebrowRule, { scaleX: 1, duration: 1.1 }, 0.3)
          .set(eyebrow, { autoAlpha: 1 }, 0.4)
          .to(
            eyebrow,
            { duration: 1.1, ease: 'none', scrambleText: scramble() },
            0.4,
          )
          .to(
            chars1,
            { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.04 },
            0.45,
          )
          .to(
            chars2,
            {
              yPercent: 0,
              rotate: 0,
              duration: 1.4,
              stagger: { each: 0.04, from: 'end' },
            },
            0.6,
          )
          .to(dot, { scale: 1, duration: 1, ease: 'back.out(4)' }, 1.25)
          .set(role, { autoAlpha: 1 }, 1.05)
          .to(
            role,
            { duration: 1.3, ease: 'none', scrambleText: scramble(0.4) },
            1.05,
          )
          .to(cue, { autoAlpha: 1, y: 0, duration: 1.1 }, 1.5)
          .add(() => {
            arrowLoop.play()
          }, 2.2)

        intro.current = tl
        if (readyRef.current) tl.play()

        /* Scroll-out: scrubbed directly to the scroll position (Lenis already
           smooths it), so it stays glued to the finger. Targets only props the
           intro doesn't touch (x / skew / opacity on letters, wrappers for
           the rest), so both can overlap safely. */
        const vw = () => window.innerWidth
        const spread = (dir: -1 | 1, n: number) => (i: number) => {
          // Outer letters travel furthest → the word tears open.
          const p = n > 1 ? i / (n - 1) : 0
          const outward = dir === -1 ? 1 - p : p
          return dir * vw() * (0.2 + 0.7 * outward)
        }

        gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
            defaults: { ease: 'none' },
          })
          .to(
            q('[data-content]'),
            { y: () => window.innerHeight * 0.3, duration: 1 },
            0,
          )
          .to(q('[data-cue-wrap]'), { autoAlpha: 0, duration: 0.12 }, 0)
          .to(q('[data-fade]'), { autoAlpha: 0, y: -40, duration: 0.35 }, 0)
          .to(
            chars1,
            {
              x: spread(-1, chars1.length),
              skewX: 16,
              ease: 'power2.in',
              duration: 0.7,
            },
            0,
          )
          .to(
            chars2,
            {
              x: spread(1, chars2.length),
              skewX: -16,
              ease: 'power2.in',
              duration: 0.7,
            },
            0,
          )
          .to(dot, { x: () => vw() * 0.9, ease: 'power2.in', duration: 0.7 }, 0)
          .to(
            [...chars1, ...chars2, ...dot],
            { opacity: 0, duration: 0.35 },
            0.3,
          )
          .to(q('[data-grid]'), { autoAlpha: 0, duration: 0.5 }, 0.1)

        return () => {
          intro.current = null
        }
      })

      /* ---------------- Pointer parallax (fine pointers only) ------------- */
      mm.add(
        '(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)',
        () => {
          const el = root.current
          if (!el) return
          const opts = { duration: 1.4, ease: 'power3' }
          const l1x = gsap.quickTo(q('[data-par="1"]'), 'x', opts)
          const l1y = gsap.quickTo(q('[data-par="1"]'), 'y', opts)
          const l2x = gsap.quickTo(q('[data-par="2"]'), 'x', opts)
          const l2y = gsap.quickTo(q('[data-par="2"]'), 'y', opts)
          const gx = gsap.quickTo(q('[data-grid-inner]'), 'x', opts)
          const gy = gsap.quickTo(q('[data-grid-inner]'), 'y', opts)

          const onMove = (e: PointerEvent) => {
            const nx = e.clientX / window.innerWidth - 0.5
            const ny = e.clientY / window.innerHeight - 0.5
            l1x(nx * 36)
            l1y(ny * 18)
            l2x(nx * -36)
            l2y(ny * -18)
            gx(nx * -12)
            gy(ny * -12)
          }
          const onLeave = () => {
            ;[l1x, l1y, l2x, l2y, gx, gy].forEach((fn) => fn(0))
          }
          el.addEventListener('pointermove', onMove)
          el.addEventListener('pointerleave', onLeave)
          return () => {
            el.removeEventListener('pointermove', onMove)
            el.removeEventListener('pointerleave', onLeave)
          }
        },
      )

      return () => mm.revert()
    },
    { scope: root },
  )

  // Start the intro the moment the preloader starts lifting.
  useEffect(() => {
    if (ready) intro.current?.play()
  }, [ready])

  return (
    <section ref={root} className="bg-paper relative h-svh overflow-hidden">
      {/* Swiss hairline grid (decorative) */}
      <div
        data-grid
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <div data-grid-inner className="absolute -inset-4">
          <span
            data-grid-v
            className="bg-ink/[0.08] absolute top-0 left-10 h-full w-px md:left-16"
          />
          <span
            data-grid-v
            className="bg-ink/[0.08] absolute top-0 left-1/2 h-full w-px"
          />
          <span
            data-grid-v
            className="bg-ink/[0.08] absolute top-0 right-10 h-full w-px md:right-16"
          />
          <span
            data-grid-h
            className="bg-ink/[0.08] absolute inset-x-0 top-[20%] h-px"
          />
          <span
            data-grid-h
            className="bg-ink/[0.08] absolute inset-x-0 bottom-[18%] h-px"
          />
        </div>
      </div>

      <div
        data-content
        className="relative z-10 flex h-full flex-col items-center justify-center px-6"
      >
        <div className="flex w-full max-w-[1600px] flex-col">
          {/* Line 1 */}
          <div data-par="1" className="self-start">
            <span
              data-fade
              className="text-ink-soft mb-4 flex items-center gap-3 font-mono text-xs tracking-widest uppercase"
            >
              <span
                data-eyebrow-rule
                className="bg-ink/30 inline-block h-px w-10"
              />
              <span data-eyebrow>{t.hero.eyebrow}</span>
            </span>
            <h1
              data-title="1"
              className="font-display text-[clamp(2.5rem,8.5vw,8.5rem)] leading-[0.85] font-semibold tracking-tight"
            >
              {t.hero.titleLine1}
            </h1>
          </div>

          {/* Line 2 */}
          <div data-par="2" className="mt-3 self-end text-right md:mt-6">
            <div className="font-serif text-[clamp(2.5rem,8.5vw,8.5rem)] leading-[0.85] italic">
              <h1 data-title="2" className="inline">
                {t.hero.titleLine2}
              </h1>
              <span
                data-dot
                aria-hidden
                className="text-electric inline-block not-italic"
              >
                .
              </span>
            </div>
            <span
              data-fade
              className="text-ink-soft mt-4 block font-mono text-xs tracking-widest uppercase"
            >
              <span data-role>{t.hero.role}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom cue */}
      <div data-cue-wrap className="absolute right-6 bottom-8 z-10 md:right-12">
        <span
          data-cue
          className="text-ink flex items-center gap-2 font-mono text-xs tracking-widest uppercase"
        >
          {t.hero.scroll}
          <span data-cue-arrow className="inline-flex">
            <ArrowDownRight className="size-4" />
          </span>
        </span>
      </div>
    </section>
  )
}
