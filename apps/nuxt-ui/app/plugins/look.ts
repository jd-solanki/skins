import { defu } from "defu";

/** Nuxt UI reads its app config while it renders, so a new config restyles every component. */
export default defineNuxtPlugin(() => {
  const appConfig = useAppConfig();
  const { ui: stockUi, toaster: stockToaster } = appConfig;
  const { look, theme } = useLook();

  watch(
    look,
    (value) => {
      const { ui } = looks.find((candidate) => candidate.value === value)!;
      appConfig.ui = defu(ui, stockUi) as typeof stockUi;
      // `UApp` hands these over as props, which would win over the defaults of the skin.
      appConfig.toaster = {
        ...stockToaster,
        ...appConfig.ui.toaster?.defaultVariants,
      } as typeof stockToaster;
    },
    { immediate: true, flush: "sync" },
  );
  useHead({ htmlAttrs: { "data-skin": theme } });
});
