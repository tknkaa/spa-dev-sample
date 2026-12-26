import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import app from "./app.ts";

const clientDist = "../client/dist";
app.use("/*", serveStatic({ root: clientDist }));
app.get("*", serveStatic({ path: `${clientDist}/index.html` }));

serve({ fetch: app.fetch, port: 3000 }, (info) => {
  console.log(`http://localhost:${info.port}`);
});
