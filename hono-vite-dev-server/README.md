# hono-vite-dev-server

Hono runs inside the Vite dev server via `@hono/vite-dev-server`, in Node.

## Layout

One package with `src/client` and `src/server`, because client and server ship as one Node server.

## Dev

```sh
pnpm i
pnpm dev   # http://localhost:5173
```

The plugin adds a middleware to the Vite dev server. In `vite.config.ts`, `exclude` sends every path except `/api/*` back to Vite, so Vite serves `index.html` and the client modules, and Hono handles the API. Editing the server code takes effect without a restart.

## Production

```sh
pnpm build
pnpm start   # http://localhost:3000
```

`src/server/prod.ts` adds `serveStatic` to the same Hono app: it serves files in `dist/` and returns `dist/index.html` for any other path.
