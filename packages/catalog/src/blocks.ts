export interface Block {
  slug: string;
  category: "Dashboard" | "Sidebar" | "Login" | "Signup";
  description: string;
}

/** Every block of the shadcn/ui Blocks page. Each entry is one block page in both apps. */
export const blocks = [
  {
    slug: "dashboard-01",
    category: "Dashboard",
    description: "A dashboard with sidebar, charts and data table.",
  },
  {
    slug: "sidebar-01",
    category: "Sidebar",
    description: "A simple sidebar with navigation grouped by section.",
  },
  { slug: "sidebar-02", category: "Sidebar", description: "A sidebar with collapsible sections." },
  { slug: "sidebar-03", category: "Sidebar", description: "A sidebar with submenus." },
  { slug: "sidebar-04", category: "Sidebar", description: "A floating sidebar with submenus." },
  { slug: "sidebar-05", category: "Sidebar", description: "A sidebar with collapsible submenus." },
  { slug: "sidebar-06", category: "Sidebar", description: "A sidebar with submenus as dropdowns." },
  { slug: "sidebar-07", category: "Sidebar", description: "A sidebar that collapses to icons." },
  {
    slug: "sidebar-08",
    category: "Sidebar",
    description: "An inset sidebar with secondary navigation.",
  },
  { slug: "sidebar-09", category: "Sidebar", description: "Collapsible nested sidebars." },
  { slug: "sidebar-10", category: "Sidebar", description: "A sidebar in a popover." },
  {
    slug: "sidebar-11",
    category: "Sidebar",
    description: "A sidebar with a collapsible file tree.",
  },
  { slug: "sidebar-12", category: "Sidebar", description: "A sidebar with a calendar." },
  { slug: "sidebar-13", category: "Sidebar", description: "A sidebar in a dialog." },
  { slug: "sidebar-14", category: "Sidebar", description: "A sidebar on the right." },
  { slug: "sidebar-15", category: "Sidebar", description: "A left and right sidebar." },
  { slug: "sidebar-16", category: "Sidebar", description: "A sidebar with a sticky site header." },
  { slug: "login-01", category: "Login", description: "A simple login form." },
  {
    slug: "login-02",
    category: "Login",
    description: "A two column login page with a cover image.",
  },
  {
    slug: "login-03",
    category: "Login",
    description: "A login page with a muted background color.",
  },
  { slug: "login-04", category: "Login", description: "A login page with form and image." },
  { slug: "login-05", category: "Login", description: "A simple email-only login page." },
  { slug: "signup-01", category: "Signup", description: "A simple signup form." },
  {
    slug: "signup-02",
    category: "Signup",
    description: "A two column signup page with a cover image.",
  },
  {
    slug: "signup-03",
    category: "Signup",
    description: "A signup page with a muted background color.",
  },
  { slug: "signup-04", category: "Signup", description: "A signup page with form and image." },
  {
    slug: "signup-05",
    category: "Signup",
    description: "A simple signup form with social providers.",
  },
] as const satisfies readonly Block[];

export type BlockSlug = (typeof blocks)[number]["slug"];

export const blockCategories = ["Dashboard", "Sidebar", "Login", "Signup"] as const;
