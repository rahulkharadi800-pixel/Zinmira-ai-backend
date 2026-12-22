

export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method === "GET") {
      return Response.json({
        app: "ZINMIRA AI",
        status: "Online",
        message: "Gemini AI Backend is ready"
      }, { headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return Response.json(
        { error: "Method Not Allowed" },
        { status: 405, headers: corsHeaders }
      );
    }

    try {
      if (!env.GEMINI_API_KEY) {
        throw new Error("Gemini API key is missing");
      }

      const body = await request.json();
      const prompt = body.prompt;

      if (!prompt || typeof prompt !== "string") {
        return Response.json(
          { ok: false, error: "Please enter a prompt" },
          { status: 400, headers: corsHeaders }
        );
      }

      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            contents: [{
              parts: [{ text: prompt }]
            }]
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        return Response.json({
          ok: false,
          error: data.error?.message || "Gemini API error"
        }, {
          status: 502,
          headers: corsHeaders
        });
      }

      const reply =
        data.candidates?.[0]?.content?.parts
          ?.map(part => part.text || "")
          .join("") || "No reply received";

      return Response.json({
        ok: true,
        reply: reply
      }, { headers: corsHeaders });

    } catch (error) {
      return Response.json({
        ok: false,
        error: error.message || "Server error"
      }, {
        status: 500,
        headers: corsHeaders
      });
    }
  }
};
