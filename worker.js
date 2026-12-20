
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405, headers: corsHeaders });
    }

    try {
      const { prompt } = await request.json();
      if (!prompt) {
        return Response.json({ ok: false, error: "prompt is required" }, { status: 400, headers: corsHeaders });
      }

      // અહીં તમારા પસંદ કરેલા AI endpoint પર env.AI_API_KEY સાથે fetch કરો
      return Response.json({ ok: true, reply: `Received: ${prompt}` }, { headers: corsHeaders });
    } catch {
      return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400, headers: corsHeaders });
    }
  },
};
