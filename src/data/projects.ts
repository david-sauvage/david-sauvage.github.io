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
    name: 'Emoji Game',
    year: '2026',
    description: {
      fr: "Jeu de devinettes : retrouver un film, une série TV ou un jeu vidéo à partir d'une suite d'emojis. Plus de 200 énigmes jouables dans l'ordre de son choix, avec des indices en cas de blocage. Sans inscription, en français et en anglais.",
      en: 'Guessing game: find the film, TV series or video game hidden behind a sequence of emojis. Over 200 riddles, playable in any order, with hints when you get stuck. No sign-up, in French and English.',
    },
    tags: ['Web', 'Game', 'i18n', 'React', 'TypeScript', 'Vite'],
    url: 'https://david-sauvage.github.io/emoji-game/',
    repo: 'https://github.com/david-sauvage/emoji-game',
  },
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
