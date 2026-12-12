export const languages = { fr: 'FR', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

/** Texte bilingue : chaque entrée de contenu porte sa version FR et EN. */
export type T = Record<Lang, string>;

export const ui = {
  fr: {
    'nav.cv': 'cv',
    'nav.portfolio': 'portfolio',
    'meta.description': 'David Sauvage — Ingénieur logiciel à Lille. CV et portfolio.',
    'cv.about': 'à propos',
    'cv.experience': 'expérience',
    'cv.education': 'formation',
    'cv.skills': 'compétences',
    'cv.languages': 'langues',
    'cv.present': "aujourd'hui",
    'cv.contact': 'contact',
    'portfolio.title': 'portfolio',
    'portfolio.intro': 'Quelques projets personnels et professionnels.',
    'portfolio.see': 'voir le projet',
    'portfolio.code': 'code source',
    'footer.built': 'Construit avec Astro · hébergé sur GitHub Pages',
  },
  en: {
    'nav.cv': 'resume',
    'nav.portfolio': 'portfolio',
    'meta.description': 'David Sauvage — Software engineer based in Lille, France. Resume and portfolio.',
    'cv.about': 'about',
    'cv.experience': 'experience',
    'cv.education': 'education',
    'cv.skills': 'skills',
    'cv.languages': 'languages',
    'cv.present': 'present',
    'cv.contact': 'contact',
    'portfolio.title': 'portfolio',
    'portfolio.intro': 'A few personal and professional projects.',
    'portfolio.see': 'view project',
    'portfolio.code': 'source code',
    'footer.built': 'Built with Astro · hosted on GitHub Pages',
  },
} as const;

export type UiKey = keyof (typeof ui)['fr'];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key];
}

/** Construit une URL interne en tenant compte du base path (GitHub Pages) et de la langue. */
export function localizedPath(lang: Lang, path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefix = lang === defaultLang ? '' : `/${lang}`;
  const clean = path.replace(/^\/|\/$/g, '');
  return `${base}${prefix}/${clean}`.replace(/\/+$/, '') || '/';
}
