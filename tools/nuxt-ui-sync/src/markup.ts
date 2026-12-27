import { toExpression } from "./expression.ts";
import { toPascalCase } from "./names.ts";
import { findBlockEnd, splitOptions } from "./parse.ts";

const htmlTags = ["div", "img", "span"];
const toTag = (name: string) => (htmlTags.includes(name) ? name : toPascalCase(name));

/** Turns the component Markdown of the docs into a Vue template. */
export function toTemplate(markdown: string): string {
  const lines = markdown.split("\n");
  const output: string[] = [];
  let isSlotOpen = false;

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index]!.trim();
    const slot = line.match(/^#([\w-]+)$/);
    const block = line.match(/^:{2,}([a-z][\w-]*)(?:\{(.*)\})?$/);

    if (slot) {
      if (isSlotOpen) output.push("</template>");
      output.push(`<template #${slot[1]}>`);
      isSlotOpen = true;
    } else if (block) {
      const [, name, attributes = ""] = block;
      const end = findBlockEnd(lines, index);
      const { options, body } = splitOptions(
        lines
          .slice(index + 1, end)
          .join("\n")
          .trim(),
      );
      const props = Object.entries(options).map(([prop, value]) => toAttribute(prop, value));
      const tag = toTag(name!);
      output.push(`<${[tag, attributes, ...props].filter(Boolean).join(" ")}>`);
      if (body) output.push(toTemplate(body));
      output.push(`</${tag}>`);
      index = end;
    } else if (line) {
      output.push(toInlineTemplate(line));
    }
  }
  if (isSlotOpen) output.push("</template>");
  return output.join("\n");
}

const toInlineTemplate = (line: string) =>
  line
    .replace(
      /!\[([^\]]*)\]\(([^)]+)\)(?:\{([^}]*)\})?/g,
      (_, alt: string, source: string, attributes = "") =>
        `<img src="${source}" alt="${alt}" ${attributes} />`,
    )
    .replace(
      /(?<=^|\s):([a-z][\w-]*)(?:\{([^}]*)\})?(?:\[([^\]]*)\])?/g,
      (_, name: string, attributes = "", text = "") =>
        `<${toTag(name)} ${attributes}>${text}</${toTag(name)}>`,
    )
    .replaceAll(/(<img [^>]*?)\/?><\/img>/g, "$1/>");

function toAttribute(name: string, value: unknown) {
  const attribute = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
  if (typeof value === "string" && !value.includes('"')) return `${attribute}="${value}"`;
  // YAML widens "text" to a string, which the types of a component's props refuse.
  return `:${attribute}="${toExpression(value).replaceAll("'", "\\'").replaceAll('"', "'")} as any"`;
}
