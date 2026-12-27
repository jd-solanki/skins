<!-- Generated from Nuxt UI. Do not edit: run `vp run sync-nuxt-ui`. -->
<script setup lang="ts">
import NavigationMenuBottomTabBarExample from "~/docs/examples/navigation-menu/NavigationMenuBottomTabBarExample.vue";
import NavigationMenuCollapsedLabelExample from "~/docs/examples/navigation-menu/NavigationMenuCollapsedLabelExample.vue";
import NavigationMenuContentSlotExample from "~/docs/examples/navigation-menu/NavigationMenuContentSlotExample.vue";
import NavigationMenuCustomSlotExample from "~/docs/examples/navigation-menu/NavigationMenuCustomSlotExample.vue";
import NavigationMenuModelValueExample from "~/docs/examples/navigation-menu/NavigationMenuModelValueExample.vue";
import NavigationMenuTrailingSlotExample from "~/docs/examples/navigation-menu/NavigationMenuTrailingSlotExample.vue";
const demo1 = {
  items: [
    {
      label: "Guide",
      icon: "i-lucide-book-open",
      to: "/docs/getting-started",
      children: [
        {
          label: "Introduction",
          description: "Fully styled and customizable components for Nuxt.",
          icon: "i-lucide-house",
        },
        {
          label: "Installation",
          description: "Learn how to install and configure Nuxt UI in your application.",
          icon: "i-lucide-cloud-download",
        },
        {
          label: "Icons",
          icon: "i-lucide-smile",
          description: "You have nothing to do, @nuxt/icon will handle it automatically.",
        },
        {
          label: "Colors",
          icon: "i-lucide-swatch-book",
          description: "Choose a primary and a neutral color from your Tailwind CSS theme.",
        },
        {
          label: "Theme",
          icon: "i-lucide-cog",
          description:
            "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
        },
      ],
    },
    {
      label: "Composables",
      icon: "i-lucide-database",
      to: "/docs/composables",
      children: [
        {
          label: "defineShortcuts",
          icon: "i-lucide-file-text",
          description: "Define shortcuts for your application.",
          to: "/docs/composables/define-shortcuts",
        },
        {
          label: "useOverlay",
          icon: "i-lucide-file-text",
          description: "Display a modal/slideover within your application.",
          to: "/docs/composables/use-overlay",
        },
        {
          label: "useToast",
          icon: "i-lucide-file-text",
          description: "Display a toast within your application.",
          to: "/docs/composables/use-toast",
        },
      ],
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      to: "/docs/components",
      active: true,
      children: [
        {
          label: "Link",
          icon: "i-lucide-file-text",
          description: "Use NuxtLink with superpowers.",
          to: "/docs/components/link",
        },
        {
          label: "Modal",
          icon: "i-lucide-file-text",
          description: "Display a modal within your application.",
          to: "/docs/components/modal",
        },
        {
          label: "NavigationMenu",
          icon: "i-lucide-file-text",
          description: "Display a list of links.",
          to: "/docs/components/navigation-menu",
        },
        {
          label: "Pagination",
          icon: "i-lucide-file-text",
          description: "Display a list of pages.",
          to: "/docs/components/pagination",
        },
        {
          label: "Popover",
          icon: "i-lucide-file-text",
          description: "Display a non-modal dialog that floats around a trigger element.",
          to: "/docs/components/popover",
        },
        {
          label: "Progress",
          icon: "i-lucide-file-text",
          description: "Show a horizontal bar to indicate task progression.",
          to: "/docs/components/progress",
        },
      ],
    },
    {
      label: "GitHub",
      icon: "i-simple-icons-github",
      badge: "6k",
      to: "https://github.com/nuxt/ui",
      target: "_blank",
    },
    { label: "Help", icon: "i-lucide-circle-help", disabled: true },
  ],
  class: "w-full justify-center",
};
const demo2 = {
  items: [
    {
      label: "Guide",
      icon: "i-lucide-book-open",
      to: "/docs/getting-started",
      children: [
        {
          label: "Introduction",
          description: "Fully styled and customizable components for Nuxt.",
          icon: "i-lucide-house",
        },
        {
          label: "Installation",
          description: "Learn how to install and configure Nuxt UI in your application.",
          icon: "i-lucide-cloud-download",
        },
        {
          label: "Icons",
          icon: "i-lucide-smile",
          description: "You have nothing to do, @nuxt/icon will handle it automatically.",
        },
        {
          label: "Colors",
          icon: "i-lucide-swatch-book",
          description: "Choose a primary and a neutral color from your Tailwind CSS theme.",
        },
        {
          label: "Theme",
          icon: "i-lucide-cog",
          description:
            "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
        },
      ],
    },
    {
      label: "Composables",
      icon: "i-lucide-database",
      to: "/docs/composables",
      children: [
        {
          label: "defineShortcuts",
          icon: "i-lucide-file-text",
          description: "Define shortcuts for your application.",
          to: "/docs/composables/define-shortcuts",
        },
        {
          label: "useOverlay",
          icon: "i-lucide-file-text",
          description: "Display a modal/slideover within your application.",
          to: "/docs/composables/use-overlay",
        },
        {
          label: "useToast",
          icon: "i-lucide-file-text",
          description: "Display a toast within your application.",
          to: "/docs/composables/use-toast",
        },
      ],
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      to: "/docs/components",
      active: true,
      children: [
        {
          label: "Link",
          icon: "i-lucide-file-text",
          description: "Use NuxtLink with superpowers.",
          to: "/docs/components/link",
        },
        {
          label: "Modal",
          icon: "i-lucide-file-text",
          description: "Display a modal within your application.",
          to: "/docs/components/modal",
        },
        {
          label: "NavigationMenu",
          icon: "i-lucide-file-text",
          description: "Display a list of links.",
          to: "/docs/components/navigation-menu",
        },
        {
          label: "Pagination",
          icon: "i-lucide-file-text",
          description: "Display a list of pages.",
          to: "/docs/components/pagination",
        },
        {
          label: "Popover",
          icon: "i-lucide-file-text",
          description: "Display a non-modal dialog that floats around a trigger element.",
          to: "/docs/components/popover",
        },
        {
          label: "Progress",
          icon: "i-lucide-file-text",
          description: "Show a horizontal bar to indicate task progression.",
          to: "/docs/components/progress",
        },
      ],
    },
    {
      label: "GitHub",
      icon: "i-simple-icons-github",
      badge: "6k",
      to: "https://github.com/nuxt/ui",
      target: "_blank",
    },
    { label: "Help", icon: "i-lucide-circle-help", disabled: true },
  ],
  class: "w-full justify-center",
};
const demo3 = {
  orientation: "vertical",
  items: [
    [
      { label: "Links", type: "label" },
      {
        label: "Guide",
        icon: "i-lucide-book-open",
        children: [
          {
            label: "Introduction",
            description: "Fully styled and customizable components for Nuxt.",
            icon: "i-lucide-house",
          },
          {
            label: "Installation",
            description: "Learn how to install and configure Nuxt UI in your application.",
            icon: "i-lucide-cloud-download",
          },
          {
            label: "Icons",
            icon: "i-lucide-smile",
            description: "You have nothing to do, @nuxt/icon will handle it automatically.",
          },
          {
            label: "Colors",
            icon: "i-lucide-swatch-book",
            description: "Choose a primary and a neutral color from your Tailwind CSS theme.",
          },
          {
            label: "Theme",
            icon: "i-lucide-cog",
            description:
              "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
          },
        ],
      },
      {
        label: "Composables",
        icon: "i-lucide-database",
        children: [
          {
            label: "defineShortcuts",
            icon: "i-lucide-file-text",
            description: "Define shortcuts for your application.",
            to: "/docs/composables/define-shortcuts",
          },
          {
            label: "useOverlay",
            icon: "i-lucide-file-text",
            description: "Display a modal/slideover within your application.",
            to: "/docs/composables/use-overlay",
          },
          {
            label: "useToast",
            icon: "i-lucide-file-text",
            description: "Display a toast within your application.",
            to: "/docs/composables/use-toast",
          },
        ],
      },
      {
        label: "Components",
        icon: "i-lucide-box",
        to: "/docs/components",
        type: "trigger",
        active: true,
        defaultOpen: true,
        children: [
          {
            label: "Link",
            icon: "i-lucide-file-text",
            description: "Use NuxtLink with superpowers.",
            to: "/docs/components/link",
          },
          {
            label: "Modal",
            icon: "i-lucide-file-text",
            description: "Display a modal within your application.",
            to: "/docs/components/modal",
          },
          {
            label: "NavigationMenu",
            icon: "i-lucide-file-text",
            description: "Display a list of links.",
            to: "/docs/components/navigation-menu",
          },
          {
            label: "Pagination",
            icon: "i-lucide-file-text",
            description: "Display a list of pages.",
            to: "/docs/components/pagination",
          },
          {
            label: "Popover",
            icon: "i-lucide-file-text",
            description: "Display a non-modal dialog that floats around a trigger element.",
            to: "/docs/components/popover",
          },
          {
            label: "Progress",
            icon: "i-lucide-file-text",
            description: "Show a horizontal bar to indicate task progression.",
            to: "/docs/components/progress",
          },
        ],
      },
    ],
    [
      {
        label: "GitHub",
        icon: "i-simple-icons-github",
        badge: "6k",
        to: "https://github.com/nuxt/ui",
        target: "_blank",
      },
      { label: "Help", icon: "i-lucide-circle-help", disabled: true },
    ],
  ],
  class: "data-[orientation=vertical]:w-48",
};
const demo4 = {
  collapsed: true,
  tooltip: false,
  popover: false,
  orientation: "vertical",
  items: [
    [
      { label: "Links", type: "label" },
      {
        label: "Guide",
        icon: "i-lucide-book-open",
        children: [
          {
            label: "Introduction",
            description: "Fully styled and customizable components for Nuxt.",
            icon: "i-lucide-house",
          },
          {
            label: "Installation",
            description: "Learn how to install and configure Nuxt UI in your application.",
            icon: "i-lucide-cloud-download",
          },
          {
            label: "Icons",
            icon: "i-lucide-smile",
            description: "You have nothing to do, @nuxt/icon will handle it automatically.",
          },
          {
            label: "Colors",
            icon: "i-lucide-swatch-book",
            description: "Choose a primary and a neutral color from your Tailwind CSS theme.",
          },
          {
            label: "Theme",
            icon: "i-lucide-cog",
            description:
              "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
          },
        ],
      },
      {
        label: "Composables",
        icon: "i-lucide-database",
        children: [
          {
            label: "defineShortcuts",
            icon: "i-lucide-file-text",
            description: "Define shortcuts for your application.",
            to: "/docs/composables/define-shortcuts",
          },
          {
            label: "useOverlay",
            icon: "i-lucide-file-text",
            description: "Display a modal/slideover within your application.",
            to: "/docs/composables/use-overlay",
          },
          {
            label: "useToast",
            icon: "i-lucide-file-text",
            description: "Display a toast within your application.",
            to: "/docs/composables/use-toast",
          },
        ],
      },
      {
        label: "Components",
        icon: "i-lucide-box",
        to: "/docs/components",
        active: true,
        children: [
          {
            label: "Link",
            icon: "i-lucide-file-text",
            description: "Use NuxtLink with superpowers.",
            to: "/docs/components/link",
          },
          {
            label: "Modal",
            icon: "i-lucide-file-text",
            description: "Display a modal within your application.",
            to: "/docs/components/modal",
          },
          {
            label: "NavigationMenu",
            icon: "i-lucide-file-text",
            description: "Display a list of links.",
            to: "/docs/components/navigation-menu",
          },
          {
            label: "Pagination",
            icon: "i-lucide-file-text",
            description: "Display a list of pages.",
            to: "/docs/components/pagination",
          },
          {
            label: "Popover",
            icon: "i-lucide-file-text",
            description: "Display a non-modal dialog that floats around a trigger element.",
            to: "/docs/components/popover",
          },
          {
            label: "Progress",
            icon: "i-lucide-file-text",
            description: "Show a horizontal bar to indicate task progression.",
            to: "/docs/components/progress",
          },
        ],
      },
    ],
    [
      {
        label: "GitHub",
        icon: "i-simple-icons-github",
        badge: "6k",
        to: "https://github.com/nuxt/ui",
        target: "_blank",
      },
      { label: "Help", icon: "i-lucide-circle-help", disabled: true },
    ],
  ],
};
const demo5 = {
  highlight: true,
  highlightColor: "primary",
  orientation: "horizontal",
  items: [
    [
      {
        label: "Guide",
        icon: "i-lucide-book-open",
        children: [
          {
            label: "Introduction",
            description: "Fully styled and customizable components for Nuxt.",
            icon: "i-lucide-house",
          },
          {
            label: "Installation",
            description: "Learn how to install and configure Nuxt UI in your application.",
            icon: "i-lucide-cloud-download",
          },
          {
            label: "Icons",
            icon: "i-lucide-smile",
            description: "You have nothing to do, @nuxt/icon will handle it automatically.",
          },
          {
            label: "Colors",
            icon: "i-lucide-swatch-book",
            description: "Choose a primary and a neutral color from your Tailwind CSS theme.",
          },
          {
            label: "Theme",
            icon: "i-lucide-cog",
            description:
              "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
          },
        ],
      },
      {
        label: "Composables",
        icon: "i-lucide-database",
        children: [
          {
            label: "defineShortcuts",
            icon: "i-lucide-file-text",
            description: "Define shortcuts for your application.",
            to: "/docs/composables/define-shortcuts",
          },
          {
            label: "useOverlay",
            icon: "i-lucide-file-text",
            description: "Display a modal/slideover within your application.",
            to: "/docs/composables/use-overlay",
          },
          {
            label: "useToast",
            icon: "i-lucide-file-text",
            description: "Display a toast within your application.",
            to: "/docs/composables/use-toast",
          },
        ],
      },
      {
        label: "Components",
        icon: "i-lucide-box",
        to: "/docs/components",
        active: true,
        defaultOpen: true,
        children: [
          {
            label: "Link",
            icon: "i-lucide-file-text",
            description: "Use NuxtLink with superpowers.",
            to: "/docs/components/link",
          },
          {
            label: "Modal",
            icon: "i-lucide-file-text",
            description: "Display a modal within your application.",
            to: "/docs/components/modal",
          },
          {
            label: "NavigationMenu",
            icon: "i-lucide-file-text",
            description: "Display a list of links.",
            to: "/docs/components/navigation-menu",
          },
          {
            label: "Pagination",
            icon: "i-lucide-file-text",
            description: "Display a list of pages.",
            to: "/docs/components/pagination",
          },
          {
            label: "Popover",
            icon: "i-lucide-file-text",
            description: "Display a non-modal dialog that floats around a trigger element.",
            to: "/docs/components/popover",
          },
          {
            label: "Progress",
            icon: "i-lucide-file-text",
            description: "Show a horizontal bar to indicate task progression.",
            to: "/docs/components/progress",
          },
        ],
      },
    ],
    [
      {
        label: "GitHub",
        icon: "i-simple-icons-github",
        badge: "6k",
        to: "https://github.com/nuxt/ui",
        target: "_blank",
      },
      { label: "Help", icon: "i-lucide-circle-help", disabled: true },
    ],
  ],
  class:
    "data-[orientation=horizontal]:border-b border-default data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-48",
};
const demo6 = {
  color: "neutral",
  items: [
    [
      { label: "Guide", icon: "i-lucide-book-open", to: "/docs/getting-started" },
      { label: "Composables", icon: "i-lucide-database", to: "/docs/composables" },
      { label: "Components", icon: "i-lucide-box", to: "/docs/components", active: true },
    ],
    [
      {
        label: "GitHub",
        icon: "i-simple-icons-github",
        badge: "6k",
        to: "https://github.com/nuxt/ui",
        target: "_blank",
      },
    ],
  ],
  class: "w-full",
};
const demo7 = {
  color: "neutral",
  variant: "link",
  highlight: false,
  items: [
    [
      { label: "Guide", icon: "i-lucide-book-open", to: "/docs/getting-started" },
      { label: "Composables", icon: "i-lucide-database", to: "/docs/composables" },
      { label: "Components", icon: "i-lucide-box", to: "/docs/components", active: true },
    ],
    [
      {
        label: "GitHub",
        icon: "i-simple-icons-github",
        badge: "6k",
        to: "https://github.com/nuxt/ui",
        target: "_blank",
      },
    ],
  ],
  class: "w-full",
};
const demo8 = {
  trailingIcon: "i-lucide-arrow-down",
  items: [
    {
      label: "Guide",
      icon: "i-lucide-book-open",
      to: "/docs/getting-started",
      children: [
        {
          label: "Introduction",
          description: "Fully styled and customizable components for Nuxt.",
          icon: "i-lucide-house",
        },
        {
          label: "Installation",
          description: "Learn how to install and configure Nuxt UI in your application.",
          icon: "i-lucide-cloud-download",
        },
        {
          label: "Icons",
          icon: "i-lucide-smile",
          description: "You have nothing to do, @nuxt/icon will handle it automatically.",
        },
        {
          label: "Colors",
          icon: "i-lucide-swatch-book",
          description: "Choose a primary and a neutral color from your Tailwind CSS theme.",
        },
        {
          label: "Theme",
          icon: "i-lucide-cog",
          description:
            "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
        },
      ],
    },
    {
      label: "Composables",
      icon: "i-lucide-database",
      to: "/docs/composables",
      children: [
        {
          label: "defineShortcuts",
          icon: "i-lucide-file-text",
          description: "Define shortcuts for your application.",
          to: "/docs/composables/define-shortcuts",
        },
        {
          label: "useOverlay",
          icon: "i-lucide-file-text",
          description: "Display a modal/slideover within your application.",
          to: "/docs/composables/use-overlay",
        },
        {
          label: "useToast",
          icon: "i-lucide-file-text",
          description: "Display a toast within your application.",
          to: "/docs/composables/use-toast",
        },
      ],
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      to: "/docs/components",
      active: true,
      children: [
        {
          label: "Link",
          icon: "i-lucide-file-text",
          description: "Use NuxtLink with superpowers.",
          to: "/docs/components/link",
        },
        {
          label: "Modal",
          icon: "i-lucide-file-text",
          description: "Display a modal within your application.",
          to: "/docs/components/modal",
        },
        {
          label: "NavigationMenu",
          icon: "i-lucide-file-text",
          description: "Display a list of links.",
          to: "/docs/components/navigation-menu",
        },
        {
          label: "Pagination",
          icon: "i-lucide-file-text",
          description: "Display a list of pages.",
          to: "/docs/components/pagination",
        },
        {
          label: "Popover",
          icon: "i-lucide-file-text",
          description: "Display a non-modal dialog that floats around a trigger element.",
          to: "/docs/components/popover",
        },
        {
          label: "Progress",
          icon: "i-lucide-file-text",
          description: "Show a horizontal bar to indicate task progression.",
          to: "/docs/components/progress",
        },
      ],
    },
  ],
  class: "w-full justify-center",
};
const demo9 = {
  arrow: true,
  items: [
    {
      label: "Guide",
      icon: "i-lucide-book-open",
      to: "/docs/getting-started",
      children: [
        {
          label: "Introduction",
          description: "Fully styled and customizable components for Nuxt.",
          icon: "i-lucide-house",
        },
        {
          label: "Installation",
          description: "Learn how to install and configure Nuxt UI in your application.",
          icon: "i-lucide-cloud-download",
        },
        {
          label: "Icons",
          icon: "i-lucide-smile",
          description: "You have nothing to do, @nuxt/icon will handle it automatically.",
        },
        {
          label: "Colors",
          icon: "i-lucide-swatch-book",
          description: "Choose a primary and a neutral color from your Tailwind CSS theme.",
        },
        {
          label: "Theme",
          icon: "i-lucide-cog",
          description:
            "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
        },
      ],
    },
    {
      label: "Composables",
      icon: "i-lucide-database",
      to: "/docs/composables",
      children: [
        {
          label: "defineShortcuts",
          icon: "i-lucide-file-text",
          description: "Define shortcuts for your application.",
          to: "/docs/composables/define-shortcuts",
        },
        {
          label: "useOverlay",
          icon: "i-lucide-file-text",
          description: "Display a modal/slideover within your application.",
          to: "/docs/composables/use-overlay",
        },
        {
          label: "useToast",
          icon: "i-lucide-file-text",
          description: "Display a toast within your application.",
          to: "/docs/composables/use-toast",
        },
      ],
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      to: "/docs/components",
      active: true,
      children: [
        {
          label: "Link",
          icon: "i-lucide-file-text",
          description: "Use NuxtLink with superpowers.",
          to: "/docs/components/link",
        },
        {
          label: "Modal",
          icon: "i-lucide-file-text",
          description: "Display a modal within your application.",
          to: "/docs/components/modal",
        },
        {
          label: "NavigationMenu",
          icon: "i-lucide-file-text",
          description: "Display a list of links.",
          to: "/docs/components/navigation-menu",
        },
        {
          label: "Pagination",
          icon: "i-lucide-file-text",
          description: "Display a list of pages.",
          to: "/docs/components/pagination",
        },
        {
          label: "Popover",
          icon: "i-lucide-file-text",
          description: "Display a non-modal dialog that floats around a trigger element.",
          to: "/docs/components/popover",
        },
        {
          label: "Progress",
          icon: "i-lucide-file-text",
          description: "Show a horizontal bar to indicate task progression.",
          to: "/docs/components/progress",
        },
      ],
    },
  ],
  class: "w-full justify-center",
};
const demo10 = {
  arrow: true,
  contentOrientation: "vertical",
  items: [
    {
      label: "Guide",
      icon: "i-lucide-book-open",
      to: "/docs/getting-started",
      children: [
        {
          label: "Introduction",
          description: "Fully styled and customizable components for Nuxt.",
          icon: "i-lucide-house",
        },
        {
          label: "Installation",
          description: "Learn how to install and configure Nuxt UI in your application.",
          icon: "i-lucide-cloud-download",
        },
        {
          label: "Icons",
          icon: "i-lucide-smile",
          description: "You have nothing to do, @nuxt/icon will handle it automatically.",
        },
      ],
    },
    {
      label: "Composables",
      icon: "i-lucide-database",
      to: "/docs/composables",
      children: [
        {
          label: "defineShortcuts",
          icon: "i-lucide-file-text",
          description: "Define shortcuts for your application.",
          to: "/docs/composables/define-shortcuts",
        },
        {
          label: "useOverlay",
          icon: "i-lucide-file-text",
          description: "Display a modal/slideover within your application.",
          to: "/docs/composables/use-overlay",
        },
        {
          label: "useToast",
          icon: "i-lucide-file-text",
          description: "Display a toast within your application.",
          to: "/docs/composables/use-toast",
        },
      ],
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      to: "/docs/components",
      active: true,
      children: [
        {
          label: "Link",
          icon: "i-lucide-file-text",
          description: "Use NuxtLink with superpowers.",
          to: "/docs/components/link",
        },
        {
          label: "Modal",
          icon: "i-lucide-file-text",
          description: "Display a modal within your application.",
          to: "/docs/components/modal",
        },
        {
          label: "NavigationMenu",
          icon: "i-lucide-file-text",
          description: "Display a list of links.",
          to: "/docs/components/navigation-menu",
        },
        {
          label: "Pagination",
          icon: "i-lucide-file-text",
          description: "Display a list of pages.",
          to: "/docs/components/pagination",
        },
      ],
    },
  ],
  class: "w-full justify-center",
};
const demo11 = {
  viewport: { align: "start" },
  arrow: true,
  contentOrientation: "vertical",
  items: [
    {
      label: "Guide",
      icon: "i-lucide-book-open",
      to: "/docs/getting-started",
      children: [
        {
          label: "Introduction",
          description: "Fully styled and customizable components for Nuxt.",
          icon: "i-lucide-house",
        },
        {
          label: "Installation",
          description: "Learn how to install and configure Nuxt UI in your application.",
          icon: "i-lucide-cloud-download",
        },
        {
          label: "Icons",
          icon: "i-lucide-smile",
          description: "You have nothing to do, @nuxt/icon will handle it automatically.",
        },
      ],
    },
    {
      label: "Composables",
      icon: "i-lucide-database",
      to: "/docs/composables",
      children: [
        {
          label: "defineShortcuts",
          icon: "i-lucide-file-text",
          description: "Define shortcuts for your application.",
          to: "/docs/composables/define-shortcuts",
        },
        {
          label: "useOverlay",
          icon: "i-lucide-file-text",
          description: "Display a modal/slideover within your application.",
          to: "/docs/composables/use-overlay",
        },
        {
          label: "useToast",
          icon: "i-lucide-file-text",
          description: "Display a toast within your application.",
          to: "/docs/composables/use-toast",
        },
      ],
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      to: "/docs/components",
      active: true,
      children: [
        {
          label: "Link",
          icon: "i-lucide-file-text",
          description: "Use NuxtLink with superpowers.",
          to: "/docs/components/link",
        },
        {
          label: "Modal",
          icon: "i-lucide-file-text",
          description: "Display a modal within your application.",
          to: "/docs/components/modal",
        },
        {
          label: "NavigationMenu",
          icon: "i-lucide-file-text",
          description: "Display a list of links.",
          to: "/docs/components/navigation-menu",
        },
        {
          label: "Pagination",
          icon: "i-lucide-file-text",
          description: "Display a list of pages.",
          to: "/docs/components/pagination",
        },
      ],
    },
  ],
  class: "w-full justify-center",
};
const demo12 = {
  unmountOnHide: false,
  items: [
    {
      label: "Guide",
      icon: "i-lucide-book-open",
      to: "/docs/getting-started",
      children: [
        {
          label: "Introduction",
          description: "Fully styled and customizable components for Nuxt.",
          icon: "i-lucide-house",
        },
        {
          label: "Installation",
          description: "Learn how to install and configure Nuxt UI in your application.",
          icon: "i-lucide-cloud-download",
        },
        {
          label: "Icons",
          icon: "i-lucide-smile",
          description: "You have nothing to do, @nuxt/icon will handle it automatically.",
        },
        {
          label: "Colors",
          icon: "i-lucide-swatch-book",
          description: "Choose a primary and a neutral color from your Tailwind CSS theme.",
        },
        {
          label: "Theme",
          icon: "i-lucide-cog",
          description:
            "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
        },
      ],
    },
    {
      label: "Composables",
      icon: "i-lucide-database",
      to: "/docs/composables",
      children: [
        {
          label: "defineShortcuts",
          icon: "i-lucide-file-text",
          description: "Define shortcuts for your application.",
          to: "/docs/composables/define-shortcuts",
        },
        {
          label: "useOverlay",
          icon: "i-lucide-file-text",
          description: "Display a modal/slideover within your application.",
          to: "/docs/composables/use-overlay",
        },
        {
          label: "useToast",
          icon: "i-lucide-file-text",
          description: "Display a toast within your application.",
          to: "/docs/composables/use-toast",
        },
      ],
    },
    {
      label: "Components",
      icon: "i-lucide-box",
      to: "/docs/components",
      active: true,
      children: [
        {
          label: "Link",
          icon: "i-lucide-file-text",
          description: "Use NuxtLink with superpowers.",
          to: "/docs/components/link",
        },
        {
          label: "Modal",
          icon: "i-lucide-file-text",
          description: "Display a modal within your application.",
          to: "/docs/components/modal",
        },
        {
          label: "NavigationMenu",
          icon: "i-lucide-file-text",
          description: "Display a list of links.",
          to: "/docs/components/navigation-menu",
        },
        {
          label: "Pagination",
          icon: "i-lucide-file-text",
          description: "Display a list of pages.",
          to: "/docs/components/pagination",
        },
        {
          label: "Popover",
          icon: "i-lucide-file-text",
          description: "Display a non-modal dialog that floats around a trigger element.",
          to: "/docs/components/popover",
        },
        {
          label: "Progress",
          icon: "i-lucide-file-text",
          description: "Show a horizontal bar to indicate task progression.",
          to: "/docs/components/progress",
        },
      ],
    },
  ],
  class: "w-full justify-center",
};
const demo13 = {
  tooltip: true,
  collapsed: true,
  orientation: "vertical",
  items: [
    [
      { label: "Links", type: "label" },
      {
        label: "Guide",
        icon: "i-lucide-book-open",
        children: [
          {
            label: "Introduction",
            description: "Fully styled and customizable components for Nuxt.",
            icon: "i-lucide-house",
          },
          {
            label: "Installation",
            description: "Learn how to install and configure Nuxt UI in your application.",
            icon: "i-lucide-cloud-download",
          },
          {
            label: "Icons",
            icon: "i-lucide-smile",
            description: "You have nothing to do, @nuxt/icon will handle it automatically.",
          },
          {
            label: "Colors",
            icon: "i-lucide-swatch-book",
            description: "Choose a primary and a neutral color from your Tailwind CSS theme.",
          },
          {
            label: "Theme",
            icon: "i-lucide-cog",
            description:
              "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
          },
        ],
      },
      {
        label: "Composables",
        icon: "i-lucide-database",
        children: [
          {
            label: "defineShortcuts",
            icon: "i-lucide-file-text",
            description: "Define shortcuts for your application.",
            to: "/docs/composables/define-shortcuts",
          },
          {
            label: "useOverlay",
            icon: "i-lucide-file-text",
            description: "Display a modal/slideover within your application.",
            to: "/docs/composables/use-overlay",
          },
          {
            label: "useToast",
            icon: "i-lucide-file-text",
            description: "Display a toast within your application.",
            to: "/docs/composables/use-toast",
          },
        ],
      },
      {
        label: "Components",
        icon: "i-lucide-box",
        to: "/docs/components",
        active: true,
        children: [
          {
            label: "Link",
            icon: "i-lucide-file-text",
            description: "Use NuxtLink with superpowers.",
            to: "/docs/components/link",
          },
          {
            label: "Modal",
            icon: "i-lucide-file-text",
            description: "Display a modal within your application.",
            to: "/docs/components/modal",
          },
          {
            label: "NavigationMenu",
            icon: "i-lucide-file-text",
            description: "Display a list of links.",
            to: "/docs/components/navigation-menu",
          },
          {
            label: "Pagination",
            icon: "i-lucide-file-text",
            description: "Display a list of pages.",
            to: "/docs/components/pagination",
          },
          {
            label: "Popover",
            icon: "i-lucide-file-text",
            description: "Display a non-modal dialog that floats around a trigger element.",
            to: "/docs/components/popover",
          },
          {
            label: "Progress",
            icon: "i-lucide-file-text",
            description: "Show a horizontal bar to indicate task progression.",
            to: "/docs/components/progress",
          },
        ],
      },
    ],
    [
      {
        label: "GitHub",
        icon: "i-simple-icons-github",
        badge: "6k",
        to: "https://github.com/nuxt/ui",
        target: "_blank",
        tooltip: { text: "Open on GitHub", kbds: ["6k"] },
      },
      { label: "Help", icon: "i-lucide-circle-help", disabled: true },
    ],
  ],
};
const demo14 = {
  popover: true,
  collapsed: true,
  orientation: "vertical",
  items: [
    [
      { label: "Links", type: "label" },
      {
        label: "Guide",
        icon: "i-lucide-book-open",
        children: [
          {
            label: "Introduction",
            description: "Fully styled and customizable components for Nuxt.",
            icon: "i-lucide-house",
          },
          {
            label: "Installation",
            description: "Learn how to install and configure Nuxt UI in your application.",
            icon: "i-lucide-cloud-download",
          },
          {
            label: "Icons",
            icon: "i-lucide-smile",
            description: "You have nothing to do, @nuxt/icon will handle it automatically.",
          },
          {
            label: "Colors",
            icon: "i-lucide-swatch-book",
            description: "Choose a primary and a neutral color from your Tailwind CSS theme.",
          },
          {
            label: "Theme",
            icon: "i-lucide-cog",
            description:
              "You can customize components by using the `class` / `ui` props or in your app.config.ts.",
          },
        ],
      },
      {
        label: "Composables",
        icon: "i-lucide-database",
        popover: { mode: "click" },
        children: [
          {
            label: "defineShortcuts",
            icon: "i-lucide-file-text",
            description: "Define shortcuts for your application.",
            to: "/docs/composables/define-shortcuts",
          },
          {
            label: "useOverlay",
            icon: "i-lucide-file-text",
            description: "Display a modal/slideover within your application.",
            to: "/docs/composables/use-overlay",
          },
          {
            label: "useToast",
            icon: "i-lucide-file-text",
            description: "Display a toast within your application.",
            to: "/docs/composables/use-toast",
          },
        ],
      },
      {
        label: "Components",
        icon: "i-lucide-box",
        to: "/docs/components",
        active: true,
        children: [
          {
            label: "Link",
            icon: "i-lucide-file-text",
            description: "Use NuxtLink with superpowers.",
            to: "/docs/components/link",
          },
          {
            label: "Modal",
            icon: "i-lucide-file-text",
            description: "Display a modal within your application.",
            to: "/docs/components/modal",
          },
          {
            label: "NavigationMenu",
            icon: "i-lucide-file-text",
            description: "Display a list of links.",
            to: "/docs/components/navigation-menu",
          },
          {
            label: "Pagination",
            icon: "i-lucide-file-text",
            description: "Display a list of pages.",
            to: "/docs/components/pagination",
          },
          {
            label: "Popover",
            icon: "i-lucide-file-text",
            description: "Display a non-modal dialog that floats around a trigger element.",
            to: "/docs/components/popover",
          },
          {
            label: "Progress",
            icon: "i-lucide-file-text",
            description: "Show a horizontal bar to indicate task progression.",
            to: "/docs/components/progress",
          },
        ],
      },
    ],
    [
      {
        label: "GitHub",
        icon: "i-simple-icons-github",
        badge: "6k",
        to: "https://github.com/nuxt/ui",
        target: "_blank",
        tooltip: { text: "Open on GitHub", kbds: ["6k"] },
      },
      { label: "Help", icon: "i-lucide-circle-help", disabled: true },
    ],
  ],
};
const demo15 = {
  collapsed: true,
  orientation: "vertical",
  items: [
    [
      { label: "Guide", icon: "i-lucide-book-open", chip: { color: "error" } },
      { label: "Composables", icon: "i-lucide-database", chip: { color: "info", text: 3 } },
      {
        label: "Components",
        icon: "i-lucide-box",
        to: "/docs/components",
        active: true,
        chip: true,
      },
    ],
    [
      {
        label: "GitHub",
        icon: "i-simple-icons-github",
        to: "https://github.com/nuxt/ui",
        target: "_blank",
      },
      { label: "Help", icon: "i-lucide-circle-help", disabled: true },
    ],
  ],
};
</script>
<template>
  <DocsPage slug="navigation-menu">
    <DocsSection title="Usage">
      <DocsDemo theme="navigationMenu" :props="demo1" v-slot="{ props }">
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Items">
      <DocsDemo theme="navigationMenu" :props="demo2" v-slot="{ props }">
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Orientation">
      <DocsDemo
        theme="navigationMenu"
        :props="demo3"
        :controls="[{ key: 'orientation', label: 'orientation' }]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Collapsed">
      <DocsDemo
        theme="navigationMenu"
        :props="demo4"
        :controls="[
          { key: 'collapsed', label: 'collapsed' },
          { key: 'tooltip', label: 'tooltip', items: [true, false] },
          { key: 'popover', label: 'popover', items: [true, false] },
        ]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Highlight">
      <DocsDemo
        theme="navigationMenu"
        :props="demo5"
        :controls="[
          { key: 'highlight', label: 'highlight' },
          { key: 'highlightColor', label: 'highlightColor' },
          { key: 'orientation', label: 'orientation' },
        ]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Color">
      <DocsDemo
        theme="navigationMenu"
        :props="demo6"
        :controls="[{ key: 'color', label: 'color' }]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Variant">
      <DocsDemo
        theme="navigationMenu"
        :props="demo7"
        :controls="[
          { key: 'color', label: 'color' },
          { key: 'variant', label: 'variant' },
          { key: 'highlight', label: 'highlight' },
        ]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Trailing Icon">
      <DocsDemo
        theme="navigationMenu"
        :props="demo8"
        :controls="[{ key: 'trailingIcon', label: 'trailingIcon' }]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Arrow">
      <DocsDemo theme="navigationMenu" :props="demo9" v-slot="{ props }">
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Content Orientation">
      <DocsDemo
        theme="navigationMenu"
        :props="demo10"
        :controls="[{ key: 'contentOrientation', label: 'contentOrientation' }]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Viewport">
      <DocsDemo
        theme="navigationMenu"
        :props="demo11"
        :controls="[
          { key: 'viewport.align', label: 'viewport.align', items: ['start', 'center', 'end'] },
        ]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Unmount">
      <DocsDemo
        theme="navigationMenu"
        :props="demo12"
        :controls="[{ key: 'unmountOnHide', label: 'unmountOnHide' }]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="Control active item">
      <DocsDemo v-slot="{ props }">
        <NavigationMenuModelValueExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With tooltip in items">
      <DocsDemo
        theme="navigationMenu"
        :props="demo13"
        :controls="[
          { key: 'tooltip', label: 'tooltip', items: [true, false] },
          { key: 'collapsed', label: 'collapsed' },
          { key: 'orientation', label: 'orientation' },
        ]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With popover in items">
      <DocsDemo
        theme="navigationMenu"
        :props="demo14"
        :controls="[
          { key: 'popover', label: 'popover', items: [true, false] },
          { key: 'collapsed', label: 'collapsed' },
        ]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With chip in items">
      <DocsDemo
        theme="navigationMenu"
        :props="demo15"
        :controls="[
          { key: 'collapsed', label: 'collapsed' },
          { key: 'orientation', label: 'orientation' },
        ]"
        v-slot="{ props }"
      >
        <UNavigationMenu v-bind="props"></UNavigationMenu>
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With bottom tab bar">
      <DocsDemo v-slot="{ props }">
        <NavigationMenuBottomTabBarExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With collapsed labels">
      <DocsDemo v-slot="{ props }">
        <NavigationMenuCollapsedLabelExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With custom slot">
      <DocsDemo v-slot="{ props }">
        <NavigationMenuCustomSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With trailing slot">
      <DocsDemo v-slot="{ props }">
        <NavigationMenuTrailingSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
    <DocsSection title="With content slot">
      <DocsDemo v-slot="{ props }">
        <NavigationMenuContentSlotExample v-bind="props" />
      </DocsDemo>
    </DocsSection>
  </DocsPage>
</template>
