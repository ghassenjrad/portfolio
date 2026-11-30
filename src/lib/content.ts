import { type CollectionEntry, getCollection, getEntry } from 'astro:content';

/** Newest first, by start month ("YYYY-MM" strings sort chronologically). */
const byStartDesc = (a: { period: { start: string } }, b: { period: { start: string } }): number =>
  b.period.start.localeCompare(a.period.start);

export async function getProfile(): Promise<CollectionEntry<'profile'>['data']> {
  const entry = await getEntry('profile', 'main');
  if (entry === undefined)
    throw new Error('Missing profile entry "main" in src/content/profile.yaml');
  return entry.data;
}

export async function getExperiences(): Promise<CollectionEntry<'experiences'>[]> {
  const entries = await getCollection('experiences');
  return entries.sort((a, b) => byStartDesc(a.data, b.data));
}

export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
  const entries = await getCollection('projects');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getSkills(): Promise<CollectionEntry<'skills'>[]> {
  const entries = await getCollection('skills');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export async function getEducation(): Promise<CollectionEntry<'education'>[]> {
  const entries = await getCollection('education');
  return entries.sort((a, b) => b.data.years.start - a.data.years.start);
}

export async function getLanguages(): Promise<CollectionEntry<'languages'>[]> {
  const entries = await getCollection('languages');
  return entries.sort((a, b) => a.data.order - b.data.order);
}
