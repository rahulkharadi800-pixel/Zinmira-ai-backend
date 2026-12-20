
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({ ok: true, service: "zinmira-ai" });
    }

    if (request.method === "POST" && url.pathname === "/api/chat") {
      try {
        const body = await request.json();
        const message = (body?.message || "").toString().trim();

        if (!message) {
          return Response.json(
            { error: "message is required" },
            { status: 400 }
          );
        }

        return Response.json({
          reply: `Zinmira AI received: ${message}`,
        });
      } catch {
        return Response.json(
          { error: "Invalid JSON body" },
          { status: 400 }
        );
      }
    }

    return new Response("Zinmira AI Worker is live!", {
      status: 200,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
