import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { blocks } from "@skins/catalog";
import type { Browser, BrowserContext, Locator, Page, Request } from "playwright";
import { PNG } from "pngjs";

import { compareSnapshots, type Difference, findGap } from "./compare.ts";
import { comparePixels, type PixelBox } from "./pixels.ts";
import type { SkinMode } from "./modes.ts";
import { waitUntilReady } from "./servers.ts";
import { type Snapshot, takeSnapshot } from "./snapshot.ts";
import type { AppName, ParitySpec } from "./spec.ts";

const colorSchemes = ["light", "dark"] as const;
type ColorScheme = (typeof colorSchemes)[number];

interface Capture {
  example: string;
  state: string;
  snapshot: Snapshot;
  screenshot: Buffer;
  icons: PixelBox[];
}

export interface ExampleList {
  compared: string[];
  noCounterpart: Record<string, string>;
}

const screenshotRoot = fileURLToPath(new URL("../.parity/", import.meta.url));

const isBlock = (slug: string) => blocks.some((block) => block.slug === slug);
const pagePath = (slug: string) => `${isBlock(slug) ? "/blocks" : "/components"}/${slug}`;

export async function listExamples(browser: Browser, url: string, slug: string) {
  const context = await browser.newContext();
  await replaceRemoteImages(context);
  const page = await context.newPage();
  await openPage(page, `${url}${pagePath(slug)}`);
  const examples = await page.locator("[data-example]").evaluateAll((elements) =>
    elements.map((element) => ({
      name: element.getAttribute("data-example")!,
      reason: element.getAttribute("data-no-counterpart"),
    })),
  );
  await context.close();
  return {
    compared: examples.filter(({ reason }) => reason === null).map(({ name }) => name),
    noCounterpart: Object.fromEntries(
      examples.flatMap(({ name, reason }) => (reason === null ? [] : [[name, reason]])),
    ),
  } satisfies ExampleList;
}

const PAGES_PER_SCHEME = 4;

/** Captures every example of a component page in every state, light and dark. */
export async function captureApp(
  browser: Browser,
  url: string,
  app: AppName,
  spec: ParitySpec,
  examples: readonly string[],
  query: Record<string, string> = {},
): Promise<Capture[]> {
  const captures = await Promise.all(
    colorSchemes.map(async (scheme) => {
      const context = await browser.newContext({
        viewport: isBlock(spec.slug) ? { width: 1280, height: 800 } : { width: 1024, height: 768 },
        colorScheme: scheme,
        reducedMotion: "reduce",
      });
      await replaceRemoteImages(context);
      if (spec.today) await setToday(context, spec.today);
      const queue = [...examples];
      const drainQueue = async () => {
        const page = await context.newPage();
        const pageCaptures: Capture[] = [];
        for (let example = queue.shift(); example !== undefined; example = queue.shift()) {
          pageCaptures.push(
            ...(await captureExample(page, url, app, spec, example, scheme, query)),
          );
        }
        return pageCaptures;
      };
      const perPage = await Promise.all(Array.from({ length: PAGES_PER_SCHEME }, drainQueue));
      await context.close();
      return perPage.flat();
    }),
  );
  // The pages finish in any order. The results keep the order of the examples.
  return captures
    .flat()
    .sort((left, right) => examples.indexOf(left.example) - examples.indexOf(right.example));
}

async function captureExample(
  page: Page,
  url: string,
  app: AppName,
  spec: ParitySpec,
  name: string,
  scheme: ColorScheme,
  modeQuery: Record<string, string>,
): Promise<Capture[]> {
  const captures: Capture[] = [];
  const open = async () => {
    const query = new URLSearchParams({ example: name, ...modeQuery });
    await openPage(page, `${url}${pagePath(spec.slug)}?${query}`);
    return page.locator("[data-example]");
  };
  const capture = async (state: string) => {
    captures.push({
      example: name,
      state: `${scheme} ${state}`,
      snapshot: await takeSnapshot(page, app, spec.parts),
      screenshot: await page.screenshot({ animations: "disabled" }),
      icons: await page.evaluate(readIconBoxes),
    });
  };

  await open();
  const brokenClass = page.locator('[class*="[object Object]"]');
  if ((await brokenClass.count()) > 0) {
    throw new Error(`${app}: "${name}" has a skin class of the wrong shape for its slot`);
  }
  await capture("rest");
  for (const part of spec.interactive ?? []) {
    // From the page, like the snapshots: inside the example, a selector that names it finds nothing.
    await sweepPart(page, page.locator(spec.parts[part]![app]), part, capture);
  }
  for (const state of spec.states ?? []) {
    if (!state.examples.includes(name)) continue;
    const freshExample = await open();
    try {
      await state.enter({ app, page, example: freshExample });
    } catch (cause) {
      throw new Error(`${app}: could not enter "${state.name}" in "${name}"`, { cause });
    }
    await settle(page);
    await capture(state.name);
  }
  return captures;
}

