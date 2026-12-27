import type { ContentNavigationItem } from "@nuxt/content";
import { templateBlocks } from "~/templates/blocks";

/** The templates with their pages, for the navigation components of Nuxt UI. */
export const blockNavigation: ContentNavigationItem[] = templateBlocks.map(({ title, pages }) => ({
  title,
  path: "/docs/blocks",
  children: pages.map((page) => ({ title: page.title, path: `/docs${page.path}` })),
}));
