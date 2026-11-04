import { useRef } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { profile } from '@/data/portfolio'
import { CountUp } from '@/components/anim/CountUp'
import { useLang } from '@/i18n/LanguageContext'
import { localizeStats } from '@/i18n/localize'

/**
 * About (effect #2 — pinned zoom/parallax). A pinned full-bleed image
 * zooms out as you scroll while the statement text slides up over it and
 * brightens word-by-word. Followed by a stats row.
 */
export function About() {
  const pinRef = useRef<HTMLDivElement>(null)
  const { t } = useLang()
  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ['start start', 'end start'],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1.4, 1])
  const textY = useTransform(scrollYProgress, [0, 1], ['40vh', '-40vh'])
  const overlay = useTransform(scrollYProgress, [0, 0.5, 1], [0.55, 0.4, 0.55])

  return (
    <section id="about" className="bg-paper">
      {/* Pinned cinematic block */}
      <div ref={pinRef} className="relative h-[260vh]">
        <div className="sticky top-0 h-dvh overflow-hidden">
          <motion.img
            src={profile.portrait}
            alt={profile.fullName}
            style={{ scale, transformOrigin: '50% 0%' }}
            className="h-full w-full object-cover object-top"
            loading="lazy"
          />
          <motion.div
            style={{ opacity: overlay }}
            className="absolute inset-0 bg-black"
          />

          {/* Sliding statement */}
          <motion.div
            style={{ y: textY }}
            className="absolute inset-0 flex items-center justify-center px-6"
          >
            <p className="text-headline text-paper max-w-5xl text-center font-medium">
              <span className="font-serif italic">
                {t.about.statement.lead}
              </span>{' '}
              {t.about.statement.rest}
            </p>
          </motion.div>

          <span className="text-paper/70 absolute top-28 left-6 font-mono text-xs tracking-widest uppercase md:left-12">
            {t.about.label}
          </span>
        </div>
      </div>

      {/* Intro paragraph that brightens word-by-word */}
      <div className="px-6 pt-28 md:px-12 md:pt-40">
        <div className="mx-auto max-w-6xl">
          <WordReveal text={t.about.intro} />
        </div>
      </div>

      {/* Stats — each column drifts at its own speed (parallax), counts up,
          and fades out as it leaves the viewport (the "disappear" wow). */}
      <StatsBand />
    </section>
  )
}

function StatsBand() {
  const ref = useRef<HTMLDivElement>(null)
  const { lang } = useLang()
  const stats = localizeStats(lang)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Different parallax depth per column for a layered feel.
  const depths = [120, 220, 60, 180]

  return (
    <div
      ref={ref}
      className="mx-auto mt-24 grid max-w-6xl grid-cols-2 gap-y-16 px-6 py-28 md:grid-cols-4 md:px-12 md:py-40"
    >
      {stats.map((s, i) => (
        <StatItem
          key={s.label}
          value={s.value}
          suffix={s.suffix}
          label={s.label}
          depth={depths[i % depths.length]}
          progress={scrollYProgress}
        />
      ))}
    </div>
  )
}

function StatItem({
  value,
  suffix,
  label,
  depth,
  progress,
}: {
  value: number
  suffix: string
  label: string
  depth: number
  progress: MotionValue<number>
}) {
  const y = useTransform(progress, [0, 1], [depth, -depth])
  // Fade in on entry, hold, fade out on exit.
  const opacity = useTransform(progress, [0, 0.25, 0.75, 1], [0, 1, 1, 0])

  return (
    <motion.div style={{ y, opacity }} className="will-change-transform">
      <div className="font-display text-[clamp(2.75rem,5.5vw,5rem)] leading-[0.9] font-semibold tracking-tight tabular-nums">
        <CountUp value={value} suffix={suffix} />
      </div>
      <div className="text-ink-soft mt-3 max-w-[14ch] text-sm">{label}</div>
    </motion.div>
  )
}

function WordReveal({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'end 0.5'],
  })
  const words = text.split(' ')

  return (
    <p
      ref={ref}
      className="text-headline flex flex-wrap leading-tight font-medium"
    >
      {words.map((word, i) => {
        const start = i / words.length
        const end = start + 1 / words.length
        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {word}
          </Word>
        )
      })}
    </p>
  )
}

function Word({
  children,
  progress,
  range,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <span className="mr-[0.25em]">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  )
}
