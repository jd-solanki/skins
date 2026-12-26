export * from "./blocks.ts";
export * from "./docs-examples.ts";

export interface CatalogEntry {
  slug: string;
  /** The shadcn/ui component the page is about. */
  shadcn: string;
  /** The Nuxt UI components that play the same role. */
  nuxt: readonly string[];
}

export interface UnmatchedComponent {
  name: string;
  reason: string;
}

/** Each entry is one component page in both apps. */
export const catalog = [
  { slug: "accordion", shadcn: "Accordion", nuxt: ["Accordion"] },
  { slug: "alert", shadcn: "Alert", nuxt: ["Alert"] },
  { slug: "alert-dialog", shadcn: "Alert Dialog", nuxt: ["Modal"] },
  { slug: "attachment", shadcn: "Attachment", nuxt: ["ChatAttachment"] },
  { slug: "avatar", shadcn: "Avatar", nuxt: ["Avatar", "AvatarGroup"] },
  { slug: "badge", shadcn: "Badge", nuxt: ["Badge"] },
  { slug: "breadcrumb", shadcn: "Breadcrumb", nuxt: ["Breadcrumb"] },
  { slug: "bubble", shadcn: "Bubble", nuxt: ["ChatMessage"] },
  { slug: "button", shadcn: "Button", nuxt: ["Button"] },
  { slug: "button-group", shadcn: "Button Group", nuxt: ["FieldGroup"] },
  { slug: "calendar", shadcn: "Calendar", nuxt: ["Calendar"] },
  { slug: "card", shadcn: "Card", nuxt: ["Card"] },
  { slug: "carousel", shadcn: "Carousel", nuxt: ["Carousel"] },
  { slug: "chart", shadcn: "Chart", nuxt: ["Chart"] },
  { slug: "checkbox", shadcn: "Checkbox", nuxt: ["Checkbox"] },
  { slug: "collapsible", shadcn: "Collapsible", nuxt: ["Collapsible"] },
  { slug: "combobox", shadcn: "Combobox", nuxt: ["InputMenu", "SelectMenu"] },
  { slug: "command", shadcn: "Command", nuxt: ["CommandPalette"] },
  { slug: "context-menu", shadcn: "Context Menu", nuxt: ["ContextMenu"] },
  { slug: "data-table", shadcn: "Data Table", nuxt: ["Table"] },
  { slug: "date-picker", shadcn: "Date Picker", nuxt: ["Popover", "Calendar"] },
  { slug: "dialog", shadcn: "Dialog", nuxt: ["Modal"] },
  { slug: "drawer", shadcn: "Drawer", nuxt: ["Drawer"] },
  { slug: "dropdown-menu", shadcn: "Dropdown Menu", nuxt: ["DropdownMenu"] },
  { slug: "empty", shadcn: "Empty", nuxt: ["Empty"] },
  { slug: "field", shadcn: "Field", nuxt: ["FormField"] },
  { slug: "hover-card", shadcn: "Hover Card", nuxt: ["Popover"] },
  { slug: "input", shadcn: "Input", nuxt: ["Input"] },
  { slug: "input-group", shadcn: "Input Group", nuxt: ["Input", "Textarea"] },
  { slug: "input-otp", shadcn: "Input OTP", nuxt: ["PinInput"] },
  { slug: "kbd", shadcn: "Kbd", nuxt: ["Kbd"] },
  { slug: "message", shadcn: "Message", nuxt: ["ChatMessage"] },
  { slug: "message-scroller", shadcn: "Message Scroller", nuxt: ["ChatMessages"] },
  { slug: "navigation-menu", shadcn: "Navigation Menu", nuxt: ["NavigationMenu"] },
  { slug: "pagination", shadcn: "Pagination", nuxt: ["Pagination"] },
  { slug: "popover", shadcn: "Popover", nuxt: ["Popover"] },
  { slug: "progress", shadcn: "Progress", nuxt: ["Progress"] },
  { slug: "radio-group", shadcn: "Radio Group", nuxt: ["RadioGroup"] },
  { slug: "resizable", shadcn: "Resizable", nuxt: ["Splitter"] },
  { slug: "scroll-area", shadcn: "Scroll Area", nuxt: ["ScrollArea"] },
  { slug: "select", shadcn: "Select", nuxt: ["Select"] },
  { slug: "separator", shadcn: "Separator", nuxt: ["Separator"] },
  { slug: "sheet", shadcn: "Sheet", nuxt: ["Slideover"] },
  { slug: "sidebar", shadcn: "Sidebar", nuxt: ["Sidebar", "NavigationMenu"] },
  { slug: "skeleton", shadcn: "Skeleton", nuxt: ["Skeleton"] },
  { slug: "slider", shadcn: "Slider", nuxt: ["Slider"] },
  { slug: "switch", shadcn: "Switch", nuxt: ["Switch"] },
  { slug: "table", shadcn: "Table", nuxt: ["Table"] },
  { slug: "tabs", shadcn: "Tabs", nuxt: ["Tabs"] },
  { slug: "textarea", shadcn: "Textarea", nuxt: ["Textarea"] },
  { slug: "toast", shadcn: "Toast", nuxt: ["Toast"] },
  { slug: "toggle", shadcn: "Toggle", nuxt: ["Toggle"] },
  { slug: "toggle-group", shadcn: "Toggle Group", nuxt: ["ToggleGroup"] },
  { slug: "tooltip", shadcn: "Tooltip", nuxt: ["Tooltip"] },
  { slug: "trace", shadcn: "Trace", nuxt: ["ChatTool", "ChatReasoning"] },
] as const satisfies readonly CatalogEntry[];

export type Slug = (typeof catalog)[number]["slug"];

export const shadcnOnly: readonly UnmatchedComponent[] = [
  { name: "Aspect Ratio", reason: "Nuxt UI leaves this to Tailwind's aspect utilities." },
  { name: "Code Block", reason: "Nuxt UI styles code only as typography, not as a component." },
  { name: "Direction", reason: "A provider with no look of its own." },
  { name: "Item", reason: "Nuxt UI has no general-purpose row; User covers one use of it." },
  { name: "Label", reason: "Part of FormField in Nuxt UI." },
  { name: "Marker", reason: "No Nuxt UI component plays this role." },
  { name: "Menubar", reason: "No Nuxt UI component plays this role." },
  { name: "Native Select", reason: "Nuxt UI's Select always draws its own menu." },
  { name: "Questionnaire", reason: "No Nuxt UI component plays this role." },
  { name: "Spinner", reason: "An icon in Nuxt UI. Compared inside Button." },
  { name: "Typography", reason: "Page prose, not a component." },
];

export function findEntry(slug: string): CatalogEntry {
  const entry = catalog.find((candidate) => candidate.slug === slug);
  if (!entry) throw new Error(`"${slug}" is not in the catalog`);
  return entry;
}
