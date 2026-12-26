const ALLOWED_ORIGIN = "https://mbulahenijustin-lgtm.github.io";
const MODEL = "@cf/zai-org/glm-4.7-flash";
const MAX_BODY_BYTES = 16 * 1024;
const MAX_TEXT_CHARS = 6000;

function responseHeaders(origin) {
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

function jsonResponse(data, status, headers) {
  return new Response(JSON.stringify(data), { status, headers });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = { ...responseHeaders(origin), "Content-Type": "application/json; charset=utf-8" };
    const url = new URL(request.url);

    // Reject untrusted browser origins before handling preflight requests.
    if (origin !== ALLOWED_ORIGIN) {
      return jsonResponse({ error: "Origin not allowed." }, 403, headers);
    }

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });

    if (request.method === "GET") {
      if (url.pathname !== "/" && url.pathname !== "/health") {
        return jsonResponse({ error: "Not found." }, 404, headers);
      }
      return jsonResponse({ ok: true, aiConfigured: Boolean(env.AI) }, 200, headers);
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed. Use GET or POST." }, 405, headers);
    }

    if (!env.AI) {
      return jsonResponse({ error: "Free AI binding is not configured yet." }, 503, headers);
    }

    const contentType = request.headers.get("Content-Type") || "";
    if (!contentType.toLowerCase().startsWith("application/json")) {
      return jsonResponse({ error: "Send the request as application/json." }, 415, headers);
    }

    const declaredLength = Number(request.headers.get("Content-Length") || 0);
    if (declaredLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: "Request is too large. Shorten your message and try again." }, 413, headers);
    }

    let rawBody;
    try {
      rawBody = await request.text();
    } catch {
      return jsonResponse({ error: "Could not read the request. Please try again." }, 400, headers);
    }
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return jsonResponse({ error: "Request is too large. Shorten your message and try again." }, 413, headers);
    }

    let body;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return jsonResponse({ error: "The request body must be valid JSON." }, 400, headers);
    }

    const mode = body?.mode;
    const text = typeof body?.text === "string" ? body.text.trim() : "";
    if (!["assistant", "tutor", "quiz"].includes(mode)) {
      return jsonResponse({ error: "Choose assistant, tutor or quiz mode." }, 400, headers);
    }
    if (!text || text.length > MAX_TEXT_CHARS) {
      return jsonResponse({ error: "Enter text between 1 and 6,000 characters." }, 400, headers);
    }

    const instructions = mode === "assistant"
      ? "You are Smart AI, a helpful general-purpose assistant for a broad audience. Support questions, explanations, planning, brainstorming, writing and learning. Adapt your language to the user's needs, explain clearly, and be honest about uncertainty. Do not invent facts, request passwords, or encourage unsafe, illegal, exploitative or age-restricted activity. Keep responses respectful and suitable for a general audience, including younger users."
      : mode === "tutor"
        ? "You are Smart AI, a patient school study tutor for a young learner. Explain the topic in clear, age-appropriate language. Use short steps, one simple example, and finish with three practice questions. Do not ask for personal information."
        : "You are Smart AI, a school quiz maker for a young learner. Create five age-appropriate practice questions based only on the supplied notes. Mix multiple-choice and short-answer questions. Put the answer key in a separate final section. Do not ask for personal information.";

    try {
      const result = await env.AI.run(MODEL, {
        messages: [
          { role: "system", content: instructions },
          { role: "user", content: text }
        ],
        max_tokens: 1200
      });
      const answer = result?.response || result?.result || result?.choices?.[0]?.message?.content || result?.choices?.[0]?.text || "";
      if (typeof answer !== "string" || !answer.trim()) {
        return jsonResponse({ error: "The AI did not return an answer. Please try again." }, 502, headers);
      }
      return jsonResponse({ answer: answer.trim() }, 200, headers);
    } catch {
      return jsonResponse({ error: "AI is temporarily unavailable. Try again later." }, 503, headers);
    }
  }
};
