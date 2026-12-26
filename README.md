# spa-dev-sample

React SPA (React Router) + Hono, in three dev setups.

| Directory | Dev | Production |
| --- | --- | --- |
| `hono-vite-dev-server` | `@hono/vite-dev-server` runs Hono in Node inside Vite | `vite build`, then Hono on Node serves `/api/*`, `dist/`, and falls back to `index.html` |
| `vite-proxy` | Vite and Hono run as separate processes; Vite proxies `/api` to Hono on port 8787 | Same as `hono-vite-dev-server` |
| `cloudflare-vite-plugin` | `@cloudflare/vite-plugin` runs Hono in workerd | Workers static assets (`notFoundHandling: "single-page-application"`) + Hono for `/api/*` |

```sh
cd hono-vite-dev-server && pnpm i && pnpm dev   # pnpm build && pnpm start for production
cd vite-proxy && pnpm i && pnpm dev:server   # and pnpm dev:client in another terminal
cd cloudflare-vite-plugin && pnpm i && pnpm dev # pnpm preview for the production build in workerd
```

Open `/`, which calls `/api/hello`, and reload `/about` to check the SPA fallback.
