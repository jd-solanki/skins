import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";

import { app, generatedNotice } from "./app.ts";
import { withClone } from "./clone.ts";
import { toPascalCase } from "./names.ts";
import { type DocsPage, parsePage } from "./parse.ts";
import { componentName, ownExampleTitle, renderPage } from "./render.ts";

/**
 * The groups of the components section in the Nuxt UI docs, in their order. The docs keep them in
 * `docs/app/composables/useNavigation.ts`, in code no other project can import.
 */
const categories = [
  { id: "layout", title: "Layout" },
  { id: "element", title: "Element" },
  { id: "form", title: "Form" },
  { id: "data", title: "Data" },
  { id: "navigation", title: "Navigation" },
  { id: "overlay", title: "Overlay" },
  { id: "page", title: "Page" },
  { id: "dashboard", title: "Dashboard" },
  { id: "chat", title: "AI Chat" },
  { id: "editor", title: "Editor" },
  { id: "content", title: "Content" },
  { id: "color-mode", title: "Color Mode" },
  { id: "i18n", title: "i18n" },
];

/** The index, and the introduction to the chat components, are not about one component. */
const notComponents = ["0.index.md", "chat.md"];

/** What the examples load from their own app: components, data and images. */
const sharedFiles = {
  "docs/app/components/content/Placeholder.vue": "app/docs/components/Placeholder.vue",
  "docs/app/components/Logo.vue": "app/docs/components/Logo.vue",
  "docs/server/api/countries.json.get.ts": "server/api/countries.json.get.ts",
  "docs/server/api/phone-codes.json.get.ts": "server/api/phone-codes.json.get.ts",
  "docs/public/tailwindcss-v4.svg": "public/tailwindcss-v4.svg",
  "docs/public/placeholder.jpeg": "public/placeholder.jpeg",
  "docs/public/blocks": "public/blocks",
  "LICENSE.md": "app/docs/LICENSE.md",
};

type Component = { slug: string } & DocsPage;

const docsFolder = join(app, "app/docs");
const pagesFolder = join(app, "app/pages/docs/components");

const { version } = JSON.parse(
  await readFile(join(app, "node_modules/@nuxt/ui/package.json"), "utf8"),
) as { version: string };

/** Writes a page for every component from the docs of the installed Nuxt UI. */
export const syncDocs = () => withClone("nuxt/ui", `v${version}`, writeDocs);

async function writeDocs(source: string) {
  await rm(docsFolder, { recursive: true, force: true });
  await mkdir(docsFolder, { recursive: true });
  // The index of the components is this project's own.
  const oldPages = (await readdir(pagesFolder)).filter((file) => file !== "index.vue");
  await Promise.all(oldPages.map((file) => rm(join(pagesFolder, file))));

  const examples = join(source, "docs/app/components/content/examples");
  await cp(examples, join(docsFolder, "examples"), { recursive: true });
  for (const [from, to] of Object.entries(sharedFiles))
    await cp(join(source, from), join(app, to), { recursive: true });

  const files = await readdir(examples, { recursive: true });
  const pathsByName = new Map(files.map((path) => [basename(path, ".vue").toLowerCase(), path]));
  const findExample = (name: string) => pathsByName.get(toPascalCase(name).toLowerCase());

  const components = await readComponents(join(source, "docs/content/docs/2.components"));
  for (const { slug, ...page } of components) {
    await writeFile(join(pagesFolder, `${slug}.vue`), renderPage({ slug, page, findExample }));
  }
  await writeFile(join(docsFolder, "navigation.ts"), renderNavigation(components));
  console.log(`Wrote ${components.length} component pages from the Nuxt UI ${version} docs.`);
}

async function readComponents(folder: string): Promise<Component[]> {
  const files = (await readdir(folder)).filter(
    (file) => file.endsWith(".md") && !notComponents.includes(file),
  );
  return Promise.all(
    files.sort().map(async (file) => {
      const slug = basename(file, ".md");
      const page = parsePage(await readFile(join(folder, file), "utf8"));
      if (!categories.some(({ id }) => id === page.category)) {
        throw new Error(`${slug} is in "${page.category}", a group this tool does not know`);
      }
      return { slug, ...page };
    }),
  );
}

function renderNavigation(components: Component[]) {
  const groups = categories.map(({ id, title }) => ({
    title,
    components: components
      .filter(({ category }) => category === id)
      .map(({ slug, title: name, description, sections }) => ({
        slug,
        name: componentName(slug, name),
        description,
        sections:
          sections.length > 0 ? sections.map((section) => section.title) : [ownExampleTitle],
      })),
  }));
  return `// ${generatedNotice}
export const nuxtUiVersion = "${version}";

export const componentGroups = ${JSON.stringify(groups, null, 2)};
`;
}
