# hono-vite-dev-server

Hono runs inside the Vite dev server via `@hono/vite-dev-server`, in Node.

## Dev

```sh
bun install
bun run dev   # http://localhost:5173
```

The plugin adds a middleware to the Vite dev server. `client/vite.config.ts` points its `entry` at `../server/src/app.ts`, and `exclude` sends every path except `/api/*` back to Vite, so Vite serves `index.html` and the client modules while Hono handles the API. Editing the server code takes effect without a restart.

## Production

```sh
bun run build
bun run start   # http://localhost:3000
```

`server/src/prod.ts` adds `serveStatic` to the same Hono app: it serves `client/dist` and returns its `index.html` for any other path.
