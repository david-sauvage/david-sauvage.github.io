# david-sauvage-site

CV et portfolio bilingue (FR/EN) — site statique [Astro](https://astro.build), déployé sur GitHub Pages.

## Développement

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
npm run preview
```

## Modifier le contenu

| Quoi | Où |
| --- | --- |
| CV (profil, expériences, formation, compétences, langues) | `src/data/cv.ts` |
| Projets du portfolio | `src/data/projects.ts` |
| Libellés d'interface FR/EN | `src/i18n/ui.ts` |
| Couleurs / typographie | `src/styles/global.css` |
| Image d'aperçu (réseaux sociaux) | `node scripts/generate-og.mjs` → `public/og.png` |

Chaque texte bilingue est un objet `{ fr: '...', en: '...' }`. Les pages FR sont à la racine (`/`, `/portfolio`), les pages EN sous `/en/`.

## Déploiement GitHub Pages

1. Créer un dépôt GitHub — `<utilisateur>.github.io` pour une URL racine, ou n'importe quel nom (le site sera alors servi sous `/<nom-du-depot>/`).
2. Pousser sur la branche `main`.
3. Dans **Settings → Pages**, choisir **Source : GitHub Actions**.

Le workflow `.github/workflows/deploy.yml` build et publie le site à chaque push ; l'URL et le base path sont détectés automatiquement.
