import { basename, dirname } from "node:path";
import { toPascalCase } from "./names.ts";
import type { Template } from "./template-list.ts";

/** What one template brings that its files use without importing. */
export interface TemplateParts {
  template: Template;
  /** The names Nuxt gives its components. */
  components: readonly string[];
  /** Its functions and constants, with the file each is in. */
  autoImports: ReadonlyMap<string, string>;
  /** Whether its app config holds more than Nuxt UI's part. */
  hasOwnConfig: boolean;
}

/** `landing/Hero.vue` is `LandingHero`, and `home/HomeStats.vue` is `HomeStats`. */
export function toComponentName(path: string): string {
  const parts = `${dirname(path) === "." ? "" : `${dirname(path)}/`}${basename(path).split(".")[0]}`;
  return parts
    .split("/")
    .map(toPascalCase)
    .reduce((name, part) => (part.startsWith(name) ? part : name + part));
}

export const findExports = (code: string) =>
  [...code.matchAll(/^export (?:async )?(?:const|function|class) (\w+)/gm)].map(
    ([, name]) => name!,
  );

/**
 * Turns a file of a template, a Nuxt app of its own, into one that lives inside this app next to
 * other templates.
 */
export function adaptSource(code: string, parts: TemplateParts, file: string): string {
  const { template, components, autoImports, hasOwnConfig } = parts;
  const root = `~/templates/${template.name}`;
  const prefix = toPascalCase(template.name);
  const markdownTags = ["MDC", "ContentRenderer", ...(template.markdownComponents ?? [])];

  let adapted = code
    // This page is about its own address and picture on social media.
    .replace(/^ *defineOgImage\((?:[^()]|\([^)]*\))*\)\n/gm, "")
    .replace(/^ *ogImage: .*\n/gm, "")
    // The visitor picks the colour mode.
    .replace(/^definePageMeta\(\{\s*colorMode: '\w+'\s*\}\)\n/gm, "")
    .replace(/\blayout: '(\w+)'/g, `layout: '${template.name}-$1'`)
    .replaceAll("'~/", `'${root}/`)
    .replaceAll("'/api/", `'/api/templates/${template.name}/`)
    .replace(
      /(\b(?:to|path)(?:: |=)|\b(?:push|path)\()(["'])(\/[^"']*)\2/g,
      (_, before: string, quote: string, path: string) =>
        `${before}${quote}${toBlockLink(path, template)}${quote}`,
    )
    .replace(/<(\/?)NuxtImg\b/g, "<$1img");

  if (hasOwnConfig) adapted = adapted.replaceAll("useAppConfig()", "templateConfig");
  for (const name of template.leaveOut ?? []) {
    adapted = adapted.replace(new RegExp(`<${name}\\b[^>]*/>`, "g"), "");
  }
  for (const name of markdownTags) {
    adapted = adapted.replace(new RegExp(`<(/?)${name}\\b`, "g"), "<$1TemplateMarkdown");
  }
  for (const name of components.filter((component) => !markdownTags.includes(component))) {
    adapted = adapted.replace(
      new RegExp(`<(/?)(Lazy)?${name}(?=[\\s/>])`, "g"),
      `<$1$2${prefix}${name}`,
    );
  }

  const imports = [...autoImports]
    .filter(([name, path]) => path !== file && new RegExp(`(?<![\\w.'])${name}\\b`).test(adapted))
    .map(([name, path]) => `import { ${name} } from '${root}/${path}'`);
  if (hasOwnConfig && adapted.includes("templateConfig")) {
    imports.push(`import templateConfig from '${root}/app.config'`);
  }
  return addToScript(adapted, [noTypeCheck, ...imports], file.endsWith(".vue"));
}

/** The template's own repository checks its types, against content schemas this app does not have. */
const noTypeCheck = "// @ts-nocheck";

/** The server of a template only needs its addresses changed. */
export const adaptServerSource = (code: string, { name }: Template) =>
  `${noTypeCheck}\n${code.replaceAll("'~/", `'~/templates/${name}/`)}`;

/** Where a link of the template leads here: to the copied page, or to the template's own site. */
export function toBlockLink(path: string, { name, pages }: Template): string {
  const hasPage = Object.keys(pages).some((page) =>
    new RegExp(
      `^/${page
        .replace(/(^|\/)index\.vue$|\.vue$/, "")
        .replace(/\[\.\.\.\w+\]/, ".+")
        .replace(/\[\w+\]/, "[^/]+")}$`,
    ).test(path.replace(/[?#].*$/, "")),
  );
  if (hasPage) return `/blocks/${name}${path === "/" ? "" : path}`;
  return `https://${name}-template.nuxt.dev${path}`;
}

function addToScript(code: string, lines: string[], isVue: boolean) {
  const block = lines.join("\n");
  if (!isVue) return `${block}\n${code}`;
  if (!/<script setup[^>]*>/.test(code)) {
    return `<script setup lang="ts">\n${block}\n</script>\n\n${code}`;
  }
  return code.replace(/<script setup[^>]*>\n/, (tag) => `${tag}${block}\n`);
}

/** Templates without a layout draw what surrounds their pages in `app.vue`. */
export function layoutFromApp(app: string): string {
  const [, content = ""] = app.match(/<UApp[^>]*>\n(.*)\n {2}<\/UApp>/s) ?? [];
  return `<template>\n  <div>\n${content.replace("<NuxtPage />", "<slot />")}\n  </div>\n</template>\n`;
}

/** What `app.vue` puts between the layout and the page. */
export function pageFrameFromApp(app: string): string {
  const [, content] = app.match(/<NuxtLayout>\n(.*?)\n *<\/NuxtLayout>/s) ?? [];
  return content?.trim() ?? "<NuxtPage />";
}
