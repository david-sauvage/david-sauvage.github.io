import type { T } from '../i18n/ui';

export interface Project {
  name: string;
  year: string;
  description: T;
  tags: string[];
  url?: string;
  repo?: string;
}

/* Ajoute ici tes projets : ils apparaissent automatiquement dans le portfolio FR et EN. */
export const projects: Project[] = [
  {
    name: 'Qui Suis-Je ? — Quiz Sportif',
    year: '2026',
    description: {
      fr: 'Quiz de devinettes sur le football et le basket : 200 footballeurs, 180 basketteurs et 50 trophées à débloquer. Application générée avec l\'aide d\'une IA.',
      en: 'Guessing quiz about football and basketball: 200 footballers, 180 basketball players and 50 trophies to unlock. App built with the help of AI.',
    },
    tags: ['Web', 'Game', 'AI-assisted'],
    url: 'https://who-am-i-quiz.cc',
  },
  {
    name: 'david-sauvage.github.io',
    year: '2026',
    description: {
      fr: 'Ce site : CV et portfolio statiques, bilingues, construits avec Astro et déployés sur GitHub Pages.',
      en: 'This website: a static, bilingual resume and portfolio built with Astro and deployed on GitHub Pages.',
    },
    tags: ['Astro', 'TypeScript', 'CSS', 'i18n'],
  },
];
