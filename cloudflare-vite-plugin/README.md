# cloudflare-vite-plugin

Hono runs inside the Vite dev server via `@cloudflare/vite-plugin`, in workerd (the Workers runtime).

## Dev

```sh
bun install
bun run dev   # http://localhost:5173
```

The Vite config and `cloudflare.config.ts` live in `client`. The Worker entrypoint points at `../server/src/app.ts`.

## Production

```sh
bun run preview   # build, then run the build in workerd
bun run deploy    # build, then deploy with `cf deploy --prebuilt`
```

No `serveStatic` is needed. The build output is served as Workers static assets, configured in `client/cloudflare.config.ts`:

- `notFoundHandling: "single-page-application"`: a path with no matching file returns `index.html`.
- `runWorkerFirst: ["/api/*"]`: these paths always go to Hono.

Plugin v2 reads `cloudflare.config.ts`, not `wrangler.jsonc` (as of 2026-12-26).
