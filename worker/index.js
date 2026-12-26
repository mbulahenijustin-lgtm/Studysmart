const ALLOWED_ORIGIN = "https://mbulahenijustin-lgtm.github.io";
const MODEL = "@cf/zai-org/glm-4.7-flash";

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin"
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = { ...cors(origin), "Content-Type": "application/json" };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (origin !== ALLOWED_ORIGIN) return new Response(JSON.stringify({ error: "Origin not allowed." }), { status: 403, headers });
    if (request.method === "GET") return new Response(JSON.stringify({ ok: true, aiConfigured: Boolean(env.AI) }), { status: 200, headers });
    if (request.method !== "POST") return new Response(JSON.stringify({ error: "Use GET or POST." }), { status: 405, headers });
    if (!env.AI) return new Response(JSON.stringify({ error: "Free AI binding is not configured yet." }), { status: 503, headers });

    try {
      const body = await request.json();
      const mode = body?.mode;
      const text = typeof body?.text === "string" ? body.text.trim() : "";
      if (!["assistant", "tutor", "quiz"].includes(mode)) return new Response(JSON.stringify({ error: "Choose assistant, tutor or quiz mode." }), { status: 400, headers });
      if (!text || text.length > 6000) return new Response(JSON.stringify({ error: "Enter text between 1 and 6,000 characters." }), { status: 400, headers });

      const instructions = mode === "assistant"
        ? "You are Smart AI, a helpful general-purpose assistant for a broad audience. Support questions, explanations, planning, brainstorming, writing and learning. Adapt your language to the user's needs, explain clearly, and be honest about uncertainty. Do not invent facts, request passwords, or encourage unsafe, illegal, exploitative or age-restricted activity. Keep responses respectful and suitable for a general audience, including younger users."
        : mode === "tutor"
          ? "You are Smart AI, a patient school study tutor for a young learner. Explain the topic in clear, age-appropriate language. Use short steps, one simple example, and finish with three practice questions. Do not ask for personal information."
          : "You are Smart AI, a school quiz maker for a young learner. Create five age-appropriate practice questions based only on the supplied notes. Mix multiple-choice and short-answer questions. Put the answer key in a separate final section. Do not ask for personal information.";

      const result = await env.AI.run(MODEL, {
        messages: [
          { role: "system", content: instructions },
          { role: "user", content: text }
        ],
        max_tokens: 1200
      });
      const answer = result?.response || result?.result || "";
      if (typeof answer !== "string" || !answer.trim()) {
        return new Response(JSON.stringify({ error: "The AI did not return an answer. Please try again." }), { status: 502, headers });
      }
      return new Response(JSON.stringify({ answer: answer.trim() }), { status: 200, headers });
    } catch {
      return new Response(JSON.stringify({ error: "AI is temporarily unavailable. Try again later." }), { status: 503, headers });
    }
  }
};
