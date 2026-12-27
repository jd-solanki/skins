import { defu } from "defu";

/** Nuxt UI reads its app config while it renders, so a new config restyles every component. */
export default defineNuxtPlugin(() => {
  const appConfig = useAppConfig();
  const stockUi = appConfig.ui;
  const { look, theme } = useLook();

  watch(
    look,
    (value) => {
      const { ui } = looks.find((candidate) => candidate.value === value)!;
      appConfig.ui = defu(ui, stockUi) as typeof stockUi;
    },
    { immediate: true, flush: "sync" },
  );
  useHead({ htmlAttrs: { "data-skin": theme } });
});
