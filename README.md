# My-Portfolio-bon

Portfolio de **MHD Almouchafaou** — Développeur Full Stack Web & Mobile.
Expérience scroll cinématique (style Awwwards), bilingue FR/EN, projets gérés
dynamiquement depuis Supabase, SEO/SEA complet et tracking analytics maison.

🔗 **Live** : [mhd-almouchafaou.online](https://mhd-almouchafaou.online)

## Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4**
- **GSAP** (ScrollTrigger, SplitText, ScrambleText : intro et hero) + **Framer Motion** (sections) + **Lenis** (smooth scroll synchronisé au ticker GSAP)
- **React Router** (pages projets)
- **Supabase** (projets dynamiques + analytics)

## Fonctionnalités

- 🎬 Hero scrollytelling (animation jouée image par image au scroll)
- 🌍 Bilingue Français / Anglais
- 🗂️ Pages d'études de cas par projet
- 🔍 SEO complet : meta, Open Graph, JSON-LD (Schema.org), sitemap, robots.txt
- 📊 Tracking analytics first-party (privé, sans cookies)

## Démarrage

```bash
npm install
cp .env.example .env   # renseigne tes clés Supabase
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Variables d'environnement

Voir [`.env.example`](.env.example). Le site fonctionne aussi sans Supabase
(les projets retombent sur les données statiques intégrées).

---

© 2026 MHD Almouchafaou
