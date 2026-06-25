/**
 * Bilingual UI copy (FR / EN) with an upgraded, more confident tone.
 * Section/project DATA (projects, experience, stack) lives in data/portfolio.ts
 * and carries its own per-language fields where needed.
 */

export type Lang = 'fr' | 'en'

const data = {
  fr: {
    nav: {
      about: 'À propos',
      work: 'Projets',
      stack: 'Stack',
      contact: 'Contact',
      cta: 'Discutons',
      cv: 'Mon CV',
      cvLabel: 'Télécharger',
      featured: 'Projets en vedette',
      available: 'Disponible',
    },
    preloader: {
      tagline: "Chargement de l'expérience",
    },
    hero: {
      eyebrow: 'MHD Almouchafaou',
      titleLine1: 'Co-fondateur',
      titleLine2: "d'Amiral Studio",
      role: 'Développeur Full Stack — Web & Mobile',
      tagline:
        'Je transforme vos idées en produits web et mobiles rapides, élégants et qui marquent.',
      scroll: 'Défiler',
    },
    about: {
      label: '(01) — À propos',
      statement: {
        lead: 'Rendre simple',
        rest: "ce qui est complexe — de l'idée à la mise en ligne.",
      },
      intro:
        "Développeur full stack passionné, je conçois des expériences numériques qui allient performance, clarté et esthétique. Du premier croquis à la mise en production, je transforme des idées ambitieuses en produits web et mobiles que les gens aiment utiliser.",
    },
    work: {
      label: '(02) — Projets',
      heading1: 'Réalisations',
      heading2: 'récentes.',
      caseStudy: 'Étude de cas',
      seeMore: 'Voir plus',
      allTitle: 'Tous les projets',
      allSubtitle: 'L’ensemble de mes réalisations.',
      back: 'Retour',
    },
    brand: {
      keywords: 'Design · Code · Mobile · Performance',
    },
    services: {
      label: '(03) — Ce que je fais',
      heading1: 'Une expertise',
      heading2: 'complète.',
    },
    stack: {
      label: '(04) — Stack',
      heading1: 'Les technologies que je',
      heading2: 'maîtrise.',
      timeline: 'Parcours',
    },
    contact: {
      label: '(05) — Travaillons ensemble',
      heading1: 'Un projet en tête ?',
      heading2: 'Donnons-lui vie.',
      footerRole: 'Développeur Full Stack',
      cofounderOf: 'Co-fondateur de',
      copyright: 'Conçu & développé avec soin',
    },
    detail: {
      back: 'Retour',
      cta: 'Discutons',
      viewProject: 'Voir le projet',
      sourceCode: 'Code source',
      overview: 'Aperçu',
      challenge: 'Le défi',
      solution: 'La solution',
      result: 'Le résultat',
      features: 'Fonctionnalités clés',
      stack: 'Stack technique',
      gallery: 'Galerie',
      nextProject: 'Projet suivant',
      similarCta: 'Un projet similaire en tête ?',
      similarCtaItalic: 'Parlons-en.',
      backHome: "Retour à l'accueil",
      notFound: 'Projet introuvable',
      meta: { role: 'Rôle', client: 'Client', year: 'Année', duration: 'Durée' },
    },
  },

  en: {
    nav: {
      about: 'About',
      work: 'Work',
      stack: 'Stack',
      contact: 'Contact',
      cta: "Let's talk",
      cv: 'My CV',
      cvLabel: 'Download',
      featured: 'Featured projects',
      available: 'Available',
    },
    preloader: {
      tagline: 'Loading the experience',
    },
    hero: {
      eyebrow: 'MHD Almouchafaou',
      titleLine1: 'Co-founder',
      titleLine2: 'of Amiral Studio',
      role: 'Full Stack Developer — Web & Mobile',
      tagline:
        'I turn your ideas into fast, polished web and mobile products that leave a mark.',
      scroll: 'Scroll',
    },
    about: {
      label: '(01) — About',
      statement: {
        lead: 'Making simple',
        rest: 'what is complex — from idea to launch.',
      },
      intro:
        'A passionate full stack developer, I craft digital experiences that blend performance, clarity and aesthetics. From the first sketch to production, I turn ambitious ideas into web and mobile products people love to use.',
    },
    work: {
      label: '(02) — Work',
      heading1: 'Selected',
      heading2: 'projects.',
      caseStudy: 'Case study',
      seeMore: 'See more',
      allTitle: 'All projects',
      allSubtitle: 'Every project I’ve worked on.',
      back: 'Back',
    },
    brand: {
      keywords: 'Design · Code · Mobile · Performance',
    },
    services: {
      label: '(03) — What I do',
      heading1: 'End-to-end',
      heading2: 'expertise.',
    },
    stack: {
      label: '(04) — Stack',
      heading1: 'The technologies I',
      heading2: 'master.',
      timeline: 'Experience',
    },
    contact: {
      label: "(05) — Let's work together",
      heading1: 'Got a project in mind?',
      heading2: "Let's build it.",
      footerRole: 'Full Stack Developer',
      cofounderOf: 'Co-founder of',
      copyright: 'Designed & developed with care',
    },
    detail: {
      back: 'Back',
      cta: "Let's talk",
      viewProject: 'View project',
      sourceCode: 'Source code',
      overview: 'Overview',
      challenge: 'The challenge',
      solution: 'The solution',
      result: 'The result',
      features: 'Key features',
      stack: 'Tech stack',
      gallery: 'Gallery',
      nextProject: 'Next project',
      similarCta: 'Have a similar project?',
      similarCtaItalic: "Let's talk.",
      backHome: 'Back to home',
      notFound: 'Project not found',
      meta: { role: 'Role', client: 'Client', year: 'Year', duration: 'Duration' },
    },
  },
}

/** The French entry defines the shape; both languages share it. */
export type Translation = typeof data.fr

export const translations: Record<Lang, Translation> = data
