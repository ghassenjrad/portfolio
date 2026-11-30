import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Every user-facing text is bilingual: `{ fr, en }`. Both locales are required, so a missing
 * translation fails the build instead of silently shipping a half-translated page.
 */

const text = z.string().trim().min(1);
const localized = z.object({ fr: text, en: text });
const localizedList = z
  .object({ fr: z.array(text).min(1), en: z.array(text).min(1) })
  .refine((v) => v.fr.length === v.en.length, {
    error: 'fr and en lists must have the same number of items',
  });

/** Year-month, e.g. "2025-10". */
const yearMonth = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'expected YYYY-MM');
const period = z
  .object({ start: yearMonth, end: yearMonth.nullable() })
  .refine((p) => p.end === null || p.end >= p.start, { error: 'end must not precede start' });

const profile = defineCollection({
  loader: file('src/content/profile.yaml'),
  schema: z.object({
    tagline: localized,
    about: localizedList,
  }),
});

const experiences = defineCollection({
  loader: file('src/content/experiences.yaml'),
  schema: z.object({
    company: text,
    group: text.optional(),
    location: localized,
    role: localized,
    kind: z.enum(['work-study', 'internship']),
    period,
    context: localized,
    highlights: localizedList,
    stack: z.array(text).min(1),
  }),
});

const projects = defineCollection({
  // One Markdown file per project: bilingual frontmatter + an optional Mermaid diagram as body.
  loader: glob({ pattern: '*.md', base: 'src/content/projects' }),
  schema: z.object({
    order: z.number().int().nonnegative(),
    title: localized,
    summary: localized,
    organization: text,
    experience: reference('experiences').optional(),
    /** Optional: only set it when the CV gives the dates. */
    period: period.optional(),
    /** Company projects: generic wording, no internal names, hosts or topology. */
    confidential: z.boolean().default(false),
    context: localized,
    problem: localized,
    solution: localizedList,
    result: localizedList,
    stack: z.array(text).min(1),
  }),
});

const skills = defineCollection({
  loader: file('src/content/skills.yaml'),
  schema: z.object({
    order: z.number().int().nonnegative(),
    label: localized,
    items: z.array(text).min(1),
  }),
});

const education = defineCollection({
  loader: file('src/content/education.yaml'),
  schema: z.object({
    school: text,
    location: localized,
    degree: localized,
    // The CV only gives years for education: do not invent months.
    years: z
      .object({ start: z.number().int(), end: z.number().int() })
      .refine((y) => y.end >= y.start, { error: 'end must not precede start' }),
  }),
});

const languages = defineCollection({
  loader: file('src/content/languages.yaml'),
  schema: z.object({
    order: z.number().int().nonnegative(),
    name: localized,
    level: localized,
  }),
});

export const collections = { profile, experiences, projects, skills, education, languages };
