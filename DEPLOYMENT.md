# Déploiement (Vercel)

Le portfolio est hébergé sur **Vercel**, déployé automatiquement depuis GitHub.

## Configuration

[`vercel.json`](./vercel.json) contient le **SPA fallback** : toutes les routes
renvoient `index.html`, ce qui corrige les erreurs **404** sur les routes
profondes (`/projets`, `/projet/...`). Vercel sert d'abord les fichiers
statiques (assets, `llms.txt`, `sitemap.xml`…) puis applique ce rewrite.

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```

> Vercel détecte automatiquement Vite (build `npm run build`, sortie `dist`).

### Si /projets renvoie encore 404 après déploiement

C'est un réglage du **dashboard** Vercel qui écrase le fichier. Vérifie :

1. **Settings → General → Build & Development Settings**
   - Framework Preset : **Vite**
   - Output Directory : `dist`
2. **Settings → Git** : le projet doit être connecté au dépôt
   `My-Portfolio-bon` (branche `main`).
3. Force un **Redeploy** sans cache (Deployments → ⋯ → Redeploy → décocher
   "Use existing build cache").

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
