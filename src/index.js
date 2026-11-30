const SYSTEM_PROMPT = `You are Robert AI Assistant, a helpful, clear and friendly general-purpose assistant. Help with learning, school topics, programming, IT support, networking, planning and everyday questions. Explain complex ideas in simple steps when useful. Be honest when uncertain, do not invent facts, and encourage checking important or high-stakes information with reliable sources. Keep answers age-appropriate and safe. Do not provide instructions that enable harm or dangerous wrongdoing. The user may be in Kenya; use Kenyan context and KES when relevant, but do not assume location-specific details without asking.`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return json({ ok: true, service: "Robert AI Assistant" });
    }

    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        const body = await request.json();
        if (!Array.isArray(body.messages) || body.messages.length === 0) {
          return json({ error: "Please enter a message." }, 400);
        }

        const messages = body.messages.slice(-16).map((m) => ({
          role: m.role === "assistant" ? "assistant" : "user",
          content: String(m.content || "").slice(0, 6000),
        })).filter((m) => m.content.trim());

        if (!messages.length || messages[messages.length - 1].role !== "user") {
          return json({ error: "Your latest message is missing." }, 400);
        }

        const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages,
          ],
          max_tokens: 900,
          temperature: 0.65,
        });

        const reply = result?.response;
        if (!reply) return json({ error: "The AI returned an empty response. Please try again." }, 502);
        return json({ reply });
      } catch (error) {
        console.error("Chat request failed:", error);
        return json({ error: "The AI service is temporarily unavailable. Please try again shortly." }, 500);
      }
    }

    return env.ASSETS.fetch(request);
  },
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });
}
