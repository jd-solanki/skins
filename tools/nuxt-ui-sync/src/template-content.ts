import { readdir, readFile, stat } from "node:fs/promises";
import { basename, join } from "node:path";
import { parse as parseYaml } from "yaml";
import { generatedNotice } from "./app.ts";
import { type Template } from "./template-list.ts";
import { toBlockLink } from "./template-source.ts";

/** Reads the collections of a template and writes them as the data of `queryCollection`. */
export async function renderContent(folder: string, template: Template): Promise<string> {
  const collections: Record<string, unknown[]> = {};
  for (const [name, sources] of Object.entries(template.collections ?? {})) {
    const files = (await Promise.all(sources.map((source) => listFiles(folder, source)))).flat();
    collections[name] = await Promise.all(files.map((file) => readEntry(folder, file, template)));
  }
  return `// ${generatedNotice}
import { createContent } from "~/utils/createContent";

export const { queryCollection, queryCollectionItemSurroundings } = createContent(${JSON.stringify(collections, null, 2)});
`;
}

async function listFiles(folder: string, source: string) {
  if ((await stat(join(folder, source))).isFile()) return [source];
  const files = (await readdir(join(folder, source))).filter((file) => !file.startsWith("."));
  // `10.fun.md` comes after `9.security.md`.
  const inOrder = files.sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  return inOrder.map((file) => join(source, file));
}

async function readEntry(folder: string, file: string, template: Template) {
  const text = await readFile(join(folder, file), "utf8");
  const [, frontmatter = text, body] = text.match(/^---\n(.*?)\n---\n(.*)$/s) ?? [];
  const path = `/${file.replace(/\.\w+$/, "")}`
    .replaceAll(/\/\d+\./g, "/")
    .replace(/\/index$/, "/");
  const data = adaptValue(parseYaml(frontmatter), basename(file), template) as object;
  return {
    path: toBlockLink(path, template),
    ...data,
    ...(body && { body: adaptMarkdown(body.trim(), template) }),
  };
}

function adaptValue(value: unknown, key: string, template: Template): unknown {
  if (Array.isArray(value)) return value.map((item) => adaptValue(item, key, template));
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([name, item]) => [name, adaptValue(item, name, template)]),
    );
  }
  if (typeof value !== "string") return value;
  if (!value.startsWith("/")) return adaptMarkdown(value, template);
  return key === "to" ? toBlockLink(value, template) : `/templates/${template.name}${value}`;
}

const adaptMarkdown = (text: string, template: Template) =>
  text.replace(/\]\((\/[^)]*)\)/g, (_, path: string) => `](${toBlockLink(path, template)})`);
