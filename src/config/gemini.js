

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_KEY,   // 👈 NOW the key is directly used
});

async function main(prompt) {
  const result = await ai.models.generateContent({
    model: "gemini-2.5-flash-lite",
    contents: prompt
  });
  const text = result.candidates[0].content.parts[0].text;
  console.log(text);
  return text;
}

export default main;
