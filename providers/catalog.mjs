// Research inventory only. No current free quotas or adapter availability asserted.
export const catalog = [
  {
    "id": "procedural",
    "name": "Built-in Sprite Lab",
    "kind": "local",
    "ops": [
      "sprite.generate",
      "sprite.validate",
      "sprite.atlas"
    ],
    "status": "prototype",
    "docs": ""
  },
  {
    "id": "gemini",
    "name": "Google Gemini",
    "kind": "cloud",
    "ops": [
      "text.plan",
      "text.dialogue",
      "code.assist",
      "image.analyze",
      "audio.generate"
    ],
    "status": "research",
    "docs": "https://ai.google.dev/gemini-api/docs/pricing"
  },
  {
    "id": "groq",
    "name": "Groq",
    "kind": "cloud",
    "ops": [
      "text.plan",
      "text.dialogue",
      "code.assist",
      "audio.transcribe"
    ],
    "status": "research",
    "docs": "https://console.groq.com/docs/rate-limits"
  },
  {
    "id": "openrouter",
    "name": "OpenRouter",
    "kind": "cloud",
    "ops": [
      "text.plan",
      "text.dialogue",
      "code.assist"
    ],
    "status": "research",
    "docs": "https://openrouter.ai/docs"
  },
  {
    "id": "cloudflare",
    "name": "Cloudflare Workers AI",
    "kind": "cloud",
    "ops": [
      "text.plan",
      "image.generate",
      "audio.transcribe"
    ],
    "status": "research",
    "docs": "https://developers.cloudflare.com/workers-ai/platform/pricing/"
  },
  {
    "id": "pollinations",
    "name": "Pollinations",
    "kind": "cloud",
    "ops": [
      "image.generate",
      "text.plan"
    ],
    "status": "research",
    "docs": "https://pollinations.ai/"
  },
  {
    "id": "ollama",
    "name": "Ollama",
    "kind": "local",
    "ops": [
      "text.plan",
      "text.dialogue",
      "code.assist"
    ],
    "status": "research",
    "docs": "https://github.com/ollama/ollama"
  },
  {
    "id": "llamacpp",
    "name": "llama.cpp",
    "kind": "local",
    "ops": [
      "text.plan",
      "text.dialogue",
      "code.assist"
    ],
    "status": "research",
    "docs": "https://github.com/ggml-org/llama.cpp"
  },
  {
    "id": "comfyui",
    "name": "ComfyUI",
    "kind": "local",
    "ops": [
      "image.generate",
      "video.generate"
    ],
    "status": "research",
    "docs": "https://github.com/Comfy-Org/ComfyUI"
  },
  {
    "id": "sdcpp",
    "name": "stable-diffusion.cpp",
    "kind": "local",
    "ops": [
      "image.generate"
    ],
    "status": "research",
    "docs": "https://github.com/leejet/stable-diffusion.cpp"
  },
  {
    "id": "rembg",
    "name": "rembg",
    "kind": "local",
    "ops": [
      "image.remove-background"
    ],
    "status": "research",
    "docs": "https://github.com/danielgatis/rembg"
  },
  {
    "id": "piper",
    "name": "Piper",
    "kind": "local",
    "ops": [
      "audio.generate"
    ],
    "status": "research",
    "docs": "https://github.com/OHF-Voice/piper1-gpl"
  },
  {
    "id": "whispercpp",
    "name": "whisper.cpp",
    "kind": "local",
    "ops": [
      "audio.transcribe"
    ],
    "status": "research",
    "docs": "https://github.com/ggml-org/whisper.cpp"
  },
  {
    "id": "blender",
    "name": "Blender",
    "kind": "local",
    "ops": [
      "model.generate",
      "animation.render"
    ],
    "status": "research",
    "docs": "https://www.blender.org/"
  },
  {
    "id": "openai",
    "name": "OpenAI",
    "kind": "cloud",
    "ops": [
      "text.plan",
      "text.dialogue",
      "code.assist",
      "image.generate",
      "audio.generate"
    ],
    "status": "research",
    "docs": "https://platform.openai.com/docs"
  },
  {
    "id": "meshy",
    "name": "Meshy",
    "kind": "cloud",
    "ops": [
      "model.generate"
    ],
    "status": "research",
    "docs": "https://www.meshy.ai/"
  },
  {
    "id": "tripo",
    "name": "Tripo",
    "kind": "cloud",
    "ops": [
      "model.generate"
    ],
    "status": "research",
    "docs": "https://www.tripo3d.ai/"
  },
  {
    "id": "runway",
    "name": "Runway",
    "kind": "cloud",
    "ops": [
      "video.generate"
    ],
    "status": "research",
    "docs": "https://runwayml.com/"
  },
  {
    "id": "elevenlabs",
    "name": "ElevenLabs",
    "kind": "cloud",
    "ops": [
      "audio.generate"
    ],
    "status": "research",
    "docs": "https://elevenlabs.io/"
  },
  {
    "id": "azure-speech",
    "name": "Azure Speech",
    "kind": "cloud",
    "ops": [
      "audio.generate",
      "audio.transcribe"
    ],
    "status": "research",
    "docs": "https://azure.microsoft.com/en-us/products/ai-services/ai-speech"
  },
  {
    "id": "custom",
    "name": "Custom provider",
    "kind": "cloud",
    "ops": [],
    "status": "research",
    "docs": ""
  }
];
