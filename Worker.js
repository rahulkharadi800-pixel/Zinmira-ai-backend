
export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    if (request.method === "GET") {
      return new Response(
        JSON.stringify({
          app: "ZINMIRA AI",
          status: "Online"
        }),
        {
          headers: {
            ...cors,
            "Content-Type": "application/json"
          }
        }
      );
    }

    if (request.method === "POST") {
      try {
        const data = await request.json();

        if (!data.message) {
          return new Response(
            JSON.stringify({ error: "Message required" }),
            {
              status: 400,
              headers: {
                ...cors,
                "Content-Type": "application/json"
              }
            }
          );
        }

        return new Response(
          JSON.stringify({
            answer: "ZINMIRA AI Backend is working. Gemini connection is pending."
          }),
          {
            headers: {
              ...cors,
              "Content-Type": "application/json"
            }
          }
        );
      } catch {
        return new Response(
          JSON.stringify({ error: "Invalid JSON" }),
          {
            status: 400,
            headers: {
              ...cors,
              "Content-Type": "application/json"
            }
          }
        );
      }
    }

    return new Response("Method Not Allowed", {
      status: 405,
      headers: cors
    });
  }
};

