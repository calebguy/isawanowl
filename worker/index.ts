import { Hono } from "hono";

const app = new Hono<{ Bindings: Env }>();

app.get("/api", (c) => {
  return c.json({ message: "i saw an owl" });
});

app.get("/api/", (c) => {
  return c.json({ message: "i saw an owl" });
});

app.notFound((c) => {
  return c.json({ error: "Not found" }, 404);
});

export default {
  fetch(request, env, ctx) {
    return app.fetch(request, env, ctx);
  },
} satisfies ExportedHandler<Env>;
