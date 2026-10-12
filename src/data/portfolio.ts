/**
 * Real portfolio content — sourced from mhd-almouchafaou.online /
 * mhd-porfolio.web.app. The UI is fully data-driven; only these values change.
 *
 * Images: Unsplash placeholders (parameterized for size/quality). Replace
 * each `image` URL with your own project screenshots when ready.
 */

const img = (id: string, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const profile = {
  name: 'MHD',
  fullName: 'MHD Almouchafaou',
  role: 'Développeur Full Stack',
  location: 'Yaoundé, Cameroun',
  available: true,
  email: 'mhdalmouchafaou@gmail.com',
  phone: '+237 692 21 60 98',
  tagline:
    'Je transforme vos idées en solutions web et mobiles innovantes, performantes et esthétiques.',
  intro:
    "Bonjour, je suis un développeur full stack passionné par la création d'expériences numériques exceptionnelles. Je transforme des idées complexes en solutions web et mobiles innovantes, performantes et esthétiques — du design à la mise en production.",
  portrait: '/hero-banner1.webp',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/mhd-Almouchafaou',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mhd-almouchafaou-aa6a5b2a1',
      icon: 'linkedin',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/almouchafaoumhd',
      icon: 'instagram',
    },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/237692216098',
      icon: 'whatsapp',
    },
    {
      label: 'Email',
      href: 'mailto:mhdalmouchafaou@gmail.com',
      icon: 'gmail',
    },
  ],
} as const

export const stats = [
  { value: 9, suffix: ' ans', label: 'à construire des produits en ligne' },
  { value: 140, suffix: 'k', label: 'personnes suivent Cameroon Desk' },
  { value: 5, suffix: '', label: 'plateformes web et mobiles lancées' },
  { value: 6, suffix: '', label: 'services, du design au déploiement' },
] as const

export type Project = {
  id: string
  title: string
  category: string
  year: string
  description: string
  tags: string[]
  accent: string
  image: string
  href?: string
  /** --- Detail page fields --- */
  /** One-line role/positioning shown under the title. */
  role?: string
  client?: string
  duration?: string
  /** Live site / store URL. */
  liveUrl?: string
  /** Source code URL. */
  repoUrl?: string
  /** Long-form case study: context → solution → result. */
  overview?: string
  challenge?: string
  solution?: string
  result?: string
  /** Bullet list of notable features. */
  features?: string[]
  /** Extra mockup/screenshot images for the gallery. */
  gallery?: string[]
}

