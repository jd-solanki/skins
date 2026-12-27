import { expect, test } from "vite-plus/test";
import { parsePage } from "../src/parse.ts";

const page = (content: string) =>
  parsePage(`---\ndescription: A button.\ncategory: element\n---\n${content}`);

test("puts each demo under the heading it stands in", () => {
  const { sections } = page(
    [
      "## Usage",
      "::component-code",
      "---",
      "props:",
      "  size: xl",
      "---",
      "Button",
      "::",
      '### With a `Form` :badge{label="Soon"}',
      '::component-example{name="button-form-example"}',
      "::",
    ].join("\n"),
  );
  expect(sections).toEqual([
    {
      title: "Usage",
      demos: [{ kind: "code", options: { props: { size: "xl" } }, body: "Button" }],
    },
    {
      title: "With a Form",
      demos: [{ kind: "example", options: { name: "button-form-example" } }],
    },
  ]);
});

test("reads a block without content", () => {
  const { sections } = page(':component-code{prefix="color-mode"}\n\nMore text');
  expect(sections[0]?.demos).toEqual([{ kind: "code", options: {}, body: "" }]);
});

test("keeps the component inside a preview whole", () => {
  const { sections } = page(
    "::code-preview\n\n::u-empty\n---\ntitle: None\n---\n::\n\n::\n\n::tip\nText\n::",
  );
  expect(sections[0]?.demos).toEqual([
    { kind: "markup", body: "::u-empty\n---\ntitle: None\n---\n::" },
  ]);
});

test("ignores code samples and helper files that only show code", () => {
  const { sections } = page(
    "```mdc\n::component-code\n::\n```\n::component-example\n---\nname: helper\npreview: false\n---\n::",
  );
  expect(sections).toEqual([]);
});
