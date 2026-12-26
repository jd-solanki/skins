import type { BlockSlug, Slug } from "@skins/catalog";
import type { Locator, Page } from "playwright";

export type AppName = "reference" | "skinned";

/** A CSS selector per app, for the same visible piece of the component. */
export type PartSelectors = Record<AppName, string>;

export interface StateContext {
  app: AppName;
  page: Page;
  example: Locator;
}

/** A state the pointer and keyboard sweep does not reach, such as an open menu. */
export interface CustomState {
  name: string;
  examples: readonly string[];
  enter: (context: StateContext) => Promise<void>;
}

/** Looks the two apps build in ways that cannot be compared one by one. Screenshots still are. */
export interface PixelsOnly {
  parts: readonly string[];
  properties: readonly string[];
  examples?: readonly string[];
  reason: string;
}

/** Matches differences by every field it sets. An unset field matches anything. */
export interface Gap {
  examples?: readonly string[];
  states?: readonly string[];
  parts?: readonly string[];
  properties?: readonly string[];
  /** What the skin cannot change, and why. Shown in the results. */
  reason: string;
}

export interface ParitySpec {
  /** A block page has one example, named like the block. */
  slug: Slug | BlockSlug;
  parts: Record<string, PartSelectors>;
  /** The date both apps take for today, for a page that shows it. */
  today?: string;
  /** Parts to hover, focus and press, one element at a time. */
  interactive?: readonly string[];
  states?: readonly CustomState[];
  gaps?: readonly Gap[];
  pixelsOnly?: readonly PixelsOnly[];
  /** What the skin needs beyond the app config for this component, besides the theme tokens. */
  beyondAppConfig?: readonly string[];
}

export function defineParity<const Spec extends ParitySpec>(spec: Spec): Spec {
  return spec;
}
