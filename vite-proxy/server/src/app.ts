import { Hono } from "hono";

const app = new Hono().get("/api/hello", (c) => c.json({ message: "Hello from Hono on the API server" }));

export type AppType = typeof app;
export default app;
