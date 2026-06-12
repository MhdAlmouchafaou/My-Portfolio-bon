import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ArrowRight, Code2 } from 'lucide-react'
import { profile } from '@/data/portfolio'
import { Reveal } from '@/components/anim/Reveal'
import { Magnetic } from '@/components/anim/Magnetic'
import { Lightbox } from '@/components/Lightbox'
import { useLang } from '@/i18n/LanguageContext'
import { useProjects } from '@/data/ProjectsContext'
import { useSEO, SEO_SITE } from '@/hooks/useSEO'
import { slugForTech } from '@/lib/techCatalog'

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { t, lang } = useLang()
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const { projects } = useProjects()
  const index = projects.findIndex((p) => p.id === id)
  const project = projects[index]
  const next = projects[(index + 1) % projects.length]

  // Per-project SEO + CreativeWork structured data (Google & AI).
  useSEO({
    lang,
    path: `/projet/${id}`,
    title: project
      ? `${project.title} — ${project.category} · MHD Almouchafaou`
      : 'Projet — MHD Almouchafaou',
    description: project?.description ?? 'Projet de MHD Almouchafaou.',
    image: project?.image,
    jsonLd: project
      ? {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description: project.overview ?? project.description,
          url: `${SEO_SITE}/projet/${project.id}`,
          image: project.image,
          dateCreated: project.year,
          keywords: project.tags.join(', '),
          inLanguage: lang === 'fr' ? 'fr-FR' : 'en-US',
          creator: {
            '@type': 'Person',
            name: profile.fullName,
            url: SEO_SITE,
          },
        }
      : undefined,
  })

  // Always start at the top when opening a case study.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!project) {
    return (
      <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-paper px-6 text-center">
        <h1 className="text-headline">{t.detail.notFound}</h1>
        <Link
          to="/"
          data-cursor
          className="rounded-full bg-ink px-6 py-3 text-paper"
        >
          {t.detail.backHome}
        </Link>
      </main>
    )
  }

  return (
    <main className="bg-paper text-ink">
      {/* Top bar */}
      <div className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-5">
        <nav className="flex w-full max-w-5xl items-center justify-between rounded-full border border-ink/10 bg-paper/70 px-2 py-2 pl-5 backdrop-blur-xl">
          <button
            onClick={() => navigate('/')}
            data-cursor
            className="flex items-center gap-2 text-sm text-ink/80 transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-4" />
            {t.detail.back}
          </button>
          <Link
            to="/"
            data-scroll-to="body"
            data-cursor
            className="font-display text-xl leading-none font-semibold tracking-tight"
          >
            MHD<span className="text-electric">.</span>
          </Link>
          <Magnetic strength={0.3}>
            <a
              href="#contact-cta"
              data-cursor
              className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-electric"
            >
              {t.detail.cta}
            </a>
          </Magnetic>
        </nav>
      </div>

      {/* Hero */}
      <header className="px-6 pt-36 pb-12 md:px-12 md:pt-44">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <span className="font-mono text-xs tracking-widest text-ink-soft uppercase">
              {project.category} — {project.year}
            </span>
          </Reveal>
          <Reveal index={1}>
            <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] font-semibold tracking-tight text-balance">
              {project.title}
            </h1>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-6 max-w-2xl text-lg text-ink-soft md:text-xl">
              {project.description}
            </p>
          </Reveal>

          {/* Meta + actions */}
          <Reveal index={3}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <Magnetic strength={0.3}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor
                    data-cursor-label={t.detail.viewProject}
                    className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-medium text-paper transition-colors hover:bg-electric"
                  >
                    {t.detail.viewProject}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                  </a>
                </Magnetic>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 font-medium transition-colors hover:bg-ink/5"
                >
                  <Code2 className="size-4" />
                  {t.detail.sourceCode}
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </header>

      {/* Cover image */}
      <Reveal>
        <div className="px-6 md:px-12">
          <div
            className="mx-auto aspect-[16/9] max-w-7xl overflow-hidden rounded-3xl"
            style={{ backgroundColor: project.accent }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Reveal>

      {/* Meta strip */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 border-y border-line py-10 md:grid-cols-4">
          {[
            { k: t.detail.meta.role, v: project.role },
            { k: t.detail.meta.client, v: project.client },
            { k: t.detail.meta.year, v: project.year },
            { k: t.detail.meta.duration, v: project.duration },
          ]
            .filter((m) => m.v)
            .map((m, i) => (
              <Reveal key={m.k} index={i}>
                <div>
                  <div className="font-mono text-xs tracking-widest text-ink-soft uppercase">
                    {m.k}
                  </div>
                  <div className="mt-2 text-lg font-medium">{m.v}</div>
                </div>
              </Reveal>
            ))}
        </div>
      </section>

      {/* Overview */}
      {project.overview && (
        <section className="px-6 pb-20 md:px-12 md:pb-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <span className="mb-8 block font-mono text-xs tracking-widest text-ink-soft uppercase">
                {t.detail.overview}
              </span>
            </Reveal>
            <Reveal index={1}>
              <p className="max-w-4xl text-2xl leading-snug font-medium md:text-3xl">
                {project.overview}
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {/* Challenge / Solution / Result */}
      <section className="px-6 pb-20 md:px-12 md:pb-28">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-3">
          {[
            { k: '01', t: t.detail.challenge, v: project.challenge },
            { k: '02', t: t.detail.solution, v: project.solution },
            { k: '03', t: t.detail.result, v: project.result },
          ]
            .filter((c) => c.v)
            .map((c, i) => (
              <Reveal key={c.k} index={i}>
                <div className="border-t border-line pt-6">
                  <span className="font-mono text-sm text-electric">{c.k}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold">
                    {c.t}
                  </h3>
                  <p className="mt-4 text-ink-soft">{c.v}</p>
                </div>
              </Reveal>
            ))}
        </div>
      </section>

      {/* Features + Stack */}
      <section className="px-6 pb-20 md:px-12 md:pb-28">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2">
          {project.features && project.features.length > 0 && (
            <div>
              <Reveal>
                <h3 className="mb-8 font-display text-2xl font-semibold">
                  {t.detail.features}
                </h3>
              </Reveal>
              <ul className="flex flex-col">
                {project.features.map((f, i) => (
                  <Reveal key={f} index={i}>
                    <li className="flex items-center gap-4 border-b border-line py-4">
                      <span className="font-mono text-xs text-ink-soft">
                        0{i + 1}
                      </span>
                      <span className="text-lg">{f}</span>
                    </li>
                  </Reveal>
                ))}
              </ul>
            </div>
          )}

          <div>
            <Reveal>
              <h3 className="mb-8 font-display text-2xl font-semibold">
                {t.detail.stack}
              </h3>
            </Reveal>
            <div className="flex flex-wrap gap-3">
              {project.tags.map((tag, i) => {
                const slug = slugForTech(tag)
                return (
                  <Reveal key={tag} index={i}>
                    <span className="flex items-center gap-2.5 rounded-full border border-line bg-white/60 py-2.5 pr-5 pl-2.5">
                      <span className="flex size-8 items-center justify-center rounded-full bg-paper">
                        {slug ? (
                          <img
                            src={`https://cdn.simpleicons.org/${slug}/0d0d0c`}
                            alt={tag}
                            width={16}
                            height={16}
                            className="size-4"
                          />
                        ) : (
                          <span className="font-display text-xs font-semibold text-ink-soft">
                            {tag.charAt(0)}
                          </span>
                        )}
                      </span>
                      <span className="font-medium">{tag}</span>
                    </span>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="px-6 pb-20 md:px-12 md:pb-28">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <span className="mb-8 block font-mono text-xs tracking-widest text-ink-soft uppercase">
                {t.detail.gallery}
              </span>
            </Reveal>
            {/* Masonry: images keep their natural proportions (no crop),
                laid out across columns. Click to open the fullscreen viewer. */}
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
              {project.gallery.map((src, i) => (
                <Reveal key={src} index={i % 3}>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    data-cursor
                    data-cursor-label="Voir"
                    className="group block w-full overflow-hidden rounded-2xl border border-line"
                  >
                    <img
                      src={src}
                      alt={`${project.title} — vue ${i + 1}`}
                      loading="lazy"
                      className="w-full transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next project + CTA */}
      <section
        id="contact-cta"
        className="border-t border-line px-6 py-24 md:px-12 md:py-32"
      >
        <div className="mx-auto max-w-6xl">
          <span className="font-mono text-xs tracking-widest text-ink-soft uppercase">
            {t.detail.nextProject}
          </span>
          <Link
            to={`/projet/${next.id}`}
            data-cursor
            data-cursor-label={t.detail.viewProject}
            className="group mt-4 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          >
            <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-3">
              {next.title}
            </h2>
            <ArrowRight className="size-10 shrink-0 transition-transform duration-500 group-hover:translate-x-3" />
          </Link>

          <div className="mt-20 flex flex-col items-start gap-6 border-t border-line pt-12 md:flex-row md:items-center md:justify-between">
            <p className="max-w-md text-2xl font-medium">
              {t.detail.similarCta}{' '}
              <span className="font-serif italic">
                {t.detail.similarCtaItalic}
              </span>
            </p>
            <Magnetic strength={0.4}>
              <Link
                to="/"
                data-cursor
                className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-paper transition-colors hover:bg-electric"
              >
                {t.detail.backHome}
                <ArrowLeft className="size-4" />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* Fullscreen image viewer */}
      <Lightbox
        images={project.gallery ?? []}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </main>
  )
}
