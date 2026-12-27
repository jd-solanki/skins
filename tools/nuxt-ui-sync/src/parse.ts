import { parse as parseYaml } from "yaml";

/** What a `component-code` block sets. See `ComponentCode.vue` in the Nuxt UI docs. */
export interface CodeOptions {
  props?: Record<string, unknown>;
  slots?: Record<string, string>;
  /** Props without a control. */
  ignore?: string[];
  /** Props that are neither shown nor controlled. */
  hide?: string[];
  items?: Record<string, unknown[]>;
  cast?: Record<string, string>;
  model?: string[];
  class?: string;
  overflowHidden?: boolean;
}

/** What a `component-example` block sets. See `ComponentExample.vue` in the Nuxt UI docs. */
export interface ExampleOptions {
  name: string;
  props?: Record<string, unknown>;
  options?: {
    name: string;
    alias?: string;
    label?: string;
    items?: unknown[];
    default?: unknown;
  }[];
  iframe?: boolean | { height?: string; style?: string };
  class?: string;
  overflowHidden?: boolean;
  /** `false` shows the code of a helper file only. */
  preview?: boolean;
}

export type Demo =
  | { kind: "code"; options: CodeOptions; body: string }
  | { kind: "example"; options: ExampleOptions }
  /** A component written out in Markdown inside a `code-preview` block. */
  | { kind: "markup"; body: string };

export interface Section {
  title: string;
  demos: Demo[];
}

export interface DocsPage {
  title?: string;
  description: string;
  category?: string;
  sections: Section[];
}

/** Reads the demos of one Markdown page of the Nuxt UI docs, under the headings they stand in. */
export function parsePage(markdown: string): DocsPage {
  const [, frontmatter = "", content = ""] = markdown.match(/^---\n(.*?)\n---\n(.*)$/s) ?? [];
  const { title, description, category } = parseYaml(frontmatter) as Omit<DocsPage, "sections">;

  const sections: Section[] = [];
  let heading = "Usage";
  const add = (demo: Demo) => {
    if (sections.at(-1)?.title !== heading) sections.push({ title: heading, demos: [] });
    sections.at(-1)!.demos.push(demo);
  };

  const lines = withoutCodeFences(content).split("\n");
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index]!;
    const headingMatch = line.match(/^#{2,4} (.+)$/);
    if (headingMatch) {
      heading = cleanHeading(headingMatch[1]!);
      continue;
    }
    const block = line.match(/^(\s*)(:+)(component-code|component-example|code-preview)(\{.*\})?$/);
    if (!block) continue;

    const [, indent = "", colons, name, attributes = ""] = block;
    // One colon stands for a block without content.
    const end = colons === ":" ? index : findBlockEnd(lines, index);
    const inner = lines
      .slice(index + 1, end)
      .map((text) => text.slice(indent.length))
      .join("\n");
    index = end;

    const { options, body } = splitOptions(inner);
    if (name === "code-preview") {
      add({
        kind: "markup",
        body: body
          .replace(/^#default\n/, "")
          .replace(/^#code$.*/ms, "")
          .trim(),
      });
    } else if (name === "component-code") {
      add({ kind: "code", options, body });
    } else {
      const inlineName = attributes.match(/name="([^"]+)"/)?.[1];
      const example = { name: inlineName, ...options } as ExampleOptions;
      if (example.preview !== false) add({ kind: "example", options: example });
    }
  }
  return { title, description, category, sections };
}

/** The line that closes the block opened at `start`. Blocks nest, with any number of colons. */
export function findBlockEnd(lines: string[], start: number): number {
  let depth = 0;
  for (let index = start; index < lines.length; index++) {
    if (/^\s*:{2,}[a-z]/.test(lines[index]!)) depth++;
    if (/^\s*:{2,}$/.test(lines[index]!)) depth--;
    if (depth === 0) return index;
  }
  throw new Error(`Nothing closes the block "${lines[start]}"`);
}

export function splitOptions(block: string): { options: CodeOptions; body: string } {
  const [, yaml = "", body = ""] = block.match(/^---\n(.*?)\n---(?:\n(.*))?$/s) ?? ["", "", block];
  return { options: (parseYaml(yaml) ?? {}) as CodeOptions, body: body.trim() };
}

const cleanHeading = (heading: string) =>
  heading
    .replace(/\s*:badge\{.*?\}/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\{lang="[^"]*"\}/g, "")
    .replaceAll("`", "")
    .trim();

const withoutCodeFences = (markdown: string) =>
  markdown.replace(/^( *)(`{3,})[^\n]*\n.*?^\1\2$/gms, "");
