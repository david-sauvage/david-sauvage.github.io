import type { Lang, T } from '../i18n/ui';

/** Liste bilingue (puces). */
export type TList = Record<Lang, string[]>;

export const profile = {
  name: 'David Sauvage',
  title: { fr: 'Senior Software Engineer', en: 'Senior Software Engineer' } satisfies T,
  location: { fr: 'Lille et périphérie, France', en: 'Lille area, France' } satisfies T,
  about: {
    fr: "Ingénieur logiciel depuis 2011, spécialisé Java / Spring Boot et architectures microservices. Lead developer chez Decathlon Digital, j'anime des équipes de développement sur des applications critiques — du balisage en magasin à l'échelle mondiale aux plateformes de seconde vie — en veillant à la performance, à la qualité du code et à des mises en production sans interruption.",
    en: 'Software engineer since 2011, specialised in Java / Spring Boot and microservice architectures. As a lead developer at Decathlon Digital, I lead development teams on business-critical applications — from worldwide in-store labelling to second-life product platforms — with a focus on performance, code quality and zero-downtime releases.',
  } satisfies T,
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/david-sauvage-51542536/' },
    { label: 'GitHub', href: 'https://github.com/david-sauvage' },
  ],
};

export interface Experience {
  company: string;
  role: string | T;
  subtitle?: T;
  start: string; // AAAA-MM
  end?: string; // vide = poste actuel
  location: T;
  summary?: T;
  highlights: TList;
  stack?: string[];
}

const lille: T = { fr: 'Lille · Hybride', en: 'Lille, France · Hybrid' };
const lilleArea: T = { fr: 'Lille et périphérie', en: 'Lille area, France' };

