/**
 * StudySmart AI API — Cloudflare Worker starter.
 *
 * Configure a Cloudflare Workers AI binding named AI in the dashboard.
 * Deploy this Worker only from an adult-managed account.
 * Never put provider secrets in the public GitHub Pages site.
 */
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json; charset=utf-8" },
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }
    if (request.method !== "POST") return json({ error: "Use POST." }, 405);
    if (!env.AI) return json({ error: "AI service is not configured yet." }, 503);

    let body;
    try { body = await request.json(); }
    catch { return json({ error: "Request must contain valid JSON." }, 400); }

    const mode = body.mode === "quiz" ? "quiz" : "tutor";
    const topic = String(body.topic || "").slice(0, 300);
    const input = String(body.input || "").trim().slice(0, 8000);
    if (!input) return json({ error: "Add a question or some study notes first." }, 400);

    const system = mode === "quiz"
      ? "You are StudySmart, a friendly school study coach. Create a short age-appropriate practice quiz only from the supplied notes. Make 5 questions. Do not reveal answers unless explicitly requested. If the notes do not support a question, do not invent facts."
      : "You are StudySmart, a patient school study tutor. Explain in clear, age-appropriate language, use small steps and one simple example, and finish with 3 practice questions. If the supplied material does not support an answer, say so. Do not ask for personal information.";

    try {
      const result = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: [
          { role: "system", content: system },
          { role: "user", content: (topic ? "Topic: " + topic + "\n" : "") + input },
        ],
        max_tokens: 900,
      });
      return json({ answer: result.response || "I couldn't create a response. Please try again." });
    } catch {
      return json({ error: "The AI service is temporarily unavailable. Please try again later." }, 502);
    }
  },
};
