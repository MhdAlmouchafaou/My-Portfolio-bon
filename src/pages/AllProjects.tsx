import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/anim/Reveal'
import { Magnetic } from '@/components/anim/Magnetic'
import { useLang } from '@/i18n/LanguageContext'
import { useProjects } from '@/data/ProjectsContext'
import { useSEO } from '@/hooks/useSEO'
import { slugForTech } from '@/lib/techCatalog'

/** Full listing of every project, in a responsive grid. */
export function AllProjects() {
  const { t, lang } = useLang()
  const { projects } = useProjects()
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  useSEO({
    lang,
    path: '/projets',
    title:
      lang === 'fr'
        ? 'Tous les projets — MHD Almouchafaou'
        : 'All projects — MHD Almouchafaou',
    description:
      lang === 'fr'
        ? 'L’ensemble des réalisations de MHD Almouchafaou : applications web et mobiles.'
        : 'Every project by MHD Almouchafaou: web and mobile applications.',
  })

  return (
    <main className="min-h-dvh bg-paper text-ink">
      {/* Top bar */}
      <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-5">
        <nav className="flex w-full max-w-5xl items-center justify-between rounded-full border border-ink/10 bg-paper/70 px-2 py-2 pl-5 backdrop-blur-xl">
          <button
            onClick={() => navigate('/')}
            data-cursor
            className="flex items-center gap-2 text-sm text-ink/80 transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" />
            {t.work.back}
          </button>
          <Link
            to="/"
            data-cursor
            className="font-display text-xl leading-none font-semibold tracking-tight"
          >
            MHD<span className="text-electric">.</span>
          </Link>
          <Magnetic strength={0.3}>
            <a
              href="/#contact"
              data-cursor
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-electric"
            >
              {t.nav.cta}
            </a>
          </Magnetic>
        </nav>
      </div>

      {/* Header */}
      <header className="px-6 pt-36 pb-12 md:px-12 md:pt-44">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <span className="font-mono text-xs tracking-widest text-ink-soft uppercase">
              {t.work.label}
            </span>
          </Reveal>
          <Reveal index={1}>
            <h1 className="mt-3 text-headline">
              {t.work.allTitle.split(' ').slice(0, -1).join(' ')}{' '}
              <span className="font-serif italic">
                {t.work.allTitle.split(' ').slice(-1)}
              </span>
            </h1>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-4 max-w-lg text-ink-soft">{t.work.allSubtitle}</p>
          </Reveal>
        </div>
      </header>

      {/* Grid */}
      <section className="px-6 pb-28 md:px-12 md:pb-40">
        <div className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.id} index={i % 3}>
              <Link
                to={`/projet/${project.id}`}
                data-cursor
                data-cursor-label={t.work.caseStudy}
                className="group block"
              >
                {/* Cover */}
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-2xl"
                  style={{ backgroundColor: project.accent }}
                >
                  {project.image && (
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute top-4 left-4 rounded-full bg-ink/70 px-3 py-1 font-mono text-[10px] tracking-widest text-paper uppercase backdrop-blur">
                    {project.category}
                  </span>
                  <ArrowUpRight className="absolute top-4 right-4 size-5 text-paper opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100" />
                </div>

                {/* Info */}
                <div className="mt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-2xl font-medium transition-colors group-hover:text-electric">
                      {project.title}
                    </h3>
                    <span className="font-mono text-sm text-ink-soft">
                      {project.year}
                    </span>
                  </div>
                  <p className="mt-1.5 line-clamp-2 text-sm text-ink-soft">
                    {project.description}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 4).map((tag) => {
                      const slug = slugForTech(tag)
                      return (
                        <span
                          key={tag}
                          className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-1 font-mono text-[11px] text-ink-soft"
                        >
                          {slug && (
                            <img
                              src={`https://cdn.simpleicons.org/${slug}/9a9a94`}
                              alt=""
                              className="size-3"
                              loading="lazy"
                            />
                          )}
                          {tag}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  )
}
