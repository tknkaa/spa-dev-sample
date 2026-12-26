# spa-dev-sample

React SPA (React Router) + Hono in three dev setups. Each page calls `/api/hello`; reload `/about` to check the SPA fallback.

The layout follows how each sample is deployed:

- Deployed as one unit → one package, `src/{client,server}`
  - [`hono-vite-dev-server`](./hono-vite-dev-server): one Node server
  - [`cloudflare-vite-plugin`](./cloudflare-vite-plugin): one Worker
- Deployed separately → workspace, `{client,server}/src`
  - [`vite-proxy`](./vite-proxy): static hosting + API server
