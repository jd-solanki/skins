import { expect, test } from "vite-plus/test";
import { toTemplate } from "../src/markup.ts";
import type { Demo } from "../src/parse.ts";
import { renderPage } from "../src/render.ts";

const render = (...demos: Demo[]) =>
  renderPage({
    slug: "input-date",
    page: { description: "", sections: [{ title: "Usage", demos }] },
    findExample: (name) => (name === "input-date-example" ? "input-date/Example.vue" : undefined),
  });

test("writes slots, components and images as a template", () => {
  expect(toTemplate('#body\n:placeholder{class="h-8"}\n\n![Shot](/a.png){class="w-1"}')).toBe(
    [
      "<template #body>",
      '<Placeholder class="h-8"></Placeholder>',
      '<img src="/a.png" alt="Shot" class="w-1" />',
      "</template>",
    ].join("\n"),
  );
});

test("binds what is not text, and keeps the quotes inside it", () => {
  const template = toTemplate("::u-empty\n---\nactions:\n  - label: Don't\n---\n::");
  expect(template).toContain(`:actions="[{'label':'Don\\'t'}] as any"`);
});

test("turns the dates of the docs into date objects", () => {
  const page = render({
    kind: "code",
    options: { props: { modelValue: [2022, 2, 6] }, cast: { modelValue: "DateValue" } },
    body: "",
  });
  expect(page).toContain('import { CalendarDate } from "@internationalized/date";');
  expect(page).toContain('{ "modelValue": new CalendarDate(2022, 2, 6) }');
});

test("offers a control for a simple prop the docs do not hide", () => {
  const page = render({
    kind: "code",
    options: {
      props: { size: "xl", items: ["a"], class: "w-48", ui: { base: "x" }, icon: "i" },
      hide: ["class"],
      ignore: ["icon"],
    },
    body: "",
  });
  expect(page).toContain(
    `:controls='[{"key":"size","label":"size"},{"key":"ui.base","label":"ui.base"}]'`,
  );
});

test("shows an example in a frame when the docs do", () => {
  const page = render({
    kind: "example",
    options: { name: "input-date-example", iframe: { height: "500px;" } },
  });
  expect(page).toContain(
    '<DocsFrame name="input-date-example" :query="props" style="height: 500px;" />',
  );
});

test("fails on an example the docs do not have", () => {
  expect(() => render({ kind: "example", options: { name: "gone" } })).toThrow("gone");
});

test("shows this project's own example when the docs show none", () => {
  const page = renderPage({
    slug: "main",
    page: { description: "", sections: [] },
    findExample: () => undefined,
  });
  expect(page).toContain('<DocsFrame name="own-main-example"');
});
