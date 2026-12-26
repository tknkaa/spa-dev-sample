import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "spa-dev-sample",
    compatibilityDate: "2026-12-25",
    entrypoint: "../server/src/app.ts",
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*"],
    },
  },
});