export const projects: Project[] = [
  {
    id: 'sbc-collect',
    title: 'SBC Collect & Retrait',
    category: 'Application Mobile',
    year: '2025',
    description:
      'Application mobile de collecte et de retrait. Parcours fluide, gestion des transactions et expérience utilisateur soignée.',
    tags: ['React Native', 'Expo', 'Supabase', 'TypeScript'],
    accent: '#2563eb',
    image: img('1512941937669-90a1b58e7e9c'),
    href: '/projet/sbc-collect',
    role: 'Conception & développement mobile',
    client: 'SBC',
    duration: '3 mois',
    liveUrl: '#',
    repoUrl: '#',
    overview:
      'SBC Collect & Retrait est une application mobile qui simplifie la collecte et le retrait de fonds. Pensée pour un usage quotidien, elle met l’accent sur la rapidité, la clarté des transactions et la confiance de l’utilisateur.',
    challenge:
      'Offrir une expérience de transaction fluide et fiable sur mobile, tout en gardant une interface simple accessible à tous les profils d’utilisateurs.',
    solution:
      'Une architecture React Native (Expo) couplée à Supabase pour l’authentification, la base de données temps réel et la gestion sécurisée des opérations. Un design clair guide l’utilisateur à chaque étape.',
    result:
      'Une application stable et intuitive, prête pour le déploiement, avec un parcours de collecte et de retrait réduit à l’essentiel.',
    features: [
      'Authentification sécurisée',
      'Suivi des transactions en temps réel',
      'Historique détaillé des opérations',
      'Interface claire et accessible',
    ],
    gallery: [
      img('1512941937669-90a1b58e7e9c'),
      img('1556656793-08538906a9f8'),
      img('1607252650355-f7fd0460ccdb'),
    ],
  },
  {
    id: 'myconcours',
    title: 'MyConcours',
    category: 'Application Mobile',
    year: '2025',
    description:
      'Application mobile de préparation aux concours. Entraînement, suivi de progression et contenus organisés par épreuve.',
    tags: ['React Native', 'Expo', 'Supabase'],
    accent: '#059669',
    image: img('1434030216411-0b793f4b4173'),
    href: '/projet/myconcours',
    role: 'Conception & développement mobile',
    client: 'Projet personnel',
    duration: '2 mois',
    liveUrl: '#',
    repoUrl: '#',
    overview:
      'MyConcours aide les candidats à se préparer efficacement aux concours grâce à des entraînements ciblés, un suivi de progression et des contenus organisés par épreuve.',
    challenge:
      'Centraliser des contenus de révision variés et garder les candidats motivés sur la durée avec un suivi de progression clair.',
    solution:
      'Application React Native (Expo) avec Supabase pour la gestion des contenus et la synchronisation. Système d’entraînement par épreuve, scores et progression visualisée.',
    result:
      'Une application complète, préparée pour le Store, qui rend la révision plus structurée et engageante.',
    features: [
      'Entraînements par épreuve',
      'Suivi de progression et scores',
      'Contenus organisés et filtrables',
      'Mode hors-ligne pour réviser partout',
    ],
    gallery: [
      img('1434030216411-0b793f4b4173'),
      img('1522202176988-66273c2fd55f'),
      img('1531403009284-440f080d1e12'),
    ],
  },
  {
    id: 'musan',
    title: 'Site web MUSAN',
    category: 'Web',
    year: '2024',
    description:
      'Site web institutionnel MUSAN. Présentation claire, responsive et performante, pensée pour la visibilité.',
    tags: ['React', 'Tailwind CSS', 'Node.js'],
    accent: '#b45309',
    image: img('1467232004584-a241de8bcf5d'),
    href: '/projet/musan',
    role: 'Design & développement web',
    client: 'MUSAN',
    duration: '1 mois',
    liveUrl: '#',
    repoUrl: '#',
    overview:
      'Site web institutionnel pour MUSAN, conçu pour présenter clairement l’organisation et renforcer sa visibilité en ligne avec une expérience moderne et responsive.',
    challenge:
      'Transmettre l’identité de MUSAN de façon professionnelle tout en garantissant performance et accessibilité sur tous les écrans.',
    solution:
      'Un site React + Tailwind CSS, structuré pour la lisibilité et le référencement, avec un back-end Node.js pour les fonctionnalités dynamiques.',
    result:
      'Une présence en ligne claire, rapide et responsive, qui valorise l’image de l’organisation.',
    features: [
      'Design responsive sur tous les écrans',
      'Performance et bonnes pratiques SEO',
      'Sections claires et modulaires',
      'Intégration back-end Node.js',
    ],
    gallery: [
      img('1467232004584-a241de8bcf5d'),
      img('1460925895917-afdab827c52f'),
      img('1551288049-bebda4e38f71'),
    ],
  },
  {
    id: 'cd-connect',
    title: 'CD Connect',
    category: 'Application Mobile',
    year: '2024',
    description:
      'Application mobile CD Connect. Mise en relation et services connectés avec une interface mobile intuitive.',
    tags: ['React Native', 'Flutter', 'Firebase'],
    accent: '#7c3aed',
    image: img('1556656793-08538906a9f8'),
    href: '/projet/cd-connect',
    role: 'Développement mobile',
    client: 'CD Connect',
    duration: '2 mois',
    liveUrl: '#',
    repoUrl: '#',
    overview:
      'CD Connect met en relation utilisateurs et services connectés via une interface mobile intuitive, pensée pour la simplicité et la rapidité d’usage.',
    challenge:
      'Créer une expérience de mise en relation fluide et fiable, avec une interface intuitive pour des utilisateurs variés.',
    solution:
      'Développement mobile avec React Native et Firebase pour l’authentification, le temps réel et les notifications, le tout dans un design épuré.',
    result:
      'Une application connectée et réactive, qui facilite la mise en relation au quotidien.',
    features: [
      'Mise en relation en temps réel',
      'Notifications push',
      'Authentification Firebase',
      'Interface mobile intuitive',
    ],
    gallery: [
      img('1556656793-08538906a9f8'),
      img('1512941937669-90a1b58e7e9c'),
      img('1607252650355-f7fd0460ccdb'),
    ],
  },
]