export const experiences: Experience[] = [
  {
    company: 'Decathlon Digital',
    role: 'Senior Software Engineer',
    subtitle: { fr: 'Lead Developer — BU Circularité', en: 'Lead Developer — Circularity BU' },
    start: '2024-09',
    location: lille,
    summary: {
      fr: 'Application de reconditionnement et de revente des produits de seconde vie.',
      en: 'Refurbishment and resale application for second-life products.',
    },
    highlights: {
      fr: [
        "Animation de l'équipe de développement.",
        'Conduite de la migration technique de Symfony vers Java (architecture microservices).',
        'Garantie de la continuité de service et déploiements en production sans interruption.',
      ],
      en: [
        'Leading the development team.',
        'Driving the technical migration from Symfony to Java (microservice architecture).',
        'Ensuring service continuity and zero-downtime production deployments.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Kubernetes', 'Microservices', 'Datadog', 'GitHub Copilot'],
  },
  {
    company: 'Decathlon Digital',
    role: 'Senior Software Engineer',
    subtitle: { fr: 'Lead Developer — BU Circularité', en: 'Lead Developer — Circularity BU' },
    start: '2024-01',
    end: '2024-09',
    location: lille,
    summary: {
      fr: "Application de rachat et d'acquisition de produits de seconde vie.",
      en: 'Buy-back and acquisition application for second-life products.',
    },
    highlights: {
      fr: [
        "Relais de leadership (remplacement congé paternité) et animation de l'équipe de développement.",
        'Développement de microservices Java / Spring Boot déployés sur Kubernetes.',
      ],
      en: [
        'Interim team leadership (paternity leave cover) and development team facilitation.',
        'Built Java / Spring Boot microservices deployed on Kubernetes.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Kubernetes'],
  },
  {
    company: 'Decathlon Digital',
    role: 'Senior Software Engineer',
    subtitle: { fr: 'Lead Developer — BU Commerce', en: 'Lead Developer — Commerce BU' },
    start: '2021-06',
    end: '2024-01',
    location: lille,
    summary: {
      fr: "Applications critiques de balisage papier et électronique, déployées dans tous les magasins à l'échelle mondiale.",
      en: 'Business-critical paper and electronic shelf-labelling applications, deployed in every store worldwide.',
    },
    highlights: {
      fr: [
        "Leadership technique et animation de l'équipe de développement.",
        'Développement backend en Spring Boot sur Kubernetes.',
        "Optimisation des performances : identification des goulets d'étranglement et réduction des temps de réponse.",
        'Modernisation DevOps : refonte intégrale des pipelines CI/CD vers GitHub Actions.',
      ],
      en: [
        'Technical leadership and development team facilitation.',
        'Backend development with Spring Boot on Kubernetes.',
        'Performance tuning: identified bottlenecks and reduced response times.',
        'DevOps modernisation: fully rebuilt the CI/CD pipelines on GitHub Actions.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Kubernetes', 'Microservices', 'GitHub Actions'],
  },
  {
    company: 'CGI',
    role: { fr: 'Expert technique Java', en: 'Java Technical Expert' },
    subtitle: { fr: 'Pour Decathlon, puis Voies Navigables de France', en: 'For Decathlon, then Voies Navigables de France' },
    start: '2017-01',
    end: '2021-05',
    location: lilleArea,
    summary: {
      fr: "2017 – 2021 : réécriture du back-office d'encaissement de Decathlon. 2017 : centre de services pour Voies Navigables de France.",
      en: "2017 – 2021: rewrite of Decathlon's checkout back office. 2017: service centre for Voies Navigables de France (French waterways authority).",
    },
    highlights: {
      fr: [
        'Conception d’API REST et développement de microservices Spring Boot.',
        'Production et consommation de messages Kafka ; CI/CD Jenkins ; conteneurisation Docker.',
        'Développements JEE (Spring, Hibernate) et application cartographique (GeoServer).',
        'Chantiers qualité : SonarQube, montées de version JDK et frameworks, intégration continue.',
        'Support aux développeurs juniors et rédaction de conceptions techniques.',
      ],
      en: [
        'Designed REST APIs and built Spring Boot microservices.',
        'Kafka message production and consumption; Jenkins CI/CD; Docker containerisation.',
        'JEE development (Spring, Hibernate) and a GIS mapping application (GeoServer).',
        'Quality initiatives: SonarQube, JDK and framework upgrades, continuous integration.',
        'Mentored junior developers and wrote technical designs.',
      ],
    },
    stack: ['Java', 'Spring Boot', 'Apache Kafka', 'REST', 'Docker', 'Jenkins', 'Hibernate', 'GeoServer'],
  },
  {
    company: 'CGI',
    role: { fr: 'Expert technique junior Java EE', en: 'Junior Java EE Technical Expert' },
    subtitle: { fr: 'Centre de services Voies Navigables de France', en: 'Voies Navigables de France service centre' },
    start: '2015-01',
    end: '2016-12',
    location: lilleArea,
    highlights: {
      fr: [
        'Développements JEE (Struts, Spring, GWT, Hibernate).',
        'Support aux développeurs juniors et revues de code.',
        'Rédaction de conceptions techniques.',
      ],
      en: [
        'JEE development (Struts, Spring, GWT, Hibernate).',
        'Mentored junior developers and ran code reviews.',
        'Wrote technical designs.',
      ],
    },
    stack: ['Java EE', 'Spring', 'Hibernate', 'GWT', 'Struts'],
  },
  {
    company: 'CGI',
    role: { fr: "Ingénieur en technologie de l'information", en: 'IT Engineer' },
    subtitle: { fr: 'Centre de services Voies Navigables de France', en: 'Voies Navigables de France service centre' },
    start: '2011-08',
    end: '2015-01',
    location: lilleArea,
    highlights: {
      fr: [
        'Développements JEE (Struts, Spring, GWT, Hibernate).',
        'Phases de recette et livraisons.',
      ],
      en: [
        'JEE development (Struts, Spring, GWT, Hibernate).',
        'Acceptance testing and releases.',
      ],
    },
    stack: ['Java EE', 'Spring', 'Hibernate', 'GWT', 'Struts'],
  },
];

export const education = [
  {
    school: "Université du Littoral Côte d'Opale (ULCO)",
    degree: {
      fr: 'Master Ingénierie du Logiciel Libre, Informatique',
      en: "Master's degree in Free/Open-Source Software Engineering, Computer Science",
    } satisfies T,
    start: '2006',
    end: '2011',
  },
];

export const skills: { group: T; items: string[] }[] = [
  { group: { fr: 'Langages & frameworks', en: 'Languages & frameworks' }, items: ['Java', 'Spring Boot', 'Spring', 'Hibernate', 'REST', 'SQL'] },
  { group: { fr: 'Architecture & messaging', en: 'Architecture & messaging' }, items: ['Microservices', 'Apache Kafka'] },
  { group: { fr: 'DevOps & observabilité', en: 'DevOps & observability' }, items: ['Kubernetes', 'Docker', 'GitHub Actions', 'Jenkins', 'Maven', 'Datadog'] },
  { group: { fr: 'Outils IA', en: 'AI tools' }, items: ['GitHub Copilot'] },
];

export const spokenLanguages: { name: T; level: T }[] = [
  { name: { fr: 'Français', en: 'French' }, level: { fr: 'Langue maternelle', en: 'Native' } },
  { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Capacité professionnelle complète', en: 'Full professional proficiency' } },
];
