import type { CollectionEntry } from 'astro:content';

import { getProjects } from './content';

interface ProjectRoute {
  params: { slug: string };
  props: { project: CollectionEntry<'projects'>; next: CollectionEntry<'projects'> };
}

/** One static route per project file; `next` wraps around to the first project. */
export async function getProjectPaths(): Promise<ProjectRoute[]> {
  const projects = await getProjects();
  return projects.map((project, index) => ({
    params: { slug: project.id },
    props: { project, next: projects[(index + 1) % projects.length] ?? project },
  }));
}
