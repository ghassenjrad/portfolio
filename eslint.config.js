// @ts-check
import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import { fileURLToPath } from 'node:url';

import { defineConfig, includeIgnoreFile } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const gitignore = fileURLToPath(new URL('.gitignore', import.meta.url));

export default defineConfig(
  includeIgnoreFile(gitignore, 'Imported .gitignore patterns'),
  {
    ignores: ['dist/', '.astro/', 'node_modules/', 'coverage/', '.lighthouseci/', 'deploy/'],
  },
  js.configs.recommended,
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      globals: { ...globals.node, ...globals.browser },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        extraFileExtensions: ['.astro'],
      },
    },
  },
  astro.configs['flat/recommended'],
  astro.configs['flat/jsx-a11y-strict'],
  {
    // astro-eslint-parser does not support the project service: point it at the tsconfig.
    files: ['**/*.astro'],
    languageOptions: {
      parserOptions: { projectService: false, project: './tsconfig.json' },
    },
    rules: {
      // Astro types every template node as `JSX.Element = HTMLElement | any` (astro/astro-jsx.d.ts),
      // so any `.map(() => <li />)` in a template is reported as returning `any`. This is a
      // limitation of Astro's JSX typings, not of our code. Scoped to .astro files only; every
      // other no-unsafe-* rule stays enabled.
      '@typescript-eslint/no-unsafe-return': 'off',
      // Horizontally scrollable regions (wide diagrams) must be keyboard-focusable
      // (axe `scrollable-region-focusable`, WCAG 2.1.1). Allow tabindex on labelled regions.
      'astro/jsx-a11y/no-noninteractive-tabindex': ['error', { roles: ['tabpanel', 'region'] }],
    },
  },
  {
    rules: {
      eqeqeq: ['error', 'always'],
      'no-console': ['error', { allow: ['warn', 'error'] }],
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/no-import-type-side-effects': 'error',
    },
  },
  {
    // Plain JS config files are linted without type information.
    files: ['**/*.{js,mjs,cjs}'],
    extends: [tseslint.configs.disableTypeChecked],
  },
);
