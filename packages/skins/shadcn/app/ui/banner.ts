import type { SkinConfig } from "../../types";

export const banner = {
  slots: {
    // An outline button lets what is behind it through in dark mode, and a banner is as light there
    // as the text of the button.
    actions: "dark:[&>.border-border]:bg-background",
  },
} satisfies SkinConfig["banner"];
