import { useRef, useState } from 'react'
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import {
  stack,
  type Tech,
  type StackGroup,
  type Experience,
} from '@/data/portfolio'
import { useLang } from '@/i18n/LanguageContext'
import { localizeExperiences } from '@/i18n/localize'
import { useReducedMotion } from '@/hooks/useReducedMotion'

/**
 * Stack & parcours.
 *
 * Stack: one row per category, the techs set in large display type with
 * their logo in front. Each word rises from a mask as the row enters view,
 * the rows drift gently in opposite directions while scrolling, and a
 * hovered tech turns electric with its logo in its real brand color.
 *
 * Parcours: a vertical timeline whose spine draws itself as you scroll, with
 * entries alternating left/right and nodes that light up in sequence.
 */
export function Stack() {
  const { t } = useLang()
  return (
    <section
      id="stack"
      className="bg-paper text-ink relative overflow-hidden px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-ink-soft block font-mono text-xs tracking-widest uppercase"
        >
          {t.stack.label}
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-headline mt-3 mb-16"
        >
          {t.stack.heading1}{' '}
          <span className="font-serif italic">{t.stack.heading2}</span>
        </motion.h2>

        {/* Categories: one row per group, large type that drifts with the scroll */}
        <div className="border-line border-b">
          {stack.map((group, gi) => (
            <StackRow key={group.category} group={group} index={gi} />
          ))}
        </div>

        {/* Parcours timeline */}
        <div className="mt-32 md:mt-48">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-headline mb-16 text-center"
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

/* ---------------------------------- Rows ---------------------------------- */

const EASE = [0.16, 1, 0.3, 1] as const

function StackRow({ group, index }: { group: StackGroup; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { lang } = useLang()
  const n = group.items.length
  const unit =
    lang === 'en' ? (n > 1 ? 'tools' : 'tool') : n > 1 ? 'outils' : 'outil'
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  // Alternate rows drift in opposite directions, a few percent only.
  const from = index % 2 ? -2 : 2.5
  const to = index % 2 ? 0.5 : -0.5
  const x = useTransform(scrollYProgress, [0, 1], [`${from}%`, `${to}%`])

  return (
    <div
      ref={ref}
      className="border-line grid gap-x-10 gap-y-3 border-t py-5 md:grid-cols-[11rem_1fr] md:py-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
        className="flex items-baseline gap-3 md:flex-col md:gap-1 md:pt-1.5"
      >
        <h3 className="text-base font-semibold">{group.category}</h3>
        <span className="text-ink-soft text-sm tabular-nums">
          {n} {unit}
        </span>
      </motion.div>

      <motion.ul
        style={reduced ? undefined : { x }}
        className="stack-row font-display flex flex-wrap gap-x-[0.55em] gap-y-[0.2em] text-[clamp(1.25rem,2.4vw,2.15rem)] leading-[1.2] font-medium tracking-[-0.03em] md:will-change-transform"
      >
        {group.items.map((tech, ii) => (
          <TechWord
            key={tech.name}
            tech={tech}
            delay={ii * 0.05}
            last={ii === group.items.length - 1}
          />
        ))}
      </motion.ul>
    </div>
  )
}

function TechWord({
  tech,
  delay,
  last,
}: {
  tech: Tech
  delay: number
  last: boolean
}) {
  const [hover, setHover] = useState(false)
  const [broken, setBroken] = useState(false)

  return (
    <li className="overflow-hidden pb-[0.06em]">
      <motion.span
        initial={{ y: '105%' }}
        whileInView={{ y: '0%' }}
        viewport={{ once: true, margin: '0px 0px -8% 0px' }}
        transition={{ duration: 0.9, delay, ease: EASE }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        data-cursor
        className="group hover:text-electric inline-flex items-center gap-[0.28em] transition-colors duration-300"
      >
        <span className="relative inline-flex size-[0.8em] shrink-0 items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-rotate-12">
          {broken ? (
            <span className="text-ink-soft text-[0.6em]">
              {tech.name.charAt(0)}
            </span>
          ) : (
            <img
              src={
                hover
                  ? `https://cdn.simpleicons.org/${tech.slug}`
                  : `https://cdn.simpleicons.org/${tech.slug}/9a9a94`
              }
              alt=""
              aria-hidden="true"
              loading="lazy"
              onError={() => setBroken(true)}
              className="size-full"
            />
          )}
        </span>
        <span>
          {tech.name}
          {!last && <span className="text-ink-soft/60">,</span>}
        </span>
      </motion.span>
    </li>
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
      <div className="bg-line absolute top-0 bottom-0 left-4 w-px md:left-1/2 md:-translate-x-1/2">
        <motion.div
          style={{ scaleY: spineScale, transformOrigin: 'top' }}
          className="bg-ink h-full w-full"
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
        className="ring-paper absolute top-2 left-4 z-10 size-3.5 -translate-x-1/2 rounded-full ring-4 md:top-1/2 md:left-1/2 md:-translate-y-1/2"
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -15% 0px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4 }}
        data-cursor
        className={`group border-line rounded-2xl border bg-white/60 p-7 transition-shadow hover:shadow-[0_20px_60px_-24px_rgba(13,13,12,0.25)] ${
          left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'
        }`}
      >
        <span className="text-electric font-mono text-xs tracking-widest uppercase">
          {exp.period}
        </span>
        <h4 className="font-display mt-2 text-2xl font-semibold md:text-3xl">
          {exp.role}
        </h4>
        <div className="text-ink-soft">{exp.company}</div>
        <p className="text-ink-soft mt-3 text-sm md:text-base">
          {exp.description}
        </p>
      </motion.div>
    </div>
  )
}
