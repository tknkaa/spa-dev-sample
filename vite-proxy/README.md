# vite-proxy

Vite and Hono run as separate processes. Vite proxies `/api` to Hono.

## Layout

A pnpm workspace with two packages, because client and server are deployed separately:

- `client`: React SPA, built into static files
- `server`: Hono API on Node, port 8787

Each package has its own dependencies and tsconfig, so React never ends up in the server. The client imports the server's `AppType` from `@sample/server` and calls the API with the typed Hono RPC client (`hc`).

## Dev

```sh
pnpm i
pnpm dev   # http://localhost:5173
```

This starts both packages. `server.proxy` in `client/vite.config.ts` forwards `/api` to `http://localhost:8787`.

## Production

```sh
pnpm build
pnpm preview   # http://localhost:4173
```

`vite preview` reuses `server.proxy`, so this mimics production locally. In real production, deploy `client/dist` to static hosting with an SPA fallback to `index.html`, and deploy `server` on its own. Then either put both under one domain with a reverse proxy, or enable CORS on the server.
