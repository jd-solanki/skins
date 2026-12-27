import { expect, test } from "vite-plus/test";
import {
  adaptSource,
  layoutFromApp,
  pageFrameFromApp,
  type TemplateParts,
  toBlockLink,
  toComponentName,
} from "../src/template-source.ts";

const parts: TemplateParts = {
  template: {
    name: "saas",
    title: "SaaS",
    commit: "",
    pages: { "index.vue": "Home", "blog/[slug].vue": { title: "Post", path: "blog/one" } },
    leaveOut: ["Shader"],
  },
  components: ["AppLogo", "AppLogoSmall"],
  autoImports: new Map([["navLinks", "utils/links"]]),
  hasOwnConfig: false,
};
const adapt = (code: string) => adaptSource(code, parts, "pages/index.vue");

test("names components as Nuxt does", () => {
  expect(toComponentName("AppLogo.vue")).toBe("AppLogo");
  expect(toComponentName("landing/Hero.vue")).toBe("LandingHero");
  expect(toComponentName("home/HomeStats.vue")).toBe("HomeStats");
  expect(toComponentName("Shader.client.vue")).toBe("Shader");
});

test("sends a link to the copied page, or to the site of the template", () => {
  expect(toBlockLink("/", parts.template)).toBe("/blocks/saas");
  expect(toBlockLink("/#faq", parts.template)).toBe("/blocks/saas/#faq");
  expect(toBlockLink("/blog/two", parts.template)).toBe("/blocks/saas/blog/two");
  expect(toBlockLink("/docs", parts.template)).toBe("https://saas-template.nuxt.dev/docs");
});

test("gives the template's own components a prefix, and no others", () => {
  const code = adapt("<template><AppLogo /><LazyAppLogoSmall /><UButton /><Shader a /></template>");
  expect(code).toContain("<SaasAppLogo /><LazySaasAppLogoSmall /><UButton /></template>");
});

test("imports what the template uses without importing", () => {
  const code = adapt('<script setup lang="ts">\nconst links = navLinks\n</script>\n');
  expect(code).toContain("import { navLinks } from '~/templates/saas/utils/links'");
  expect(adapt("<template>\n  <p>links</p>\n</template>")).not.toContain("import");
});

test("takes the layout and the frame of the pages from app.vue", () => {
  expect(
    layoutFromApp("<UApp>\n    <UMain>\n      <NuxtPage />\n    </UMain>\n  </UApp>"),
  ).toContain("<slot />");
  expect(
    pageFrameFromApp(
      "<NuxtLayout>\n      <UMain>\n        <NuxtPage />\n      </UMain>\n    </NuxtLayout>",
    ),
  ).toMatch(/^<UMain>/);
  expect(pageFrameFromApp("<UApp />")).toBe("<NuxtPage />");
});
