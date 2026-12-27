import { ui as shadcn } from "@jd-solanki/skins/shadcn/ui";
import type { AppConfigInput } from "nuxt/schema";

interface Look {
  /** Also the value of `data-skin`, which picks the skin's theme CSS. */
  value: string;
  label: string;
  /** What the skin adds to Nuxt UI's app config. */
  ui: NonNullable<AppConfigInput["ui"]>;
}

/** To add a skin, list it here and import its theme CSS in `main.css`. */
export const looks = [
  { value: "default", label: "Nuxt UI", ui: {} },
  { value: "shadcn", label: "shadcn/ui", ui: shadcn },
] as const satisfies readonly Look[];

export type LookValue = (typeof looks)[number]["value"];

export const isLook = (value: unknown): value is LookValue =>
  looks.some((look) => look.value === value);
