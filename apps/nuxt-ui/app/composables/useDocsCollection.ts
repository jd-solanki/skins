/**
 * Nuxt UI's examples of its content components read the docs with Nuxt Content. This app has no such
 * docs, so the same functions answer from the list of component pages.
 */
export const queryCollection = (_collection: "docs") => ({
  path: (path: string) => ({ first: async () => findDocsPage(path) }),
});

export async function queryCollectionItemSurroundings(
  _collection: "docs",
  path: string,
  _options?: unknown,
) {
  const pages = componentNavigation.flatMap(({ children = [] }) => children);
  const index = pages.findIndex((page) => page.path === path);
  return [pages[index - 1], pages[index + 1]];
}

export const queryCollectionSearchSections = async (_collection: "docs", _options?: unknown) =>
  componentNavigation.flatMap(({ title: group, children = [] }) =>
    children.map(({ path, title, description }) => ({
      id: path,
      title,
      titles: [group],
      level: 1,
      content: String(description),
    })),
  );

function findDocsPage(path: string) {
  const { sections } = findNuxtUiComponent(path.split("/").at(-1)!);
  const links = sections.map((title) => ({ id: toAnchor(title), depth: 2, text: title }));
  return { body: { toc: { links } } };
}
