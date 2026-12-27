import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { app, generatedNotice } from "./app.ts";
import { withClone } from "./clone.ts";
import { renderContent } from "./template-content.ts";
import { type Template, templates } from "./template-list.ts";
import {
  adaptServerSource,
  adaptSource,
  findExports,
  layoutFromApp,
  pageFrameFromApp,
  type TemplateParts,
  toComponentName,
} from "./template-source.ts";

const codeFolders = ["components", "composables", "utils", "types"];

/** Copies the pages of the official Nuxt UI templates into this app, as its blocks. */
export async function syncTemplates() {
  await rm(join(app, "app/templates"), { recursive: true, force: true });
  await mkdir(join(app, "app/templates"), { recursive: true });
  await Promise.all(
    templates.map((template) =>
      withClone(`nuxt-ui-templates/${template.name}`, template.commit, (folder) =>
        writeTemplate(template, folder),
      ),
    ),
  );
  await writeFile(join(app, "app/templates/blocks.ts"), renderBlocks());
  console.log(`Wrote the blocks of ${templates.length} Nuxt UI templates.`);
}

async function writeTemplate(template: Template, checkout: string) {
  const { name } = template;
  const source = join(checkout, "app");
  const target = {
    code: join(app, "app/templates", name),
    layouts: join(app, "app/layouts", name),
    pages: join(app, "app/pages/blocks", name),
    api: join(app, "server/api/templates", name),
    assets: join(app, "public/templates", name),
  };
  await Promise.all(
    Object.values(target).map((path) => rm(path, { recursive: true, force: true })),
  );

  const files = await listCode(template, source);
  const parts = await readParts(template, source, files);
  const write = async (path: string, code: string) => {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, code);
  };
  const adapt = async (file: string) =>
    adaptSource(await readFile(join(source, file), "utf8"), parts, file.replace(/\.ts$/, ""));

  for (const file of files) await write(join(target.code, file), await adapt(file));
  for (const page of listPageFiles(template, source)) {
    await write(join(target.pages, page), await adapt(join("pages", page)));
  }

  const appFile = await readFile(join(source, "app.vue"), "utf8");
  const layouts = existsSync(join(source, "layouts")) ? await readdir(join(source, "layouts")) : [];
  for (const layout of layouts.filter((file) => file !== "docs.vue")) {
    await write(join(target.layouts, layout), await adapt(join("layouts", layout)));
  }
  if (layouts.length === 0) {
    const layout = adaptSource(layoutFromApp(appFile), parts, "layouts/default.vue");
    await write(join(target.layouts, "default.vue"), layout);
  }
  await writeFile(join(app, `app/pages/blocks/${name}.vue`), renderParentPage(template, appFile));

  if (template.collections) {
    const content = await renderContent(join(checkout, "content"), template);
    await write(join(target.code, "content.ts"), content);
  }
  if (parts.hasOwnConfig)
    await cp(join(source, "app.config.ts"), join(target.code, "app.config.ts"));
  await cp(join(checkout, "LICENSE"), join(target.code, "LICENSE"));
  const api = join(checkout, "server/api");
  for (const file of existsSync(api) ? await readdir(api) : []) {
    const code = await readFile(join(api, file), "utf8");
    await write(join(target.api, file), adaptServerSource(code, template));
  }
  await cp(join(checkout, "public"), target.assets, {
    recursive: true,
    filter: (path) => !/(favicon\.ico|robots\.txt)$/.test(path),
  });
}

async function listCode({ skipFiles = [] }: Template, source: string) {
  const files = await readdir(source, { recursive: true });
  return files.filter(
    (file) =>
      /\.(vue|ts)$/.test(file) &&
      codeFolders.includes(file.split("/")[0]!) &&
      !file.includes("OgImage/") &&
      !skipFiles.includes(file),
  );
}

/** A page inside a folder may have a parent page next to that folder. */
function listPageFiles({ pages }: Template, source: string) {
  const files = Object.keys(pages);
  const parents = files.map((file) => `${dirname(file)}.vue`);
  return new Set([...files, ...parents.filter((file) => existsSync(join(source, "pages", file)))]);
}

async function readParts(
  template: Template,
  source: string,
  files: string[],
): Promise<TemplateParts> {
  const autoImports = new Map<string, string>();
  for (const file of files.filter((path) => /^(composables|utils)\//.test(path))) {
    const path = file.replace(/\.ts$/, "");
    for (const name of findExports(await readFile(join(source, file), "utf8"))) {
      autoImports.set(name, path);
    }
  }
  if (template.collections) {
    autoImports.set("queryCollection", "content");
    autoImports.set("queryCollectionItemSurroundings", "content");
  }
  const config = await readFile(join(source, "app.config.ts"), "utf8");
  return {
    template,
    components: files
      .filter((file) => file.startsWith("components/"))
      .map((file) => toComponentName(file.replace("components/", ""))),
    autoImports,
    hasOwnConfig: /^ {2}(?!ui:)\w+:/m.test(config),
  };
}

const renderParentPage = ({ name }: Template, appFile: string) => `<!-- ${generatedNotice} -->
<script setup lang="ts">
definePageMeta({ layout: "${name}-default" });
</script>

<template>
  ${pageFrameFromApp(appFile)}
</template>
`;

function renderBlocks() {
  const blocks = templates.map(({ name, title, commit, pages }) => ({
    name,
    title,
    source: `https://github.com/nuxt-ui-templates/${name}/tree/${commit}`,
    pages: Object.entries(pages).map(([file, page]) => {
      const path =
        typeof page === "string" ? file.replace(/(^|\/)index\.vue$|\.vue$/, "") : page.path;
      return {
        title: typeof page === "string" ? page : page.title,
        path: ["/blocks", name, path].filter(Boolean).join("/"),
      };
    }),
  }));
  return `// ${generatedNotice}
export const templateBlocks = ${JSON.stringify(blocks, null, 2)};
`;
}
