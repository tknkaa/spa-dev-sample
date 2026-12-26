# vite-proxy

Vite and Hono run as separate processes. Vite proxies `/api` to Hono.

## Dev

```sh
bun install
bun run dev   # http://localhost:5173
```

This starts both packages with `bun run --parallel --workspaces`. `server.proxy` in `client/vite.config.ts` forwards `/api` to Hono on `http://localhost:8787`.

`bun --filter "*" dev` does not work here: it runs scripts in dependency order, and `client` depends on `server`, so the client waits for the server's dev script, which never exits.

## Production

```sh
bun run build
bun run preview   # http://localhost:4173
```

`vite preview` reuses `server.proxy`, so this mimics production locally. In real production, deploy `client/dist` to static hosting with an SPA fallback to `index.html`, and deploy `server` on its own. Then either put both under one domain with a reverse proxy, or enable CORS on the server.
