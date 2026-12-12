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
      fr: "Quiz sportif : retrouver un footballeur ou un basketteur à partir de la chronologie de ses clubs. 200 footballeurs, 180 basketteurs et 50 trophées à débloquer. Application « vibe codée » avec Antigravity, données vérifiées à la main.",
      en: 'Sports quiz: guess a football or basketball player from the timeline of their clubs. 200 footballers, 180 basketball players and 50 trophies to unlock. App "vibe coded" with Antigravity, data hand-checked.',
    },
    tags: ['Web', 'Game', 'i18n', 'Vibe coding', 'Antigravity'],
    url: 'https://who-am-i-quiz.cc',
  },
];
