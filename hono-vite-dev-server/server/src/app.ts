import { Hono } from "hono";

const app = new Hono().get("/api/hello", (c) => c.json({ message: "Hello from Hono on Node" }));

export type AppType = typeof app;
export default app;
