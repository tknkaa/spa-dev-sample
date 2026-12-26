# cloudflare-vite-plugin

Hono runs inside the Vite dev server via `@cloudflare/vite-plugin`, in workerd (the Workers runtime).

## Layout

One package with `src/client` and `src/server`, because client and server ship as one Worker.

## Dev

```sh
pnpm i
pnpm dev   # http://localhost:5173
```

## Production

```sh
pnpm preview   # build, then run the build in workerd
pnpm deploy    # build, then deploy with `cf deploy --prebuilt`
```

No `serveStatic` is needed. The build output is served as Workers static assets, configured in `cloudflare.config.ts`:

- `notFoundHandling: "single-page-application"`: a path with no matching file returns `index.html`.
- `runWorkerFirst: ["/api/*"]`: these paths always go to Hono.

Plugin v2 reads `cloudflare.config.ts`, not `wrangler.jsonc` (as of 2026-12-26).
