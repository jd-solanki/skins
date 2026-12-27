import { generatedNotice } from "./app.ts";
import { toExpression } from "./expression.ts";
import { toTemplate } from "./markup.ts";
import { toCamelCase, toPascalCase } from "./names.ts";
import type { CodeOptions, Demo, DocsPage, ExampleOptions } from "./parse.ts";

interface Control {
  key: string;
  label: string;
  items?: unknown[];
}

export interface RenderInput {
  slug: string;
  page: DocsPage;
  /** Finds the file of an example, below the examples folder, by its name in the docs. */
  findExample: (name: string) => string | undefined;
}

export const componentName = (slug: string, title?: string) => title ?? toPascalCase(slug);

/** The docs show no demo of some layout components, only code. This app then shows its own. */
export const ownExampleTitle = "Our own example";
const ownExampleName = (slug: string) => `own-${slug}-example`;

/** Writes the page of one component as a Vue file. */
export function renderPage({ slug, page, findExample }: RenderInput): string {
  const name = componentName(slug, page.title);
  const imports = new Set<string>();
  const constants: string[] = [];

  const addConstant = (expression: string) => {
    for (const type of ["CalendarDate", "Time"]) {
      if (expression.includes(`new ${type}(`)) {
        imports.add(`import { ${type} } from "@internationalized/date";`);
      }
    }
    constants.push(`const demo${constants.length + 1} = ${expression};`);
    return `demo${constants.length}`;
  };

  const renderCode = (options: CodeOptions, body: string) => {
    const props = Object.entries(options.props ?? {}).map(
      ([key, value]) => `${JSON.stringify(key)}: ${toExpression(value, options.cast?.[key])}`,
    );
    const slots = Object.entries(options.slots ?? {}).map(
      ([slot, text]) => `#${slot}\n${String(text).trim()}`,
    );
    return renderDemo(
      [
        `theme="${toCamelCase(name)}"`,
        ...(props.length > 0 ? [`:props="${addConstant(`{ ${props.join(", ")} }`)}"`] : []),
        ...controlsAttribute(codeControls(options)),
        ...(options.model ? [`:model='${JSON.stringify(options.model)}'`] : []),
        ...frameAttributes(options),
      ],
      `<U${name} v-bind="props">${toTemplate(body || slots.join("\n"))}</U${name}>`,
    );
  };

  const renderExample = (options: ExampleOptions) => {
    const path = findExample(options.name);
    if (!path) throw new Error(`${slug}: the docs have no example "${options.name}"`);

    const values = {
      ...options.props,
      ...Object.fromEntries(
        (options.options ?? []).map((option) => [option.alias ?? option.name, option.default]),
      ),
    };
    const valueAttributes = [
      ...(Object.keys(values).length > 0 ? [`:props="${addConstant(toExpression(values))}"`] : []),
      ...controlsAttribute(
        (options.options ?? []).map(({ name: key, alias, label, items }) => ({
          key: alias ?? key,
          label: label ?? key,
          ...(items && { items }),
        })),
      ),
    ];
    if (options.iframe) {
      const { height, style } = options.iframe === true ? {} : options.iframe;
      const frameStyle = style ?? (height && `height: ${height}`);
      return renderDemo([...valueAttributes, noPadding], renderFrame(options.name, frameStyle));
    }
    const tag = toPascalCase(options.name);
    imports.add(`import ${tag} from "~/docs/examples/${path}";`);
    return renderDemo(
      [...valueAttributes, ...frameAttributes(options)],
      `<${tag} v-bind="props" />`,
    );
  };

  const render = (demo: Demo): string => {
    if (demo.kind === "markup") return `<DocsDemo>\n${toTemplate(demo.body)}\n</DocsDemo>`;
    if (demo.kind === "example") return renderExample(demo.options);
    return renderCode(demo.options, demo.body);
  };

  const sections =
    page.sections.length > 0
      ? page.sections.map(({ title, demos }) => renderSection(title, demos.map(render)))
      : [
          renderSection(ownExampleTitle, [
            renderDemo([noPadding], renderFrame(ownExampleName(slug), "height: 400px")),
          ]),
        ];

  const script = [...[...imports].sort(), ...constants];
  return [
    `<!-- ${generatedNotice} -->`,
    '<script setup lang="ts">',
    ...script,
    "</script>",
    "<template>",
    `<DocsPage slug="${slug}">\n${sections.join("\n")}\n</DocsPage>`,
    "</template>",
    "",
  ].join("\n");
}

const renderSection = (title: string, demos: string[]) =>
  `<DocsSection title="${title.replaceAll('"', "&quot;")}">\n${demos.join("\n")}\n</DocsSection>`;

const noPadding = 'frame-class="!p-0"';

const renderFrame = (name: string, style?: string) =>
  `<DocsFrame name="${name}" :query="props"${style ? ` style="${style}"` : ""} />`;

const renderDemo = (attributes: string[], content: string) =>
  `<DocsDemo ${[...attributes, 'v-slot="{ props }"'].join(" ")}>\n${content}\n</DocsDemo>`;

const frameAttributes = (options: CodeOptions | ExampleOptions) => [
  ...(options.class ? [`frame-class="${options.class}"`] : []),
  ...(options.overflowHidden ? ["overflow-hidden"] : []),
];

const controlsAttribute = (controls: Control[]) =>
  controls.length > 0 ? [`:controls='${JSON.stringify(controls).replaceAll("'", "&apos;")}'`] : [];

/** One control per simple prop the docs do not hide, nested ones by their path. */
function codeControls({ props = {}, ignore = [], hide = [], items = {} }: CodeOptions): Control[] {
  const collect = (values: Record<string, unknown>, parent = ""): Control[] =>
    Object.entries(values).flatMap(([name, value]) => {
      const key = parent ? `${parent}.${name}` : name;
      if (ignore.includes(key) || hide.includes(key) || Array.isArray(value)) return [];
      if (value !== null && typeof value === "object") {
        return collect(value as Record<string, unknown>, key);
      }
      return [{ key, label: key, ...(items[key] && { items: items[key] }) }];
    });
  return collect(props);
}
