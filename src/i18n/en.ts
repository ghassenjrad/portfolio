import type { UiDictionary } from './fr';

export const en = {
  meta: {
    siteName: 'Ghassen Jrad',
    homeTitle: 'Ghassen Jrad · DevOps Engineer',
    homeDescription:
      'DevOps engineer, Polytech Nantes graduate: Kubernetes, CI/CD, Infrastructure as Code and monitoring. Available now for a permanent role in Paris.',
    notFoundTitle: 'Page not found',
  },
  a11y: {
    skipToContent: 'Skip to content',
    primaryNav: 'Main navigation',
    breadcrumb: 'Breadcrumb',
    opensInNewTab: '(opens in a new tab)',
  },
  nav: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    education: 'Education',
    contact: 'Contact',
  },
  theme: {
    toggle: 'Toggle theme',
  },
  language: {
    switchTo: 'Lire cette page en français',
    short: 'FR',
  },
  hero: {
    role: 'DevOps Engineer',
    availability: ['Permanent role', 'Available now', 'Paris'],
    availabilityLabel: 'Availability',
    ctaContact: 'Get in touch',
    ctaCv: 'Download my resume',
    cvMeta: 'PDF · in French',
  },
  sections: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    education: 'Education',
    languages: 'Languages',
    contact: 'Contact',
  },
  experience: {
    context: 'Context',
    highlights: 'Highlights',
    stack: 'Stack',
    kind: { 'work-study': 'work-study', internship: 'internship' },
  },
  about: {
    photoAlt: 'Portrait of Ghassen Jrad, smiling, on a terrace',
  },
  projects: {
    intro: 'A selection of projects from industry, a research lab and engineering school.',
    readMore: 'View project',
    back: 'All projects',
    context: 'Context',
    problem: 'Problem',
    solution: 'Solution',
    stack: 'Stack',
    result: 'Outcome',
    architecture: 'Architecture',
    architectureNote: 'Simplified, deliberately generic diagram.',
    confidential: 'Company project: the description stays generic for confidentiality.',
    period: 'Period',
    organization: 'Setting',
    next: 'Next project',
  },
  skills: {
    intro: 'The tools and technologies I work with, grouped by area.',
  },
  contact: {
    text: 'I am looking for my first permanent DevOps engineering role in the Paris area. Email is the easiest way to reach me.',
    email: 'Email',
    emailFallback: 'Enable JavaScript to display the email address.',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: {
    builtWith: 'Built with Astro and Tailwind CSS, shipped by GitHub Actions.',
    source: 'Source code',
    rights: 'Content © Ghassen Jrad. Code under the MIT license.',
  },
  notFound: {
    error: 'No such file or directory',
    text: 'This page does not exist or has moved.',
    back: 'Back to home',
  },
} as const satisfies UiDictionary;
