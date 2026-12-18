# Zinmira-ai-backend
Zinmira ai Assistant Backend 

export default {
  async fetch(request, env) {

    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: cors
      });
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
        const body = await request.json();

        if (!body.message) {
          return new Response(
            JSON.stringify({
              error: "Message required"
            }),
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
            app: "ZINMIRA AI",
            message: body.message,
            reply: "Hello! I am ZINMIRA AI. How can I help you?"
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
          JSON.stringify({
            error: "Invalid request"
          }),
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

    return new Response("Method not allowed", {
      status: 405,
      headers: cors
    });
  }
};
