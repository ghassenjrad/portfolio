/** Interface strings (French, reference locale). Every other locale must match this shape. */
export const fr = {
  meta: {
    siteName: 'Ghassen Jrad',
    homeTitle: 'Ghassen Jrad · Ingénieur DevOps',
    homeDescription:
      'Ingénieur DevOps diplômé de Polytech Nantes : Kubernetes, CI/CD, Infrastructure as Code et supervision. Disponible immédiatement pour un CDI à Paris.',
    notFoundTitle: 'Page introuvable',
  },
  a11y: {
    skipToContent: 'Aller au contenu',
    primaryNav: 'Navigation principale',
    breadcrumb: "Fil d'Ariane",
    opensInNewTab: '(nouvel onglet)',
  },
  nav: {
    home: 'Accueil',
    about: 'À propos',
    experience: 'Expériences',
    projects: 'Projets',
    skills: 'Compétences',
    education: 'Formation',
    contact: 'Contact',
  },
  theme: {
    toggle: 'Changer de thème',
  },
  language: {
    switchTo: 'Read this page in English',
    short: 'EN',
  },
  hero: {
    role: 'Ingénieur DevOps',
    availability: ['CDI', 'Disponible immédiatement', 'Paris'],
    availabilityLabel: 'Disponibilité',
    ctaContact: 'Me contacter',
    ctaCv: 'Télécharger mon CV',
    cvMeta: 'PDF',
  },
  sections: {
    about: 'À propos',
    experience: 'Expériences',
    projects: 'Projets',
    skills: 'Compétences',
    education: 'Formation',
    languages: 'Langues',
    contact: 'Contact',
  },
  experience: {
    context: 'Contexte',
    highlights: 'Réalisations',
    stack: 'Stack',
    kind: { 'work-study': 'alternance', internship: 'stage' },
  },
  about: {
    photoAlt: 'Portrait de Ghassen Jrad, souriant, en terrasse',
  },
  projects: {
    intro: 'Une sélection de projets menés en entreprise, en laboratoire et en école.',
    readMore: 'Voir le projet',
    back: 'Tous les projets',
    context: 'Contexte',
    problem: 'Problème',
    solution: 'Solution',
    stack: 'Stack',
    result: 'Résultat',
    architecture: 'Architecture',
    architectureNote: 'Schéma simplifié et volontairement générique.',
    confidential: 'Projet en entreprise : la description reste générique par confidentialité.',
    period: 'Période',
    organization: 'Cadre',
    next: 'Projet suivant',
  },
  skills: {
    intro: 'Les outils et technologies que j’utilise, regroupés par domaine.',
  },
  contact: {
    text: 'Je recherche mon premier CDI d’ingénieur DevOps en région parisienne. Le plus simple pour me joindre reste l’email.',
    email: 'Email',
    emailFallback: 'Activez JavaScript pour afficher l’adresse email.',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: {
    builtWith: 'Construit avec Astro et Tailwind CSS, déployé par GitHub Actions.',
    source: 'Code source',
    rights: 'Contenu © Ghassen Jrad. Code sous licence MIT.',
  },
  notFound: {
    error: 'Aucun fichier ou dossier de ce type',
    text: 'Cette page n’existe pas ou a été déplacée.',
    back: 'Retour à l’accueil',
  },
} as const;

/** Same keys as the reference locale, any string values. */
type Widen<T> = T extends string
  ? string
  : T extends readonly string[]
    ? readonly string[]
    : { readonly [K in keyof T]: Widen<T[K]> };

export type UiDictionary = Widen<typeof fr>;
