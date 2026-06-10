# Tracking analytics — portfolio

Le portfolio envoie ses statistiques de visite à **ton** Supabase (le même que
le dashboard `MHD-ADMIN`). Aucune dépendance externe, pas de cookies.

## Configuration

Crée un fichier **`.env`** à la racine de `MHD` :

```
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
```

> Mêmes valeurs que `MHD-ADMIN`. Si ces variables sont absentes, le tracker
> est automatiquement désactivé (le site marche normalement).

Assure-toi d'avoir exécuté `MHD-ADMIN/supabase/schema.sql` dans Supabase
(la fonction `track_event` y est définie).

## Ce qui est mesuré

- Pages visitées + temps passé par page
- Sessions (visiteur unique via clé localStorage, expire après 30 min d'inactivité)
- Appareil (mobile / tablette / desktop), OS, navigateur, résolution
- Pays / ville (via une API IP gratuite, best-effort)
- Source de trafic (referrer) + UTM
- Date / heure de chaque visite

Tout est consultable dans le dashboard admin → **Analytics**.
