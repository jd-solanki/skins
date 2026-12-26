import type { Page } from "playwright";

import type { AppName, PartSelectors } from "./spec.ts";

/** What one element looks like: resolved values, so two ways to write a style compare equal. */
export type ElementLook = Record<string, string | number>;
export type Snapshot = Record<string, ElementLook[]>;

export function takeSnapshot(
  page: Page,
  app: AppName,
  parts: Record<string, PartSelectors>,
): Promise<Snapshot> {
  const selectors = Object.fromEntries(
    Object.entries(parts).map(([name, selector]) => [name, selector[app]]),
  );
  return page.evaluate(readLooks, selectors);
}

/** Runs inside the page, so it cannot reach anything outside its own body. */
function readLooks(selectors: Record<string, string>): Record<string, ElementLook[]> {
  type Look = Record<string, string | number>;

  const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  const paint = (color: string, backdrop: string) => {
    context.fillStyle = backdrop;
    context.fillRect(0, 0, 1, 1);
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    return context.getImageData(0, 0, 1, 1).data.slice(0, 3).join(" ");
  };
  // Painted on white and on black: together they also tell the alpha apart.
  const resolveColor = (color: string) => `[${paint(color, "#fff")} / ${paint(color, "#000")}]`;
  const transparent = resolveColor("transparent");
  const colorPattern =
    /(?:rgba?|hsla?|oklch|oklab|lab|lch|color|color-mix)\((?:[^()]|\([^()]*\))*\)/g;

  const resolveShadow = (shadow: string) => {
    if (shadow === "none") return "none";
    const layers = shadow.split(/,(?![^(]*\))/).flatMap((layer) => {
      const color = layer.match(colorPattern)?.[0] ?? "#000";
      const geometry = layer.replace(color, "").trim();
      const invisible =
        resolveColor(color) === transparent || !/[1-9]/.test(geometry.replace("inset", ""));
      return invisible ? [] : [`${geometry} ${resolveColor(color)}`];
    });
    return layers.join(", ") || "none";
  };

  const round = (value: number) => Math.round(value * 100) / 100;

  // Clipped to one pixel or to nothing, by itself or by an ancestor. The text inside still has its full size.
  const isScreenReaderOnly = (element: Element | null): boolean => {
    if (!element) return false;
    const rect = element.getBoundingClientRect();
    const { overflow, clipPath } = getComputedStyle(element);
    const isClipped =
      clipPath === "inset(50%)" || (rect.width <= 1 && rect.height <= 1 && overflow === "hidden");
    return isClipped || isScreenReaderOnly(element.parentElement);
  };

  const textBox = (element: Element) => {
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    let box: { left: number; top: number; right: number; bottom: number } | undefined;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.textContent?.trim() || isScreenReaderOnly(node.parentElement!)) continue;
      // Word by word: a space at the end of a line takes room that nobody sees.
      for (const word of node.textContent.matchAll(/\S+/g)) {
        const range = document.createRange();
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const rect = range.getBoundingClientRect();
        if (rect.width === 0 || rect.height <= 1) continue;
        box = {
          left: Math.min(box?.left ?? Infinity, rect.left),
          top: Math.min(box?.top ?? Infinity, rect.top),
          right: Math.max(box?.right ?? -Infinity, rect.right),
          bottom: Math.max(box?.bottom ?? -Infinity, rect.bottom),
        };
      }
    }
    return box;
  };

  const effectiveOpacity = (element: Element) => {
    let opacity = 1;
    for (let node: Element | null = element; node; node = node.parentElement) {
      opacity *= Number(getComputedStyle(node).opacity);
    }
    return round(opacity);
  };

  const readLook = (element: Element): Look => {
    const rect = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    const look: Look = {
      x: round(rect.x),
      y: round(rect.y),
      width: round(rect.width),
      height: round(rect.height),
      opacity: effectiveOpacity(element),
    };

    // An SVG that paints its own background is a shape, such as the arrow of a tooltip.
    const isShape = element.matches("svg") && resolveColor(style.backgroundColor) !== transparent;
    if (element.matches("svg, .iconify") && !isShape) {
      look.color = resolveColor(style.color);
      return look;
    }

    look.background = resolveColor(style.backgroundColor);
    look.backgroundImage = style.backgroundImage;
    look.backdropFilter = style.backdropFilter;
    look.shadow = resolveShadow(style.boxShadow);
    look.outline =
      style.outlineStyle === "none" || parseFloat(style.outlineWidth) === 0
        ? "none"
        : `${style.outlineWidth} ${style.outlineStyle} ${style.outlineOffset} ${resolveColor(style.outlineColor)}`;

    for (const side of ["top", "right", "bottom", "left"]) {
      const width = parseFloat(style.getPropertyValue(`border-${side}-width`));
      const color = resolveColor(style.getPropertyValue(`border-${side}-color`));
      const visible = width > 0 && color !== transparent;
      look[`border-${side}`] = visible
        ? `${width}px ${style.getPropertyValue(`border-${side}-style`)} ${color}`
        : "none";
    }
    const longestRadius = Math.min(rect.width, rect.height) / 2;
    for (const corner of ["top-left", "top-right", "bottom-right", "bottom-left"]) {
      const radius = style.getPropertyValue(`border-${corner}-radius`);
      const pixels = radius.includes("%") ? longestRadius : parseFloat(radius);
      look[`radius-${corner}`] = round(Math.min(pixels, longestRadius));
    }

    const isField = element.matches("input, textarea");
    const text = textBox(element);
    if (text) {
      look.textX = round(text.left);
      look.textY = round(text.top);
      look.textWidth = round(text.right - text.left);
      look.textHeight = round(text.bottom - text.top);
    }
    if (isField) {
      const placeholder = getComputedStyle(element, "::placeholder");
      look.placeholderColor = resolveColor(placeholder.color);
      look.contentX = round(
        rect.x + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft),
      );
    }
    if (text || isField) {
      look.color = resolveColor(style.color);
      look.fontFamily = style.fontFamily.split(",")[0]!.replaceAll('"', "");
      look.fontSize = style.fontSize;
      look.fontWeight = style.fontWeight;
      look.lineHeight = style.lineHeight;
      look.letterSpacing = style.letterSpacing;
      look.textDecoration = style.textDecorationLine;
    }
    return look;
  };

  const isVisible = (element: Element) => {
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && getComputedStyle(element).visibility !== "hidden";
  };

  return Object.fromEntries(
    Object.entries(selectors).map(([part, selector]) => [
      part,
      [...document.querySelectorAll(selector)].filter(isVisible).map(readLook),
    ]),
  );
}
