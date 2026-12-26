import { defineParity, type StateContext } from "../src/spec.ts";

const handles = { reference: '[data-slot="resizable-handle"]', skinned: '[data-slot="handle"]' };

function drag(by: { x: number; y: number }) {
  return async ({ app, page }: StateContext) => {
    const box = (await page.locator(handles[app]).first().boundingBox())!;
    const from = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    await page.mouse.move(from.x, from.y);
    await page.mouse.down();
    await page.mouse.move(from.x + by.x, from.y + by.y, { steps: 5 });
  };
}

export default defineParity({
  slug: "resizable",
  parts: {
    group: { reference: '[data-slot="resizable-panel-group"]', skinned: '[data-slot="root"]' },
    panel: { reference: '[data-slot="resizable-panel"]', skinned: '[data-slot="panel"]' },
    handle: handles,
    grip: {
      reference: '[data-slot="resizable-handle"] > div',
      skinned: '[data-slot="handle"] > *',
    },
    text: {
      reference: '[data-slot="resizable-panel"] span',
      skinned: '[data-slot="panel"] span.font-semibold',
    },
  },
  interactive: ["handle"],
  states: [
    { name: "dragged", examples: ["Demo", "Handle"], enter: drag({ x: 60, y: 0 }) },
    { name: "dragged", examples: ["Vertical"], enter: drag({ x: 0, y: 40 }) },
    { name: "dragged", examples: ["Disabled"], enter: drag({ x: 60, y: 0 }) },
  ],
  gaps: [
    {
      states: ["dragged"],
      parts: ["group", "panel", "handle", "grip"],
      properties: ["x", "y", "width", "height"],
      reason:
        "Under a pixel. Reka UI's script counts a drag as a share of the group with its border and handle, but moves the panels by that share of the space without them. So the handle falls behind the pointer by 1px in 100.",
    },
  ],
});
