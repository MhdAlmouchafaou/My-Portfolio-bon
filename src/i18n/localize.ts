/**
 * English overrides for the French source data in data/portfolio.ts.
 * Keeps a single French source of truth; English is merged per-id at runtime
 * via the localize* helpers below. Only localizable prose is overridden —
 * images, tags, accents, ids, links, years are shared.
 */
import {
  projects as frProjects,
  experiences as frExperiences,
  stats as frStats,
  type Project,
  type Experience,
} from '@/data/portfolio'
import type { Lang } from './translations'

/* --------------------------------- Projects ------------------------------- */

type ProjectEN = Partial<
  Pick<
    Project,
    | 'category'
    | 'description'
    | 'role'
    | 'client'
    | 'duration'
    | 'overview'
    | 'challenge'
    | 'solution'
    | 'result'
    | 'features'
  >
>

const projectEN: Record<string, ProjectEN> = {
  'sbc-collect': {
    category: 'Mobile App',
    description:
      'A mobile app for collecting and withdrawing funds. Smooth flow, transaction management and a refined user experience.',
    role: 'Mobile design & development',
    duration: '3 months',
    overview:
      'SBC Collect & Retrait is a mobile app that simplifies collecting and withdrawing funds. Built for daily use, it focuses on speed, transaction clarity and user trust.',
    challenge:
      'Deliver a smooth, reliable transaction experience on mobile while keeping a simple interface accessible to every type of user.',
    solution:
      'A React Native (Expo) architecture paired with Supabase for authentication, a real-time database and secure operation handling. A clear design guides the user at every step.',
    result:
      'A stable, intuitive app, ready to ship, with a collect-and-withdraw flow stripped down to the essentials.',
    features: [
      'Secure authentication',
      'Real-time transaction tracking',
      'Detailed operation history',
      'Clear, accessible interface',
    ],
  },
  myconcours: {
    category: 'Mobile App',
    description:
      'A mobile app to prepare for competitive exams. Practice, progress tracking and content organized by subject.',
    role: 'Mobile design & development',
    client: 'Personal project',
    duration: '2 months',
    overview:
      'MyConcours helps candidates prepare efficiently for competitive exams through targeted practice, progress tracking and content organized by subject.',
    challenge:
      'Centralize varied revision content and keep candidates motivated over time with clear progress tracking.',
    solution:
      'A React Native (Expo) app with Supabase for content management and sync. Practice by subject, scores and visualized progress.',
    result:
      'A complete app, ready for the Store, that makes revision more structured and engaging.',
    features: [
      'Practice by subject',
      'Progress tracking and scores',
      'Organized, filterable content',
      'Offline mode to study anywhere',
    ],
  },
  musan: {
    category: 'Web',
    description:
      'MUSAN institutional website. Clear, responsive and performant, built for visibility.',
    role: 'Web design & development',
    duration: '1 month',
    overview:
      'An institutional website for MUSAN, designed to clearly present the organization and strengthen its online presence with a modern, responsive experience.',
    challenge:
      'Convey MUSAN’s identity professionally while ensuring performance and accessibility on every screen.',
    solution:
      'A React + Tailwind CSS site, structured for readability and SEO, with a Node.js back-end for dynamic features.',
    result:
      'A clear, fast and responsive online presence that elevates the organization’s image.',
    features: [
      'Responsive design on every screen',
      'Performance and SEO best practices',
      'Clear, modular sections',
      'Node.js back-end integration',
    ],
  },
  'cd-connect': {
    category: 'Mobile App',
    description:
      'CD Connect mobile app. Connecting people and services through an intuitive mobile interface.',
    role: 'Mobile development',
    duration: '2 months',
    overview:
      'CD Connect connects users and connected services through an intuitive mobile interface, designed for simplicity and speed of use.',
    challenge:
      'Create a smooth, reliable matchmaking experience with an intuitive interface for a wide range of users.',
    solution:
      'Mobile development with React Native and Firebase for authentication, real-time and notifications, all in a clean design.',
    result:
      'A connected, responsive app that makes everyday matchmaking easier.',
    features: [
      'Real-time matchmaking',
      'Push notifications',
      'Firebase authentication',
      'Intuitive mobile interface',
    ],
  },
}

export function localizeProjects(lang: Lang): Project[] {
  if (lang === 'fr') return frProjects
  return frProjects.map((p) => {
    const en = projectEN[p.id]
    return en ? { ...p, ...en } : p
  })
}

export function localizeProject(id: string, lang: Lang): Project | undefined {
  return localizeProjects(lang).find((p) => p.id === id)
}

/* ------------------------------- Experiences ------------------------------ */

const experienceEN: Array<Partial<Experience>> = [
  {
    role: 'Co-founder',
    company: 'Amiral Studio',
    period: '2025 — Present',
    description:
      'Co-founder of Amiral Studio, a product studio that designs and ships SaaS solutions, mobile apps and AI integrations for startups, scale-ups and ambitious companies. — Reflecting Excellence.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Freelance',
    period: '2024 — Present',
    description:
      'Designing and building web and mobile apps for various clients, from design to production (SBC Collect, MyConcours, CD Connect, MUSAN).',
  },
  {
    role: 'Mobile Developer',
    company: 'Client projects',
    period: '2024 — Present',
    description:
      'Building and publishing mobile apps with React Native (Expo) and Supabase, all the way to Store readiness.',
  },
  {
    role: 'Web Developer',
    company: 'Freelance',
    period: '2022 — 2024',
    description:
      'Responsive, performant and secure websites; back-end integrations (Node.js, PHP, Python) and databases.',
  },
]

export function localizeExperiences(lang: Lang): Experience[] {
  if (lang === 'fr') return frExperiences
  return frExperiences.map((e, i) => ({ ...e, ...experienceEN[i] }))
}

/* ---------------------------------- Stats --------------------------------- */

const statLabelsEN = [
  'building products online',
  'people follow Cameroon Desk',
  'web and mobile platforms launched',
  'services, from design to deployment',
]

export function localizeStats(lang: Lang) {
  if (lang === 'fr') return frStats
  return frStats.map((s, i) => ({ ...s, suffix: s.suffix === ' ans' ? ' yrs' : s.suffix, label: statLabelsEN[i] ?? s.label }))
}
