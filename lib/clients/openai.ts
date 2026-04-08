import OpenAI from "openai";

let _openai: OpenAI | null = null;

export function getOpenAIClient(): OpenAI {
  if (!_openai) {
    _openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY!,
    });
  }
  return _openai;
}

// Re-export for backward compatibility — accessed at runtime, not build time
export const openai = new Proxy({} as OpenAI, {
  get(_, prop) {
    return (getOpenAIClient() as any)[prop];
  },
});
