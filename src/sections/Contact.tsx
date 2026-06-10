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

        <div className="mt-16">
          <Magnetic strength={0.5} className="inline-block">
            <a
              href={`mailto:${profile.email}`}
              data-cursor
              data-cursor-label="Écrire"
              className="group inline-flex items-center gap-4 rounded-full bg-ink px-8 py-5 text-lg text-paper transition-colors hover:bg-electric md:text-xl"
            >
              {profile.email}
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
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
              <img
                src={`https://cdn.simpleicons.org/${s.icon}/0d0d0c`}
                alt=""
                width={16}
                height={16}
                className="size-4 transition-all duration-300 group-hover:[filter:invert(1)]"
              />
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
