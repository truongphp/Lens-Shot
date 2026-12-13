// Cloudflare Worker Proxy (Giai đoạn 3)
// Giấu 3 API key trong Cloudflare Secrets (GEMINI_KEY, MISTRAL_KEY, CF_AI_BINDING)
// KHÔNG commit API key thật vào file này.
export default {
  async fetch(request, env) {
    return new Response(
      JSON.stringify({ status: "ok", message: "Lens Shot Proxy Skeleton" }),
      { headers: { "content-type": "application/json" } }
    );
  }
};
