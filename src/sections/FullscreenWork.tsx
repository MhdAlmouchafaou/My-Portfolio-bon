import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { type Project } from '@/data/portfolio'
import { useLang } from '@/i18n/LanguageContext'
import { useProjects } from '@/data/ProjectsContext'
import { slugForTech } from '@/lib/techCatalog'

/**
 * Fullscreen project showcase (the "window" gallery).
 *
 * Each project gets a tall scroll segment. Inside, a fullscreen panel is
 * sticky-pinned: the image sits behind, the content reveals, and as you keep
 * scrolling the panel scales down + rounds its corners + lifts away "like a
 * window" while the NEXT panel (already pinned underneath) takes over.
 *
 * Implementation: every panel is `position: sticky; top: 0`. Stacking order
 * (later panels on top via z-index) means a panel naturally gets covered by
 * the next. We additionally animate each panel's own exit (scale/round/opacity)
 * across its segment so the hand-off reads as a window sliding out.
 */
const MAX_FEATURED = 4

export function FullscreenWork() {
  const ref = useRef<HTMLElement>(null)
  const { t } = useLang()
  const { projects } = useProjects()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  // Only the first 4 projects appear in the scrollytelling showcase.
  const featured = projects.slice(0, MAX_FEATURED)
  const count = featured.length
  const hasMore = projects.length > MAX_FEATURED

  return (
    <section id="work" ref={ref} className="relative bg-paper">
      {/* Section heading scrolls in before the panels */}
      <div className="flex items-end justify-between gap-6 px-6 pt-28 pb-10 md:px-12">
        <div>
          <span className="font-mono text-xs tracking-widest text-ink-soft uppercase">
            {t.work.label}
          </span>
          <h2 className="mt-3 text-headline">
            {t.work.heading1}{' '}
            <span className="font-serif italic">{t.work.heading2}</span>
          </h2>
        </div>

        {hasMore && (
          <Link
            to="/projets"
            data-cursor
            className="group hidden shrink-0 items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-sm font-medium transition-colors hover:bg-ink hover:text-paper sm:flex"
          >
            {t.work.seeMore}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        )}
      </div>

      {featured.map((project, i) => (
        <Panel
          key={project.id}
          project={project}
          index={i}
          count={count}
          progress={scrollYProgress}
        />
      ))}

      {/* Mobile "see more" — below the panels */}
      {hasMore && (
        <div className="flex justify-center px-6 py-12 sm:hidden">
          <Link
            to="/projets"
            data-cursor
            className="group flex items-center gap-2 rounded-full border border-ink px-6 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            {t.work.seeMore}
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
          </Link>
        </div>
      )}
    </section>
  )
}

function Panel({
  project,
  index,
  count,
  progress,
}: {
  project: Project
  index: number
  count: number
  progress: MotionValue<number>
}) {
  const { t } = useLang()
  // Each panel owns a slice of the overall progress.
  const slice = 1 / count
  const start = index * slice
  const end = start + slice

  const isLast = index === count - 1

  // Exit animation over the tail of this panel's slice — unless it's the last.
  const exitStart = start + slice * 0.55
  const scale = useTransform(
    progress,
    [exitStart, end],
    [1, isLast ? 1 : 0.88],
  )
  const radius = useTransform(progress, [exitStart, end], [0, isLast ? 0 : 28])
  const yLift = useTransform(
    progress,
    [exitStart, end],
    ['0%', isLast ? '0%' : '-8%'],
  )
  const dim = useTransform(
    progress,
    [exitStart, end],
    [0, isLast ? 0 : 0.5],
  )

  // Image parallax within the panel.
  const imgScale = useTransform(progress, [start, end], [1.25, 1.05])

  return (
    <div className="relative h-[150vh]" style={{ zIndex: index + 1 }}>
      <motion.article
        style={{ scale, borderRadius: radius, y: yLift }}
        className="sticky top-0 flex h-dvh items-end overflow-hidden bg-ink will-change-transform"
      >
        {/* Background image */}
        <motion.img
          src={project.image}
          alt={project.title}
          style={{ scale: imgScale }}
          loading={index < 2 ? 'eager' : 'lazy'}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40" />
        {/* Dim overlay applied as it exits */}
        <motion.div style={{ opacity: dim }} className="absolute inset-0 bg-black" />

        {/* Top meta bar */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 pt-28 md:px-12">
          <span className="font-mono text-xs tracking-widest text-white/80 uppercase">
            0{index + 1} — {project.category}
          </span>
          <span className="font-mono text-xs tracking-widest text-white/80">
            {project.year}
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 w-full px-6 pb-16 text-paper md:px-12 md:pb-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <PanelTitle
                title={project.title}
                progress={progress}
                start={start}
              />
              <p className="mt-5 max-w-md text-base text-paper/85 md:text-lg">
                {project.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => {
                  const slug = slugForTech(tag)
                  return (
                    <span
                      key={tag}
                      className="flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 font-mono text-xs text-paper/85"
                    >
                      {slug && (
                        <img
                          src={`https://cdn.simpleicons.org/${slug}/ffffff`}
                          alt=""
                          className="size-3.5 opacity-90"
                          loading="lazy"
                        />
                      )}
                      {tag}
                    </span>
                  )
                })}
              </div>
            </div>

            <Link
              to={`/projet/${project.id}`}
              data-cursor
              data-cursor-label={t.work.caseStudy}
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-paper px-7 py-4 font-medium text-ink transition-colors hover:bg-electric hover:text-paper"
            >
              {t.work.caseStudy}
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
            </Link>
          </div>
        </div>
      </motion.article>
    </div>
  )
}

function PanelTitle({
  title,
  progress,
  start,
}: {
  title: string
  progress: MotionValue<number>
  start: number
}) {
  // Title rises as the panel enters its pinned zone.
  const y = useTransform(progress, [start, start + 0.06], ['40%', '0%'])
  const opacity = useTransform(progress, [start, start + 0.05], [0, 1])
  return (
    <div className="overflow-hidden">
      <motion.h3
        style={{ y, opacity }}
        className="font-display text-[clamp(2rem,4.5vw,4rem)] leading-[1.02] font-semibold tracking-tight text-balance"
      >
        {title}
      </motion.h3>
    </div>
  )
}
