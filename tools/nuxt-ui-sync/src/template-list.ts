export interface Template {
  /** Its repository below `nuxt-ui-templates`, and the first part of its addresses here. */
  name: string;
  title: string;
  /** The commit to copy, so a sync gives the same blocks until this changes. */
  commit: string;
  /**
   * The pages to copy, by their file, with the title the blocks page shows. A page with a parameter
   * names one value to show.
   */
  pages: Record<string, string | { title: string; path: string }>;
  /** What its `content.config.ts` names, as files or folders below `content`. */
  collections?: Record<string, string[]>;
  /** Components that render Markdown with set-ups of their own. */
  markdownComponents?: string[];
  /** Components to leave out where they are used. */
  leaveOut?: string[];
  /** Files nothing here uses. */
  skipFiles?: string[];
}

/**
 * Nuxt UI has no blocks. Its official templates play that role: whole pages, built with its
 * components. Three of them stay out: `chat` and `editor` need a database or a second server, and
 * `calendar` brings a look of its own that would hide every other. `docs` is what the component pages
 * around the blocks already show.
 */
export const templates: Template[] = [
  {
    name: "dashboard",
    title: "Dashboard",
    commit: "94021e427dacfcc0e7650e0f56a93962c996dd59",
    pages: {
      "index.vue": "Home",
      "inbox.vue": "Inbox",
      "customers.vue": "Customers",
      "settings/index.vue": "Settings",
      "settings/members.vue": "Members",
      "settings/notifications.vue": "Notifications",
      "settings/security.vue": "Security",
    },
  },
  {
    name: "saas",
    title: "SaaS",
    commit: "c124c3ac95072914266ed60548cd981fa729c5ce",
    pages: {
      "index.vue": "Landing page",
      "pricing.vue": "Pricing",
      "login.vue": "Login",
      "signup.vue": "Sign up",
      "blog/index.vue": "Blog",
      "blog/[slug].vue": { title: "Blog post", path: "blog/asian-cuisine" },
      "changelog/index.vue": "Changelog",
    },
    collections: {
      index: ["0.index.yml"],
      pricing: ["2.pricing.yml"],
      blog: ["3.blog.yml"],
      posts: ["3.blog"],
      changelog: ["4.changelog.yml"],
      versions: ["4.changelog"],
    },
  },
  {
    name: "landing",
    title: "Landing",
    commit: "94a8c552924adff4ae579078da3305ca04710fd2",
    pages: { "index.vue": "Landing page" },
    collections: { content: ["index.yml"] },
    // Paints a fixed lime, which no look can change.
    leaveOut: ["HeroShaders"],
    skipFiles: ["components/HeroShaders.client.vue"],
  },
  {
    name: "portfolio",
    title: "Portfolio",
    commit: "b7bc1d7e2acf38ac55a97d664e489a588ef2969f",
    pages: {
      "index.vue": "Home",
      "projects.vue": "Projects",
      "speaking.vue": "Speaking",
      "about.vue": "About",
      "blog/index.vue": "Blog",
      "blog/[...slug].vue": { title: "Blog post", path: "blog/from-mockup-to-market" },
    },
    collections: {
      index: ["index.yml"],
      projects: ["projects"],
      blog: ["blog"],
      pages: ["projects.yml", "blog.yml"],
      speaking: ["speaking.yml"],
      about: ["about.yml"],
    },
  },
  {
    name: "changelog",
    title: "Changelog",
    commit: "024a76918d75f547d251431dd24fa2da99babc30",
    pages: { "index.vue": "Release notes" },
    markdownComponents: ["AppMarkdown"],
    skipFiles: ["components/AppMarkdown.ts", "utils/github-references.ts"],
  },
];
