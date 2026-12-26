import { defineParity, type StateContext } from "../src/spec.ts";

const parts = {
  /** Triggers and links in the bar. */
  link: {
    reference: '[data-slot="navigation-menu-item"] > :is(a, button)',
    skinned: '[data-slot="list"] [data-slot="link"]',
  },
  /** The links in the bar that open nothing, and so can be hovered without waiting. */
  plainLink: {
    reference: '[data-slot="navigation-menu-item"] > a',
    skinned: '[data-slot="list"] a[data-slot="link"]',
  },
  linkIcon: {
    reference: '[data-slot="navigation-menu-item"] > a > svg',
    skinned: '[data-slot="linkLeadingIcon"]',
  },
  chevron: {
    reference: '[data-slot="navigation-menu-trigger"] > svg',
    skinned: '[data-slot="linkTrailingIcon"]',
  },
  popup: {
    reference: "[data-base-ui-portal] [data-side] > [data-open]",
    skinned: '[data-slot="viewport"]',
  },
  childLink: {
    reference: '[data-slot="navigation-menu-content"] a',
    skinned: '[data-slot="childLink"]',
  },
  childIcon: {
    reference: '[data-slot="navigation-menu-content"] a > svg',
    skinned: '[data-slot="childLinkIcon"]',
  },
  childTitle: {
    reference: '[data-slot="navigation-menu-content"] .font-medium.leading-none',
    skinned: '[data-slot="childLinkLabel"]:not(:last-child)',
  },
  childDescription: {
    reference: '[data-slot="navigation-menu-content"] .line-clamp-2',
    skinned: '[data-slot="childLinkDescription"]',
  },
};

/** The popup opens after a delay and then grows to its content. */
async function waitForPopup({ app, page }: StateContext, text?: string) {
  const content = {
    reference: '[data-slot="navigation-menu-content"][data-open]',
    skinned: '[data-slot="content"][data-state="open"]',
  };
  const open = page.locator(content[app]);
  await (text ? open.filter({ hasText: text }) : open).waitFor();
  await page.evaluate(
    (selector) =>
      new Promise<void>((resolve) => {
        let previous = "";
        let stillFrames = 0;
        const check = () => {
          const { x, y, width, height } = document.querySelector(selector)!.getBoundingClientRect();
          const box = [x, y, width, height].join(" ");
          stillFrames = box === previous && width > 0 && height > 0 ? stillFrames + 1 : 0;
          previous = box;
          if (stillFrames > 10) resolve();
          else requestAnimationFrame(check);
        };
        check();
      }),
    parts.popup[app],
  );
}

const trigger = ({ example }: StateContext, name: string) => example.getByRole("button", { name });

const menus = [
  { example: "Default", name: "Getting started", links: 3 },
  { example: "Default", name: "Components", links: 4 },
  { example: "Default", name: "With Icon", links: 3 },
  { example: "Active", name: "Issues", links: 2 },
  { example: "Align End", name: "Resources", links: 2 },
];

export default defineParity({
  slug: "navigation-menu",
  parts,
  interactive: ["plainLink"],
  states: [
    ...menus.flatMap(({ example, name, links }) => {
      const hoverTrigger = async (context: StateContext) => {
        await trigger(context, name).hover();
        await waitForPopup(context);
      };
      const focusTrigger = async (context: StateContext) => {
        // A key press first makes the browser treat the focus as keyboard focus.
        await context.page.keyboard.press("Shift");
        await trigger(context, name).focus();
      };
      return [
        { name: `hover ${name}`, examples: [example], enter: hoverTrigger },
        {
          name: `press ${name}`,
          examples: [example],
          enter: async (context: StateContext) => {
            await hoverTrigger(context);
            await context.page.mouse.down();
          },
        },
        { name: `focus ${name}`, examples: [example], enter: focusTrigger },
        {
          name: `keyboard open ${name}`,
          examples: [example],
          enter: async (context: StateContext) => {
            await focusTrigger(context);
            await context.page.keyboard.press("Enter");
            await waitForPopup(context);
          },
        },
        ...Array.from({ length: links }, (_, index) => [
          {
            name: `hover link ${index} of ${name}`,
            examples: [example],
            enter: async (context: StateContext) => {
              await hoverTrigger(context);
              await context.page.locator(parts.childLink[context.app]).nth(index).hover();
            },
          },
          {
            name: `focus link ${index} of ${name}`,
            examples: [example],
            enter: async (context: StateContext) => {
              await focusTrigger(context);
              await context.page.keyboard.press("Enter");
              await waitForPopup(context);
              await context.page.locator(parts.childLink[context.app]).nth(index).focus();
            },
          },
        ]).flat(),
      ];
    }),
    {
      name: "switch menu",
      examples: ["Default"],
      enter: async (context) => {
        await trigger(context, "Getting started").hover();
        await waitForPopup(context);
        // Step by step along the bar: Base UI ignores a pointer that jumps from trigger to trigger.
        const box = (await trigger(context, "With Icon").boundingBox())!;
        await context.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 20 });
        await waitForPopup(context, "Backlog");
      },
    },
    {
      name: "hover disabled",
      examples: ["Disabled"],
      enter: (context) => trigger(context, "Products").hover({ force: true }),
    },
  ],
  gaps: [
    {
      examples: ["Default", "Active"],
      states: ["Icon", "Issues", "menu"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Two pixels on the edge of the alert icon. Nuxt UI draws an icon as a CSS mask and shadcn/ui as an SVG, which the browser smooths differently.",
    },
    {
      examples: ["Align End"],
      parts: ["screenshot"],
      properties: ["pixels"],
      reason:
        "Letters half a pixel to the side. Reka UI rounds the popup's distance to the bar, so a bar that starts between two pixels takes the popup with it. shadcn/ui's popup always starts on a whole pixel.",
    },
    {
      examples: ["Disabled"],
      parts: ["link", "chevron"],
      properties: ["opacity", "background"],
      reason:
        "shadcn/ui's disabled trigger looks enabled: Base UI marks it with `aria-disabled` and the component only styles `:disabled`. The skin keeps the faded look shadcn/ui's classes ask for, because a disabled item has to look disabled.",
    },
  ],
});
