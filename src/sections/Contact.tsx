import { profile } from '@/data/portfolio'
import { TextReveal } from '@/components/anim/TextReveal'
import { Magnetic } from '@/components/anim/Magnetic'
import { Reveal } from '@/components/anim/Reveal'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '@/i18n/LanguageContext'

/** Contact / Footer — oversized call to action with a magnetic email button. */
export function Contact() {
  const { t } = useLang()
  const year = 2026

  return (
    <footer
      id="contact"
      className="flex min-h-dvh flex-col justify-between px-6 py-16 md:px-12"
    >
      <div className="flex flex-1 flex-col justify-center">
        <Reveal>
          <span className="mb-10 block font-mono text-xs tracking-widest text-ink-soft uppercase">
            {t.contact.label}
          </span>
        </Reveal>

        <TextReveal
          key={t.contact.heading1}
          el="h2"
          text={t.contact.heading1}
          className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] font-semibold tracking-tight"
        />
        <TextReveal
          key={t.contact.heading2}
          el="h2"
          text={t.contact.heading2}
          delay={0.15}
          className="font-serif text-[clamp(2.5rem,7vw,6rem)] leading-[1] italic"
        />

        <div className="mt-12 md:mt-16">
          <Magnetic strength={0.5} className="inline-block max-w-full">
            <a
              href={`mailto:${profile.email}`}
              data-cursor
              data-cursor-label="Écrire"
              className="group inline-flex max-w-full items-center gap-2.5 rounded-full bg-ink px-5 py-3.5 text-sm text-paper transition-colors hover:bg-electric sm:gap-4 sm:px-8 sm:py-5 sm:text-lg md:text-xl"
            >
              <span className="truncate">{profile.email}</span>
              <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:rotate-45 sm:size-5" />
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Footer bar */}
      <div className="mt-20 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="font-serif text-2xl">{profile.fullName}</div>
          <div className="mt-1 text-sm text-ink-soft">
            {t.contact.footerRole} — {profile.location}
          </div>
          <div className="mt-2 text-sm text-ink-soft">
            {t.contact.cofounderOf}{' '}
            <a
              href="https://www.amiral-studio.com"
              target="_blank"
              rel="noreferrer"
              data-cursor
              className="font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:text-electric hover:decoration-electric"
            >
              Amiral Studio
            </a>
          </div>
        </div>

        <nav className="flex flex-wrap gap-3">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              data-cursor
              aria-label={s.label}
              className="group flex items-center gap-2.5 rounded-full border border-line px-4 py-2.5 transition-colors hover:border-ink hover:bg-ink hover:text-paper"
            >
              {s.icon === 'linkedin' ? (
                // Simple Icons removed LinkedIn (brand); inline SVG fallback.
                <svg
                  viewBox="0 0 24 24"
                  className="size-4 fill-ink transition-colors duration-300 group-hover:fill-paper"
                  aria-hidden
                >
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.8 0 0 .78 0 1.74v20.52C0 23.22.8 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.74V1.74C24 .78 23.2 0 22.22 0z" />
                </svg>
              ) : (
                <img
                  src={`https://cdn.simpleicons.org/${s.icon}/0d0d0c`}
                  alt=""
                  width={16}
                  height={16}
                  className="size-4 transition-all duration-300 group-hover:[filter:invert(1)]"
                />
              )}
              <span className="font-mono text-xs tracking-wide uppercase">
                {s.label}
              </span>
            </a>
          ))}
        </nav>

        <div className="font-mono text-xs text-ink-soft">
          © {year} {profile.fullName}
        </div>
      </div>
    </footer>
  )
}
