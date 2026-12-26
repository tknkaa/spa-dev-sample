import { Hono } from "hono";

const app = new Hono().get("/api/hello", (c) => c.json({ message: "Hello from the Hono API server" }));

export type AppType = typeof app;
export default app;
