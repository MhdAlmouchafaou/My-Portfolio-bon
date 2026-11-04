import { profile } from '@/data/portfolio'
import { TextReveal } from '@/components/anim/TextReveal'
import { Magnetic } from '@/components/anim/Magnetic'
import { Reveal } from '@/components/anim/Reveal'
import { ArrowUpRight } from 'lucide-react'
import { SocialIcon } from '@/components/SocialIcon'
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
          <span className="text-ink-soft mb-10 block font-mono text-xs tracking-widest uppercase">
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
              className="group bg-ink text-paper hover:bg-electric inline-flex max-w-full items-center gap-2.5 rounded-full px-5 py-3.5 text-sm transition-colors sm:gap-4 sm:px-8 sm:py-5 sm:text-lg md:text-xl"
            >
              <span className="truncate">{profile.email}</span>
              <ArrowUpRight className="size-4 shrink-0 transition-transform duration-300 group-hover:rotate-45 sm:size-5" />
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Footer bar */}
      <div className="border-line mt-20 flex flex-col gap-8 border-t pt-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="font-serif text-2xl">{profile.fullName}</div>
          <div className="text-ink-soft mt-1 text-sm">
            {t.contact.footerRole} — {profile.location}
          </div>
          <div className="text-ink-soft mt-2 text-sm">
            {t.contact.cofounderOf}{' '}
            <a
              href="https://www.amiral-studio.com"
              target="_blank"
              rel="noreferrer"
              data-cursor
              className="text-ink decoration-ink/30 hover:text-electric hover:decoration-electric font-medium underline underline-offset-4 transition-colors"
            >
              Amiral Studio
            </a>
          </div>
        </div>

        <nav aria-label="Réseaux sociaux" className="flex flex-wrap gap-2.5">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              data-cursor
              aria-label={s.label}
              title={s.label}
              className="border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-ink flex size-11 items-center justify-center rounded-full border transition-[background-color,border-color,color,transform] duration-300 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <SocialIcon name={s.icon} className="size-[18px]" />
            </a>
          ))}
        </nav>

        <div className="text-ink-soft font-mono text-xs">
          © {year} {profile.fullName}
        </div>
      </div>
    </footer>
  )
}
