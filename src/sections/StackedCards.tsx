import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { Code2, Palette, Gauge, Smartphone } from 'lucide-react'
import { Reveal } from '@/components/anim/Reveal'
import { useLang } from '@/i18n/LanguageContext'

type Loc = { fr: string; en: string }
type Service = {
  n: string
  title: Loc
  sub: Loc
  body: Loc
  icon: typeof Code2
  bg: string
  fg: string
}

// Distinct, rich colors per card — no white. Reads as a deliberate palette.
const services: Service[] = [
  {
    n: '01',
    title: { fr: 'Développement Web', en: 'Web Development' },
    sub: { fr: 'Sites & Applications', en: 'Sites & Apps' },
    body: {
      fr: 'Sites et applications web responsives, performants et sécurisés, construits avec les dernières technologies.',
      en: 'Responsive, performant and secure websites and web apps, built with the latest technologies.',
    },
    icon: Code2,
    bg: '#1c1c1a',
    fg: '#f5f3ee',
  },
  {
    n: '02',
    title: { fr: 'Applications Mobiles', en: 'Mobile Apps' },
    sub: { fr: 'iOS & Android', en: 'iOS & Android' },
    body: {
      fr: 'Applications mobiles natives et hybrides pour iOS et Android, avec une expérience utilisateur optimale.',
      en: 'Native and hybrid mobile apps for iOS and Android, with an optimal user experience.',
    },
    icon: Smartphone,
    bg: '#3b3bff',
    fg: '#ffffff',
  },
  {
    n: '03',
    title: { fr: 'Développement Backend', en: 'Backend Development' },
    sub: { fr: 'API & Bases de données', en: 'APIs & Databases' },
    body: {
      fr: 'Conception d’API robustes, systèmes de bases de données et architectures serveur évolutives.',
      en: 'Robust API design, database systems and scalable server architectures.',
    },
    icon: Gauge,
    bg: '#0a5c3f',
    fg: '#eafff5',
  },
  {
    n: '04',
    title: { fr: 'UI / UX Design', en: 'UI / UX Design' },
    sub: { fr: 'Interfaces & Expérience', en: 'Interfaces & Experience' },
    body: {
      fr: 'Interfaces intuitives et expériences engageantes qui captent l’attention et donnent envie de rester.',
      en: 'Intuitive interfaces and engaging experiences that capture attention and keep people around.',
    },
    icon: Palette,
    bg: '#7a2e12',
    fg: '#ffeede',
  },
]

/**
 * Stacked cards. Each card is sticky-pinned at the SAME top offset so they
 * physically pile up; later cards (higher in the DOM order → here we rely on
 * source order) cover earlier ones. As a card gets covered it scales down
 * from its top edge, so a sliver stays visible — a clean, bug-free stack.
 */
export function StackedCards() {
  const ref = useRef<HTMLElement>(null)
  const { t } = useLang()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      ref={ref}
      className="relative bg-paper px-6 pt-28 pb-[40vh] md:px-12 md:pt-40"
    >
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <span className="mb-4 block font-mono text-xs tracking-widest text-ink-soft uppercase">
            {t.services.label}
          </span>
          <h2 className="mb-20 text-headline">
            {t.services.heading1}{' '}
            <span className="font-serif italic">{t.services.heading2}</span>
          </h2>
        </Reveal>

        <div className="relative">
          {services.map((service, i) => (
            <CardItem
              key={service.n}
              service={service}
              index={i}
              total={services.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function CardItem({
  service,
  index,
  total,
  progress,
}: {
  service: Service
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const { lang } = useLang()
  const Icon = service.icon
  // This card finishes "arriving" at start, gets covered from start onward.
  const start = index / total
  // Scale down a little as the rest of the stack lands on top of it.
  const scale = useTransform(progress, [start, 1], [1, 0.9])

  return (
    <div
      className="sticky"
      // Same base offset + a small per-card step so a colored sliver peeks out.
      style={{ top: `calc(16vh + ${index * 1.75}rem)`, zIndex: index + 1 }}
    >
      <motion.div
        style={{
          scale,
          transformOrigin: 'top center',
          backgroundColor: service.bg,
          color: service.fg,
        }}
        className="mb-6 overflow-hidden rounded-3xl p-8 md:p-12"
      >
        <div className="flex items-start justify-between">
          <span className="font-mono text-sm opacity-60">{service.n}</span>
          <Icon className="size-7 opacity-90" strokeWidth={1.5} />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:mt-24 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <span className="font-mono text-xs tracking-widest uppercase opacity-60">
              {service.sub[lang]}
            </span>
            <h3 className="mt-2 text-4xl font-medium md:text-6xl">
              {service.title[lang]}
            </h3>
          </div>
          <p className="text-base leading-relaxed opacity-85 md:col-span-5 md:text-lg">
            {service.body[lang]}
          </p>
        </div>
      </motion.div>
    </div>
  )
}
