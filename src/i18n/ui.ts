export const languages = { fr: 'FR', en: 'EN' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'fr';

/** Texte bilingue : chaque entrée de contenu porte sa version FR et EN. */
export type T = Record<Lang, string>;

export const ui = {
  fr: {
    'nav.cv': 'cv',
    'nav.portfolio': 'portfolio',
    'meta.cv': 'CV de David Sauvage, Senior Software Engineer et lead developer Java / Spring Boot chez Decathlon Digital à Lille : expériences, compétences et formation.',
    'meta.portfolio': 'Portfolio de David Sauvage, ingénieur logiciel à Lille : projets personnels et professionnels.',
    'a11y.skip': 'Aller au contenu',
    'a11y.newTab': '(nouvel onglet)',
    'a11y.lang.fr': 'Version française',
    'a11y.lang.en': 'English version',
    'a11y.langSwitch': 'Langue',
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
    'meta.cv': 'Resume of David Sauvage, Senior Software Engineer and Java / Spring Boot lead developer at Decathlon Digital in Lille, France: experience, skills and education.',
    'meta.portfolio': 'Portfolio of David Sauvage, software engineer in Lille, France: personal and professional projects.',
    'a11y.skip': 'Skip to content',
    'a11y.newTab': '(opens in a new tab)',
    'a11y.lang.fr': 'Version française',
    'a11y.lang.en': 'English version',
    'a11y.langSwitch': 'Language',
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
  const segments = [
    import.meta.env.BASE_URL.replace(/^\/|\/$/g, ''),
    lang === defaultLang ? '' : lang,
    path.replace(/^\/|\/$/g, ''),
  ].filter(Boolean);
  // Slash final : correspond aux URL servies par GitHub Pages (pas de redirection).
  return segments.length ? `/${segments.join('/')}/` : '/';
}
