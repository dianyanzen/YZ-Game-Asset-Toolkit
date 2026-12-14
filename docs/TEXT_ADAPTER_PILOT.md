# Optional text AI adapter pilot

Ollama loopback chat and Google Gemini generateContent request/response adapters, with injected transport and explicit approval proof. No built-in live transport, network calls, or API key persistence. This cannot be treated as a security boundary by itself: trusted dispatcher must verify actual account/quote/model, bind approval to the exact job and recheck immediately before dispatch. Offline Ollama requires a verified downloaded local model, cloud disabled and verified egress restriction; localhost alone does not imply offline inference. Gemini zero-cost requires verified provider-enforced free-only state; unknown cost stays blocked. No current model or quota assumed. Credentials must come from a reviewed local OS-backed vault, never project JSON or browser localStorage. Errors from transport are redacted; the actual transport must also avoid logging headers and request bodies. No silent fallback or retries.

16/16 synthetic checks passed in V8; no live model, account, provider-enforced cost control, OS vault or transport integration tested. This is a developer adapter pilot, not a user-ready AI integration.

References: https://docs.ollama.com/api/chat ; https://github.com/ollama/ollama/blob/main/docs/faq.mdx ; https://ai.google.dev/api/generate-content