async function sweepPart(
  page: Page,
  elements: Locator,
  part: string,
  capture: (state: string) => Promise<void>,
) {
  for (const [index, element] of (await elements.all()).entries()) {
    const box = await element.boundingBox();
    if (!box) continue;
    const label = `${part} ${index}`;

    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await settle(page);
    await capture(`hover ${label}`);
    await page.mouse.down();
    await settle(page);
    await capture(`press ${label}`);
    // Released elsewhere, so the press never becomes a click.
    await page.mouse.move(0, 0);
    await page.mouse.up();
    // Dragging away selects text, which would show in every later capture.
    await page.evaluate(() => getSelection()?.removeAllRanges());

    // A key press first makes the browser treat the focus as keyboard focus.
    await page.keyboard.press("Shift");
    const focused = await element.evaluate((node: HTMLElement) => {
      node.focus();
      return document.activeElement === node;
    });
    if (focused) {
      await settle(page);
      await capture(`focus ${label}`);
    }
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await settle(page);
  }
}

/** Moves the clock, which keeps running: Vue drops an event that is not newer than its listener. */
function setToday(context: BrowserContext, date: string) {
  return context.addInitScript((noon) => {
    const RealDate = Date;
    const offset = new RealDate(noon).getTime() - RealDate.now();
    const now = () => RealDate.now() + offset;
    globalThis.Date = new Proxy(RealDate, {
      construct: (target, args) =>
        args.length > 0 ? Reflect.construct(target, args) : new target(now()),
      get: (target, key) => (key === "now" ? now : Reflect.get(target, key)),
    });
  }, `${date}T12:00:00`);
}

/** The docs examples show photos from other sites, which a measurement must not depend on. */
async function replaceRemoteImages(context: BrowserContext) {
  const isRemote = (url: URL) => url.protocol.startsWith("http") && url.hostname !== "localhost";
  await context.route(isRemote, (route) =>
    route.request().resourceType() === "image"
      ? route.fulfill({
          contentType: "image/svg+xml",
          body: '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="#7c9cbf"/></svg>',
        })
      : route.abort(),
  );
}

function readIconBoxes(): PixelBox[] {
  return [...document.querySelectorAll("svg, .iconify")]
    .map((icon) => icon.getBoundingClientRect())
    .filter(({ width, height }) => width > 0 && width <= 48 && height > 0 && height <= 48)
    .map(({ left, top, right, bottom }) => ({ left, top, right, bottom }));
}

async function openPage(page: Page, url: string) {
  const imagesLoaded = trackImages(page);
  try {
    await page.goto(url);
  } catch {
    await waitUntilReady(new URL(url).origin);
    await page.goto(url);
  }
  await page.waitForSelector("[data-example]");
  await page.waitForFunction(isHydrated);
  // Nuxt UI tells the browser about dark mode. shadcn/ui leaves that to the app, and the Vite
  // template does not do it, so both get it here: it is not part of either library's look.
  await page.addStyleTag({ content: ".dark { color-scheme: dark; }" });
  await page.addStyleTag({
    content:
      "*, *::before, *::after { transition: none !important; animation-duration: 0s !important; animation-delay: 0s !important; }",
  });
  await page.evaluate(() => document.fonts.ready);
  await page.mouse.move(0, 0);
  await settle(page);
  await imagesLoaded();
}

