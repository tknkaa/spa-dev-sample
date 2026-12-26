import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "spa-dev-sample",
		compatibilityDate: "2026-12-25",
		entrypoint: "./src/server/app.ts",
		assets: {
			notFoundHandling: "single-page-application",
			runWorkerFirst: [
				"/api/*",
			],
		},
	},
});