/** Big editorial images used in the pinned / parallax storytelling section. */
export const galleryImages = [
  { src: img('1498050108023-c5249f4df085'), label: 'Code & systèmes' },
  { src: img('1561070791-2526d30994b5'), label: 'Interfaces' },
  { src: img('1581291518857-4e27b48ff24e'), label: 'Produit' },
] as const

export type Experience = {
  role: string
  company: string
  period: string
  description: string
}

export const experiences: Experience[] = [
  {
    role: 'Co-fondateur',
    company: 'Amiral Studio',
    period: '2025 — Présent',
    description:
      'Co-fondateur d’Amiral Studio, product studio qui conçoit et publie des solutions SaaS, applications mobiles et intégrations IA pour startups, scale-ups et entreprises ambitieuses. — Reflecting Excellence.',
  },
  {
    role: 'Développeur Full Stack',
    company: 'Freelance',
    period: '2024 — Présent',
    description:
      "Conception et développement d'applications web et mobiles pour divers clients, du design à la mise en production (SBC Collect, MyConcours, CD Connect, MUSAN).",
  },
  {
    role: 'Développeur Mobile',
    company: 'Projets clients',
    period: '2024 — Présent',
    description:
      'Création et publication d’applications mobiles avec React Native (Expo) et Supabase, jusqu’à la préparation pour le Store.',
  },
  {
    role: 'Développeur Web',
    company: 'Freelance',
    period: '2022 — 2024',
    description:
      'Sites web responsives, performants et sécurisés ; intégrations back-end (Node.js, PHP, Python) et bases de données.',
  },
]

export type Tech = {
  name: string
  /** Simple Icons slug — https://cdn.simpleicons.org/<slug> */
  slug: string
}

export type StackGroup = {
  category: string
  items: Tech[]
}

export const stack: StackGroup[] = [
  {
    category: 'Front-end',
    items: [
      { name: 'HTML5', slug: 'html5' },
      { name: 'CSS3', slug: 'css' },
      { name: 'JavaScript', slug: 'javascript' },
      { name: 'TypeScript', slug: 'typescript' },
      { name: 'React', slug: 'react' },
      { name: 'Next.js', slug: 'nextdotjs' },
      { name: 'Tailwind CSS', slug: 'tailwindcss' },
      { name: 'Bootstrap', slug: 'bootstrap' },
      { name: 'Three.js', slug: 'threedotjs' },
    ],
  },
  {
    category: 'Back-end',
    items: [
      { name: 'Node.js', slug: 'nodedotjs' },
      { name: 'Python', slug: 'python' },
      { name: 'PHP', slug: 'php' },
      { name: 'Laravel', slug: 'laravel' },
      { name: 'PostgreSQL', slug: 'postgresql' },
      { name: 'MySQL', slug: 'mysql' },
      { name: 'Supabase', slug: 'supabase' },
      { name: 'Firebase', slug: 'firebase' },
    ],
  },
  {
    category: 'Mobile',
    items: [
      { name: 'React Native', slug: 'react' },
      { name: 'Expo', slug: 'expo' },
      { name: 'Flutter', slug: 'flutter' },
      { name: 'Swift', slug: 'swift' },
    ],
  },
  {
    category: 'Outils & Design',
    items: [
      { name: 'Git', slug: 'git' },
      { name: 'GitHub', slug: 'github' },
      { name: 'GitLab', slug: 'gitlab' },
      { name: 'Docker', slug: 'docker' },
      { name: 'Vercel', slug: 'vercel' },
      { name: 'Cloudflare', slug: 'cloudflare' },
      { name: 'Figma', slug: 'figma' },
      { name: 'Notion', slug: 'notion' },
      { name: 'Stripe', slug: 'stripe' },
    ],
  },
]

export const navLinks = [
  { key: 'about', target: '#about' },
  { key: 'work', target: '#work' },
  { key: 'stack', target: '#stack' },
  { key: 'contact', target: '#contact' },
] as const
