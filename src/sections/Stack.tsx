import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { stack, type Tech, type Experience } from '@/data/portfolio'
import { useLang } from '@/i18n/LanguageContext'
import { localizeExperiences } from '@/i18n/localize'

/**
 * Stack & parcours.
 *
 * Stack: shown by category (Frontend / Backend / Outils) so everything is
 * visible at a glance — no waiting for a marquee. Each tech is a logo chip
 * that springs in on scroll (staggered) and lights up to its real brand
 * color on hover.
 *
 * Parcours: a vertical timeline whose spine draws itself as you scroll, with
 * entries alternating left/right and nodes that light up in sequence.
 */
export function Stack() {
  const { t } = useLang()
  return (
    <section
      id="stack"
      className="relative overflow-hidden bg-paper px-6 py-28 text-ink md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="block font-mono text-xs tracking-widest text-ink-soft uppercase"
        >
          {t.stack.label}
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 mb-16 text-headline"
        >
          {t.stack.heading1}{' '}
          <span className="font-serif italic">{t.stack.heading2}</span>
        </motion.h2>

        {/* Categories — all visible, no scrolling required */}
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
          {stack.map((group, gi) => (
            <div key={group.category}>
              <div className="mb-6 flex items-baseline gap-3 border-b border-line pb-4">
                <span className="font-mono text-sm text-electric">
                  0{gi + 1}
                </span>
                <h3 className="font-display text-2xl font-semibold">
                  {group.category}
                </h3>
                <span className="ml-auto font-mono text-xs text-ink-soft">
                  {group.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-3">
                {group.items.map((tech, ii) => (
                  <TechChip key={tech.name} tech={tech} delay={ii * 0.06} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Parcours timeline */}
        <div className="mt-32 md:mt-48">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-16 text-center text-headline"
          >
            {t.stack.timeline}
            <span className="text-electric">.</span>
          </motion.h3>

          <Timeline />
        </div>
      </div>
    </section>
  )
}

/* --------------------------------- Chip ----------------------------------- */

function TechChip({ tech, delay }: { tech: Tech; delay: number }) {
  const [hover, setHover] = useState(false)
  const [broken, setBroken] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      data-cursor
      className="flex items-center gap-2.5 rounded-full border border-line bg-white/60 py-2.5 pr-5 pl-2.5 transition-colors hover:border-ink/25"
    >
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-paper">
        {broken ? (
          <span className="font-display text-sm font-semibold text-ink-soft">
            {tech.name.charAt(0)}
          </span>
        ) : (
          <img
            src={
              hover
                ? `https://cdn.simpleicons.org/${tech.slug}`
                : `https://cdn.simpleicons.org/${tech.slug}/9a9a94`
            }
            alt={tech.name}
            width={18}
            height={18}
            loading="lazy"
            onError={() => setBroken(true)}
            className="size-[18px]"
          />
        )}
      </span>
      <span className="text-base font-medium whitespace-nowrap">
        {tech.name}
      </span>
    </motion.div>
  )
}

/* -------------------------------- Timeline -------------------------------- */

function Timeline() {
  const ref = useRef<HTMLDivElement>(null)
  const { lang } = useLang()
  const experiences = localizeExperiences(lang)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.6'],
  })
  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={ref} className="relative mx-auto max-w-5xl">
      <div className="absolute top-0 bottom-0 left-4 w-px bg-line md:left-1/2 md:-translate-x-1/2">
        <motion.div
          style={{ scaleY: spineScale, transformOrigin: 'top' }}
          className="h-full w-full bg-ink"
        />
      </div>

      <div className="flex flex-col gap-12 md:gap-20">
        {experiences.map((exp, i) => (
          <TimelineItem
            key={exp.company}
            exp={exp}
            index={i}
            progress={scrollYProgress}
            total={experiences.length}
          />
        ))}
      </div>
    </div>
  )
}

function TimelineItem({
  exp,
  index,
  progress,
  total,
}: {
  exp: Experience
  index: number
  progress: MotionValue<number>
  total: number
}) {
  const left = index % 2 === 0
  const at = index / total

  const nodeScale = useTransform(progress, [at, at + 0.08], [0, 1])
  const nodeBg = useTransform(progress, [at, at + 0.08], ['#e0ddd4', '#3b3bff'])

  return (
    <div className="relative grid grid-cols-1 items-center gap-x-12 pl-12 md:grid-cols-2 md:pl-0">
      <motion.div
        style={{ scale: nodeScale, backgroundColor: nodeBg }}
        className="absolute top-2 left-4 z-10 size-3.5 -translate-x-1/2 rounded-full ring-4 ring-paper md:top-1/2 md:left-1/2 md:-translate-y-1/2"
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4 }}
        data-cursor
        className={`group rounded-2xl border border-line bg-white/60 p-7 transition-shadow hover:shadow-[0_20px_60px_-24px_rgba(13,13,12,0.25)] ${
          left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'
        }`}
      >
        <span className="font-mono text-xs tracking-widest text-electric uppercase">
          {exp.period}
        </span>
        <h4 className="mt-2 font-display text-2xl font-semibold md:text-3xl">
          {exp.role}
        </h4>
        <div className="text-ink-soft">{exp.company}</div>
        <p className="mt-3 text-sm text-ink-soft md:text-base">
          {exp.description}
        </p>
      </motion.div>
    </div>
  )
}
