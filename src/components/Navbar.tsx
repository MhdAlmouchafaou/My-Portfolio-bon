import { useEffect, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
} from 'framer-motion'
import { Download } from 'lucide-react'
import { profile, navLinks } from '@/data/portfolio'
import { Magnetic } from '@/components/anim/Magnetic'
import { useLang } from '@/i18n/LanguageContext'
import { useProjects } from '@/data/ProjectsContext'

/**
 * Floating pill navbar (Spline-inspired): a glassy rounded bar centered at
 * the top, with a logo, center links, a live status, and a filled CTA. It
 * lifts away on scroll-down, returns on scroll-up, and condenses after the
 * hero. One link carries a hover dropdown for that "class" detail.
 */
export function Navbar() {
  const { scrollY } = useScroll()
  const { t, lang, toggle } = useLang()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [time, setTime] = useState('')

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(latest > prev && latest > 240)
    setScrolled(latest > 40)
  })

  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat('fr-FR', {
          hour: '2-digit',
          minute: '2-digit',
          timeZone: 'Africa/Douala',
        }).format(new Date()),
      )
    tick()
    const id = setInterval(tick, 10_000)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.header
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: hidden ? -120 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-5"
    >
      <motion.nav
        animate={{
          backgroundColor: scrolled
            ? 'rgba(245,243,238,0.72)'
            : 'rgba(245,243,238,0.4)',
          boxShadow: scrolled
            ? '0 8px 40px -12px rgba(13,13,12,0.18)'
            : '0 0 0 0 rgba(0,0,0,0)',
        }}
        transition={{ duration: 0.4 }}
        className="flex w-full max-w-3xl items-center justify-between gap-2 rounded-full border border-ink/10 px-2 py-2 pl-5 backdrop-blur-xl"
      >
        {/* Logo */}
        <a
          href="#"
          data-scroll-to="body"
          data-cursor
          className="font-display text-xl leading-none font-semibold tracking-tight"
        >
          {profile.name}
          <span className="text-electric">.</span>
        </a>

        {/* Center links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isWork = link.target === '#work'
            return (
              <li
                key={link.target}
                className="relative"
                onMouseEnter={() => isWork && setOpenMenu(true)}
                onMouseLeave={() => isWork && setOpenMenu(false)}
              >
                <a
                  href={link.target}
                  data-scroll-to={link.target}
                  data-cursor
                  className="flex items-center gap-1 rounded-full px-4 py-2 text-sm text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink"
                >
                  {t.nav[link.key]}
                  {isWork && (
                    <svg
                      className={`size-3 transition-transform duration-300 ${
                        openMenu ? 'rotate-180' : ''
                      }`}
                      viewBox="0 0 12 12"
                      fill="none"
                    >
                      <path
                        d="M3 4.5 6 7.5 9 4.5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  )}
                </a>

                {/* Dropdown — featured projects */}
                {isWork && (
                  <AnimatePresence>
                    {openMenu && <WorkDropdown />}
                  </AnimatePresence>
                )}
              </li>
            )
          })}
        </ul>

        {/* Right cluster */}
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 px-1 font-mono text-[11px] tracking-wide text-ink/60 lg:flex">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
            <span className="tabular-nums">{time}</span>
          </span>

          {/* Language toggle */}
          <button
            onClick={toggle}
            data-cursor
            aria-label="Changer de langue"
            className="flex items-center rounded-full border border-ink/15 p-0.5 font-mono text-xs"
          >
            <span
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'fr' ? 'bg-ink text-paper' : 'text-ink/60'
              }`}
            >
              FR
            </span>
            <span
              className={`rounded-full px-2.5 py-1 transition-colors ${
                lang === 'en' ? 'bg-ink text-paper' : 'text-ink/60'
              }`}
            >
              EN
            </span>
          </button>

          {/* Desktop CTA — download CV (hidden on mobile) */}
          <Magnetic strength={0.3} className="hidden md:block">
            <a
              href="/CV-MHD-ALMOUCHAFAOU.pdf"
              download="CV-MHD-ALMOUCHAFAOU.pdf"
              data-cursor
              data-cursor-label={t.nav.cvLabel}
              className="flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-electric"
            >
              <Download className="size-4" strokeWidth={2} />
              {t.nav.cv}
            </a>
          </Magnetic>

          {/* Mobile hamburger — shown only on mobile */}
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Ouvrir le menu"
            className="flex size-10 items-center justify-center rounded-full bg-ink text-paper md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className="absolute top-0 left-0 h-0.5 w-full rounded-full bg-current" />
              <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 rounded-full bg-current" />
              <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-current" />
            </span>
          </button>
        </div>
      </motion.nav>

      {/* Mobile fullscreen menu */}
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </motion.header>
  )
}

function MobileMenu({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { t, lang, toggle } = useLang()

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex flex-col bg-ink px-6 pt-6 pb-10 text-paper md:hidden"
        >
          {/* Top bar inside menu */}
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl leading-none font-semibold tracking-tight">
              {profile.name}
              <span className="text-electric">.</span>
            </span>
            <button
              onClick={onClose}
              aria-label="Fermer le menu"
              className="flex size-10 items-center justify-center rounded-full border border-paper/20"
            >
              <span className="relative block size-4">
                <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 rotate-45 rounded-full bg-current" />
                <span className="absolute top-1/2 left-0 h-0.5 w-full -translate-y-1/2 -rotate-45 rounded-full bg-current" />
              </span>
            </button>
          </div>

          {/* Links */}
          <nav className="mt-16 flex flex-1 flex-col justify-center gap-2">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.target}
                href={link.target}
                data-scroll-to={link.target}
                onClick={onClose}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-baseline gap-4 border-b border-paper/10 py-5"
              >
                <span className="font-mono text-sm text-paper/40">
                  0{i + 1}
                </span>
                <span className="font-display text-4xl font-semibold">
                  {t.nav[link.key]}
                </span>
              </motion.a>
            ))}
          </nav>

          {/* Footer: language toggle + contact CTA */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={toggle}
              aria-label="Changer de langue"
              className="flex items-center rounded-full border border-paper/20 p-0.5 font-mono text-xs"
            >
              <span
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  lang === 'fr' ? 'bg-paper text-ink' : 'text-paper/60'
                }`}
              >
                FR
              </span>
              <span
                className={`rounded-full px-3 py-1.5 transition-colors ${
                  lang === 'en' ? 'bg-paper text-ink' : 'text-paper/60'
                }`}
              >
                EN
              </span>
            </button>
            <a
              href="/CV-MHD-ALMOUCHAFAOU.pdf"
              download="CV-MHD-ALMOUCHAFAOU.pdf"
              onClick={onClose}
              className="flex items-center gap-2 rounded-full bg-paper px-6 py-3.5 text-sm font-medium text-ink"
            >
              <Download className="size-4" strokeWidth={2} />
              {t.nav.cv}
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function WorkDropdown() {
  const { t } = useLang()
  const { projects } = useProjects()
  const items = projects.slice(0, 3).map((p) => ({ t: p.title, s: p.category }))
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-full left-1/2 mt-3 w-64 -translate-x-1/2 rounded-2xl border border-ink/10 bg-paper/90 p-2 shadow-2xl backdrop-blur-xl"
    >
      <span className="block px-3 py-1.5 font-mono text-[10px] tracking-widest text-ink-soft uppercase">
        {t.nav.featured}
      </span>
      {items.map((it) => (
        <a
          key={it.t}
          href="#work"
          data-scroll-to="#work"
          data-cursor
          className="group flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors hover:bg-ink/5"
        >
          <span>
            <span className="block text-sm font-medium text-ink">{it.t}</span>
            <span className="block text-xs text-ink-soft">{it.s}</span>
          </span>
          <svg
            className="size-4 text-ink-soft transition-transform duration-300 group-hover:translate-x-0.5"
            viewBox="0 0 16 16"
            fill="none"
          >
            <path
              d="M5 11 11 5M11 5H6M11 5v5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      ))}
    </motion.div>
  )
}