/** shadcn/ui's avatar loads its photo outside the page, and shows initials until it has it. */
function trackImages(page: Page) {
  const loading = new Set<Request>();
  const start = (request: Request) => {
    if (request.resourceType() === "image") loading.add(request);
  };
  const finish = (request: Request) => loading.delete(request);
  page.on("request", start).on("requestfinished", finish).on("requestfailed", finish);
  return async () => {
    while (loading.size > 0) await settle(page);
    await settle(page);
    page.off("request", start).off("requestfinished", finish).off("requestfailed", finish);
  };
}

/** The skinned app arrives rendered, before its components can react. */
function isHydrated() {
  const nuxt = (window as { useNuxtApp?: () => { isHydrating?: boolean } }).useNuxtApp;
  const isNuxtPage = document.getElementById("__nuxt") !== null;
  return !isNuxtPage || nuxt?.().isHydrating === false;
}

/** A popup can show the first character of a font file that has not loaded yet. */
function settle(page: Page) {
  return page.evaluate(async () => {
    const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));
    await nextFrame();
    await document.fonts.ready;
    await nextFrame();
  });
}

export async function compareCaptures(
  spec: ParitySpec,
  mode: SkinMode,
  reference: Capture[],
  skinned: Capture[],
): Promise<{ checks: number; differences: Difference[] }> {
  let checks = 0;
  const key = ({ example, state }: Capture) => `${example} | ${state}`;
  const skinnedByKey = new Map(skinned.map((capture) => [key(capture), capture]));
  const referenceKeys = new Set(reference.map(key));

  const missingInReference = skinned
    .filter((capture) => !referenceKeys.has(key(capture)))
    .map((capture) => missingState(capture, "missing", "present"));

  const compared = await Promise.all(
    reference.map(async (capture) => {
      const counterpart = skinnedByKey.get(key(capture));
      if (!counterpart) return [missingState(capture, "present", "missing")];

      const { example, state } = capture;
      const looks = compareSnapshots(capture.snapshot, counterpart.snapshot);
      const lookDifferences = looks.differences.map((look) => ({ example, state, ...look }));
      const comparable = lookDifferences.filter((look) => !findGap(spec.pixelsOnly ?? [], look));
      checks += looks.checks - (lookDifferences.length - comparable.length);
      const pixels = await compareScreenshots(spec.slug, mode, capture, counterpart);
      return [...comparable, ...pixels.map((pixel) => ({ example, state, ...pixel }))];
    }),
  );
  return { checks, differences: [...missingInReference, ...compared.flat()] };
}

/** A selector that finds nothing compares nothing, and would pass as a match. */
export function findIdleParts(spec: ParitySpec, app: AppName, captures: readonly Capture[]) {
  const neverFound = Object.keys(spec.parts).filter((part) =>
    captures.every(({ snapshot }) => snapshot[part]?.length === 0),
  );
  const neverSwept = (spec.interactive ?? []).filter((part) =>
    captures.every(({ state }) => !state.includes(` hover ${part} `)),
  );
  return [
    ...neverFound.map((part) => `${app}: "${part}" matches no element`),
    ...neverSwept.map((part) => `${app}: "${part}" is interactive, but no example holds one`),
  ];
}

function missingState({ example, state }: Capture, reference: string, skinned: string) {
  return { example, state, part: "example", property: "state", reference, skinned };
}

async function compareScreenshots(
  slug: string,
  mode: SkinMode,
  reference: Capture,
  skinned: Capture,
) {
  if (reference.screenshot.equals(skinned.screenshot)) return [];
  const { count, diff } = comparePixels(
    PNG.sync.read(reference.screenshot),
    PNG.sync.read(skinned.screenshot),
    reference.icons,
  );
  if (count === 0) return [];

  const folder = `${screenshotRoot}${slug}/${mode}/`;
  const file = `${reference.example} ${reference.state}`.replaceAll(/[^a-zA-Z0-9]+/g, "-");
  await mkdir(folder, { recursive: true });
  await Promise.all([
    writeFile(`${folder}${file}.reference.png`, reference.screenshot),
    writeFile(`${folder}${file}.skinned.png`, skinned.screenshot),
    writeFile(`${folder}${file}.diff.png`, PNG.sync.write(diff)),
  ]);
  return [{ part: "screenshot", property: "pixels", reference: 0, skinned: count }];
}
