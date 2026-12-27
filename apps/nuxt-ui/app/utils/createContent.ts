// Each template describes its own content, in a schema this app does not copy.
// oxlint-disable-next-line typescript/no-explicit-any
type Entry = any;

/**
 * Answers the queries of Nuxt Content from plain data. The templates each expect to be the only one
 * that defines collections, so several cannot share the real module.
 */
export function createContent(collections: Record<string, Entry[]>) {
  const query = (entries: Entry[]) => ({
    path: (path: string) => query(entries.filter((entry) => entry.path === path)),
    order: (key: string, direction: "ASC" | "DESC") =>
      query(
        entries.toSorted(
          (a, b) => String(a[key]).localeCompare(String(b[key])) * (direction === "ASC" ? 1 : -1),
        ),
      ),
    limit: (count: number) => query(entries.slice(0, count)),
    first: async (): Promise<Entry> => entries[0],
    all: async () => entries,
  });

  return {
    queryCollection: (name: string) => query(collections[name] ?? []),
    async queryCollectionItemSurroundings(name: string, path: string, _options?: unknown) {
      const entries = collections[name] ?? [];
      const index = entries.findIndex((entry) => entry.path === path);
      return [entries[index - 1], entries[index + 1]];
    },
  };
}
