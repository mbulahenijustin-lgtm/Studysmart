const ALLOWED_ORIGIN = "https://mbulahenijustin-lgtm.github.io";
const MODEL = "gpt-4.1-mini";

function cors(origin) {
  return {
    "Access-Control-Allow-Origin": origin === ALLOWED_ORIGIN ? ALLOWED_ORIGIN : "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = { ...cors(origin), "Content-Type": "application/json" };
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (origin !== ALLOWED_ORIGIN) return new Response(JSON.stringify({ error: "Origin not allowed." }), { status: 403, headers });
    if (request.method !== "POST") return new Response(JSON.stringify({ error: "Use POST." }), { status: 405, headers });
    if (!env.OPENAI_API_KEY) return new Response(JSON.stringify({ error: "AI service is not configured yet." }), { status: 503, headers });

    try {
      const body = await request.json();
      const mode = body?.mode;
      const text = typeof body?.text === "string" ? body.text.trim() : "";
      if (!["tutor", "quiz"].includes(mode)) return new Response(JSON.stringify({ error: "Choose tutor or quiz mode." }), { status: 400, headers });
      if (!text || text.length > 6000) return new Response(JSON.stringify({ error: "Enter text between 1 and 6,000 characters." }), { status: 400, headers });

      const instructions = mode === "tutor"
        ? "You are StudySmart, a patient school study tutor. Explain the student's topic in clear, age-appropriate language. Use short steps, one simple example, and finish with three practice questions. Do not ask for personal information."
        : "You are StudySmart, a school quiz maker. Create five age-appropriate practice questions based only on the supplied notes. Mix multiple-choice and short-answer questions. Put the answer key in a separate final section so the student can hide it while practising. Do not ask for personal information.";

      const upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: MODEL,
          instructions,
          input: text,
          max_output_tokens: 900
        })
      });
      const data = await upstream.json();
      if (!upstream.ok) return new Response(JSON.stringify({ error: "The AI service could not complete that request. Try again later." }), { status: 502, headers });
      const answer = (data.output || []).flatMap(item => item.content || []).filter(item => item.type === "output_text").map(item => item.text).join("\n").trim();
      if (!answer) return new Response(JSON.stringify({ error: "The AI returned an empty answer. Please try again." }), { status: 502, headers });
      return new Response(JSON.stringify({ answer }), { status: 200, headers });
    } catch {
      return new Response(JSON.stringify({ error: "Invalid request. Please try again." }), { status: 400, headers });
    }
  }
};
