# spa-dev-sample

React SPA (React Router) + Hono in three dev setups. Each page calls `/api/hello` with the typed Hono RPC client; reload `/about` to check the SPA fallback.

| Directory | Dev | Production |
| --- | --- | --- |
| [`hono-vite-dev-server`](./hono-vite-dev-server) | Hono runs in Node inside the Vite dev server | One Node server |
| [`cloudflare-vite-plugin`](./cloudflare-vite-plugin) | Hono runs in workerd inside the Vite dev server | One Worker |
| [`vite-proxy`](./vite-proxy) | Vite and Hono run separately; Vite proxies `/api` | Static hosting + API server |

## Layout

Every sample is a Bun workspace with `client` and `server` packages, even when it ships as one unit.

New Bun workspaces use isolated installs: each package can resolve only the dependencies it declares. So importing a server-only library (an ORM, an auth library, `@hono/node-server`) from `client` fails to resolve, with no lint rule needed. With one package for both, nothing stops it.

The client still gets the server's types: it depends on `@sample/server` (`workspace:*`) and imports `type AppType`. TypeScript resolves the server file's own imports from the server package.
