// @ts-check
/** @type {import('@commitlint/types').UserConfig} */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      1,
      'always',
      [
        'ui',
        'i18n',
        'content',
        'projects',
        'seo',
        'security',
        'docker',
        'helm',
        'ci',
        'deps',
        'a11y',
      ],
    ],
  },
};
