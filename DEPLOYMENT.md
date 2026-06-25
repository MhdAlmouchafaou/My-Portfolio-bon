# Déploiement (Vercel)

Le portfolio est hébergé sur **Vercel**, déployé automatiquement depuis GitHub.

## Configuration

Tout est dans [`vercel.json`](./vercel.json) :

- **buildCommand** : `npm run build`
- **outputDirectory** : `dist`
- **rewrites** : toutes les routes sans extension (`/projets`, `/projet/...`)
  renvoient `index.html` → c'est le **SPA fallback** qui corrige les erreurs
  404 sur les routes profondes.
- **cleanUrls** : URLs propres (sans `.html`).

## Variables d'environnement (à régler dans Vercel)

Dashboard Vercel → Project → **Settings → Environment Variables** :

```
VITE_SUPABASE_URL = https://ihvzsavlasgaxhjeipbp.supabase.co
VITE_SUPABASE_ANON_KEY = (la clé anon public)
```

Puis **Redeploy**. Sans ça, le site affiche les projets de secours.

## SEO / IA — pré-rendu statique (optionnel, en local)

Pour un référencement maximal (pages HTML complètes lisibles par les IA même
sans JavaScript), il existe `npm run build:ssg` qui génère un snapshot HTML par
route. Il nécessite **Chrome installé** sur la machine de build (présent en
local, pas sur Vercel).

> Sur Vercel (sans Chrome), `build:ssg` saute l'étape SSG sans erreur. Le SEO
> reste assuré par : `index.html` enrichi (contenu complet en `<noscript>`),
> les données structurées JSON-LD, `llms.txt` et `robots.txt`.

Pour publier les snapshots SSG sur Vercel, deux options :
1. Builder en local avec `npm run build:ssg` puis déployer le dossier `dist`
   via `vercel --prebuilt`.
2. Ajouter un Chrome de CI au build (ex: `@sparticuz/chromium`) — à faire plus
   tard si nécessaire.
