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
  { slug: "avatar", shadcn: "Avatar", nuxt: ["Avatar", "AvatarGroup"] },
  { slug: "badge", shadcn: "Badge", nuxt: ["Badge"] },
  { slug: "button", shadcn: "Button", nuxt: ["Button"] },
  { slug: "card", shadcn: "Card", nuxt: ["Card"] },
  { slug: "checkbox", shadcn: "Checkbox", nuxt: ["Checkbox"] },
  { slug: "dialog", shadcn: "Dialog", nuxt: ["Modal"] },
  { slug: "dropdown-menu", shadcn: "Dropdown Menu", nuxt: ["DropdownMenu"] },
  { slug: "input", shadcn: "Input", nuxt: ["Input"] },
  { slug: "radio-group", shadcn: "Radio Group", nuxt: ["RadioGroup"] },
  { slug: "select", shadcn: "Select", nuxt: ["Select"] },
  { slug: "separator", shadcn: "Separator", nuxt: ["Separator"] },
  { slug: "skeleton", shadcn: "Skeleton", nuxt: ["Skeleton"] },
  { slug: "slider", shadcn: "Slider", nuxt: ["Slider"] },
  { slug: "switch", shadcn: "Switch", nuxt: ["Switch"] },
  { slug: "table", shadcn: "Table", nuxt: ["Table"] },
  { slug: "tabs", shadcn: "Tabs", nuxt: ["Tabs"] },
  { slug: "textarea", shadcn: "Textarea", nuxt: ["Textarea"] },
  { slug: "tooltip", shadcn: "Tooltip", nuxt: ["Tooltip"] },
] as const satisfies readonly CatalogEntry[];

export type Slug = (typeof catalog)[number]["slug"];

/** Both libraries have these, but no page compares them yet. */
export const notCompared: readonly Pick<CatalogEntry, "shadcn" | "nuxt">[] = [
  { shadcn: "Alert Dialog", nuxt: ["Modal"] },
  { shadcn: "Attachment", nuxt: ["ChatAttachment"] },
  { shadcn: "Breadcrumb", nuxt: ["Breadcrumb"] },
  { shadcn: "Bubble", nuxt: ["ChatMessage"] },
  { shadcn: "Button Group", nuxt: ["FieldGroup"] },
  { shadcn: "Calendar", nuxt: ["Calendar"] },
  { shadcn: "Carousel", nuxt: ["Carousel"] },
  { shadcn: "Chart", nuxt: ["Chart"] },
  { shadcn: "Collapsible", nuxt: ["Collapsible"] },
  { shadcn: "Combobox", nuxt: ["InputMenu", "SelectMenu"] },
  { shadcn: "Command", nuxt: ["CommandPalette"] },
  { shadcn: "Context Menu", nuxt: ["ContextMenu"] },
  { shadcn: "Data Table", nuxt: ["Table"] },
  { shadcn: "Date Picker", nuxt: ["Popover", "Calendar"] },
  { shadcn: "Drawer", nuxt: ["Drawer"] },
  { shadcn: "Empty", nuxt: ["Empty"] },
  { shadcn: "Field", nuxt: ["FormField"] },
  { shadcn: "Hover Card", nuxt: ["Popover"] },
  { shadcn: "Input Group", nuxt: ["Input", "Textarea"] },
  { shadcn: "Input OTP", nuxt: ["PinInput"] },
  { shadcn: "Kbd", nuxt: ["Kbd"] },
  { shadcn: "Message", nuxt: ["ChatMessage"] },
  { shadcn: "Message Scroller", nuxt: ["ChatMessages"] },
  { shadcn: "Navigation Menu", nuxt: ["NavigationMenu"] },
  { shadcn: "Pagination", nuxt: ["Pagination"] },
  { shadcn: "Popover", nuxt: ["Popover"] },
  { shadcn: "Progress", nuxt: ["Progress"] },
  { shadcn: "Resizable", nuxt: ["Splitter"] },
  { shadcn: "Scroll Area", nuxt: ["ScrollArea"] },
  { shadcn: "Sheet", nuxt: ["Slideover"] },
  { shadcn: "Sidebar", nuxt: ["Sidebar", "NavigationMenu"] },
  { shadcn: "Toast", nuxt: ["Toast"] },
  { shadcn: "Toggle", nuxt: ["Toggle"] },
  { shadcn: "Toggle Group", nuxt: ["ToggleGroup"] },
  { shadcn: "Trace", nuxt: ["ChatTool", "ChatReasoning"] },
];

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
