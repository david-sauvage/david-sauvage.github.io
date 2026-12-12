import type { T } from '../i18n/ui';

/*
 * ⚠️ Contenu à compléter : le profil LinkedIn public n'expose que l'entreprise actuelle,
 * la formation et les langues. Remplace les champs marqués TODO par tes vraies informations.
 */

export const profile = {
  name: 'David Sauvage',
  title: { fr: 'Ingénieur logiciel', en: 'Software Engineer' } satisfies T,
  location: { fr: 'Lille et périphérie, France', en: 'Lille area, France' } satisfies T,
  about: {
    fr: "Ingénieur logiciel chez Decathlon Digital, j'aime concevoir des applications robustes, lisibles et utiles. TODO : complète ce résumé avec ton parcours et ce qui te motive.",
    en: 'Software engineer at Decathlon Digital, I enjoy building robust, readable and useful applications. TODO: complete this summary with your background and what drives you.',
  } satisfies T,
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/david-sauvage-51542536/' },
    { label: 'GitHub', href: 'https://github.com/' }, // TODO : ton profil GitHub
    // { label: 'Email', href: 'mailto:...' },
  ],
};

export interface Experience {
  company: string;
  role: T;
  start: string; // AAAA ou AAAA-MM
  end?: string; // vide = poste actuel
  location: string;
  description: T;
  stack?: string[];
}

export const experiences: Experience[] = [
  {
    company: 'Decathlon Digital',
    role: { fr: 'Ingénieur logiciel', en: 'Software Engineer' }, // TODO : intitulé exact
    start: '2020', // TODO
    location: 'Lille',
    description: {
      fr: 'TODO : décris tes missions, ton équipe et tes réalisations marquantes.',
      en: 'TODO: describe your responsibilities, team and key achievements.',
    },
    stack: ['Java', 'Spring Boot', 'TypeScript', 'Cloud'], // TODO
  },
  {
    company: 'TODO — entreprise précédente',
    role: { fr: 'Développeur', en: 'Developer' },
    start: '2015',
    end: '2020',
    location: 'Lille',
    description: {
      fr: 'TODO : missions et réalisations.',
      en: 'TODO: responsibilities and achievements.',
    },
  },
  {
    company: 'TODO — premier poste',
    role: { fr: 'Développeur', en: 'Developer' },
    start: '2011',
    end: '2015',
    location: 'Lille',
    description: {
      fr: 'TODO : missions et réalisations.',
      en: 'TODO: responsibilities and achievements.',
    },
  },
];

export const education = [
  {
    school: "Université du Littoral Côte d'Opale (ULCO)",
    degree: { fr: 'TODO : diplôme (ex. Master Informatique)', en: 'TODO: degree (e.g. MSc Computer Science)' } satisfies T,
    start: '2006',
    end: '2011',
  },
];

export const skills: { group: T; items: string[] }[] = [
  // TODO : ajuste selon ton profil réel
  { group: { fr: 'Langages', en: 'Languages' }, items: ['Java', 'TypeScript', 'JavaScript', 'SQL'] },
  { group: { fr: 'Frameworks', en: 'Frameworks' }, items: ['Spring Boot', 'React', 'Astro'] },
  { group: { fr: 'Outils & Cloud', en: 'Tools & Cloud' }, items: ['Git', 'Docker', 'CI/CD', 'Azure'] },
];

export const spokenLanguages: { name: T; level: T }[] = [
  { name: { fr: 'Français', en: 'French' }, level: { fr: 'Langue maternelle', en: 'Native' } },
  { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Capacité professionnelle complète', en: 'Full professional proficiency' } },
];
