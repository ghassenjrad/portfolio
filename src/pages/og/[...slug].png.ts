import type { APIRoute, GetStaticPaths, InferGetStaticPropsType } from 'astro';

import { LOCALES, useTranslations } from '@/i18n';
import { getProjects, getSkills } from '@/lib/content';
import { type OgCard, renderOgImage } from '@/lib/og';
import { SITE } from '@/lib/site';

/** One OG image per page: /og/<locale>.png and /og/<locale>/<project>.png. */
export const getStaticPaths = (async () => {
  const [projects, skills] = await Promise.all([getProjects(), getSkills()]);
  // Home card footer: the first skills of the first two groups (DevOps & Cloud, IaC & GitOps).
  const keySkills = skills.slice(0, 2).flatMap(({ data }) => data.items.slice(0, 3));
  return LOCALES.flatMap((locale) => {
    const t = useTranslations(locale);
    const home = {
      params: { slug: locale },
      props: {
        card: {
          eyebrow: 'whoami',
          title: SITE.author,
          subtitle: `${t.hero.role} · ${t.hero.availability.join(' · ')}`,
          footer: keySkills.join(' · '),
        } satisfies OgCard,
      },
    };
    const pages = projects.map((project) => ({
      params: { slug: `${locale}/${project.id}` },
      props: {
        card: {
          eyebrow: `cat ~/projects/${project.id}`,
          title: project.data.title[locale],
          subtitle: project.data.organization,
          footer: project.data.stack.slice(0, 4).join(' · '),
        } satisfies OgCard,
      },
    }));
    return [home, ...pages];
  });
}) satisfies GetStaticPaths;

type Props = InferGetStaticPropsType<typeof getStaticPaths>;

export const GET: APIRoute<Props> = async ({ props }) => {
  const png = await renderOgImage(props.card);
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
