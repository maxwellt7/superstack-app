import Groq from "groq-sdk";

let _groq: Groq | null = null;

export const groq = new Proxy({} as Groq, {
  get(_, prop) {
    if (!_groq) {
      _groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    }
    return (_groq as any)[prop];
  },
});
