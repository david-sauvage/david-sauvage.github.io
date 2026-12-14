# AGENTS.md

CV et portfolio bilingue FR/EN, site statique Astro déployé sur GitHub Pages. Commandes et carte du contenu : voir `README.md`.

## Bilinguisme

- Tout texte affiché existe en FR **et** en EN : contenu en objets `{ fr, en }` typés `T` / `TList` (`satisfies T`), libellés d'interface dans les deux blocs de `src/i18n/ui.ts`.
- Le FR est la langue par défaut, servi à la racine ; l'EN vit sous `src/pages/en/`. Une nouvelle page = deux fichiers (FR + EN) qui passent le même `route` à `Base.astro`, plus une entrée `meta.*` dans `ui.ts` si elle a sa propre description.
- Rédaction : guillemets « » en FR ; anglais britannique en EN (`specialised`, `en_GB`).

## Base path

Le site peut être servi sous `/<nom-du-depot>/` (variable `BASE_PATH` en CI, `/` en local), donc un lien qui marche en local peut casser en production :

- Liens internes : `localizedPath(lang, route)`, qui ajoute le base path, la langue et le slash final.
- Fichiers de `public/` : préfixer par `import.meta.env.BASE_URL` (voir `Base.astro`).

## Conventions

- Liens externes : `target="_blank" rel="noopener noreferrer"` + `<span class="sr-only">` avec `t('a11y.newTab')`, comme dans `CvPage.astro`.
- Couleurs : variables CSS de `src/styles/global.css`. L'accent `#0f766e` est recopié en dur dans `scripts/generate-og.mjs` : modifier les deux, puis régénérer `public/og.png`.
- `public/google9d74c9c2d6000ab6.html` est la vérification Google Search Console : le conserver tel quel.
- `sharp` (pour `generate-og.mjs`) vient comme dépendance transitive d'Astro ; il n'est pas déclaré dans `package.json`.

## Vérification

Il n'y a ni tests ni linter : `npm run build` sert de contrôle ; il ne vérifie pas les types TypeScript. Pour un changement visible, ouvrir les pages FR et EN avec le serveur `astro-dev` (`.claude/launch.json`).

## Git

Messages de commit en français, à l'infinitif nominal (« Ajout de… », « Remplissage du… »). Un push sur `main` déploie en production.
