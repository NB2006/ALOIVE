
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateLovePoem = async (keywords: string, tone: string = 'elegant') => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Write a short, high-end, sophisticated love poem for someone special based on these themes: ${keywords}. 
                Tone: ${tone}. Avoid clichés. Make it feel like modern luxury literature. 
                Keep it under 60 words. Language: Chinese (Simplified).`,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "在晨曦与夜幕的交界，我找到了所有未曾言说的温柔。";
  }
};
