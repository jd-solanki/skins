import type { ContentNavigationItem } from "@nuxt/content";
import { componentGroups } from "~/docs/navigation";

export type NuxtUiComponent = (typeof componentGroups)[number]["components"][number];

export const toComponentPath = (slug: string) => `/docs/components/${slug}`;

export const toAnchor = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

/** The components in the groups of the Nuxt UI docs, for its navigation components. */
export const componentNavigation: ContentNavigationItem[] = componentGroups.map(
  ({ title, components }) => ({
    title,
    path: "/docs/components",
    children: components.map(({ slug, name, description }) => ({
      title: name,
      path: toComponentPath(slug),
      description,
    })),
  }),
);

export function findNuxtUiComponent(slug: string): NuxtUiComponent {
  const component = componentGroups
    .flatMap(({ components }): NuxtUiComponent[] => components)
    .find((candidate) => candidate.slug === slug);
  if (!component) throw new Error(`Nuxt UI has no component "${slug}"`);
  return component;
}
