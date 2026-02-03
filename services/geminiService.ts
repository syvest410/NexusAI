import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateStrategy = async (industry: string, businessSize: string, painPoint: string): Promise<string> => {
  if (!apiKey) {
    return "API Key not configured. Please contact support.";
  }

  try {
    const prompt = `
      You are a senior AI automation consultant. 
      Create a brief, high-impact AI implementation strategy for a ${businessSize} business in the ${industry} industry.
      They are struggling with: "${painPoint}".
      
      Structure the response with:
      1. Immediate Win (Low hanging fruit automation)
      2. Strategic Implementation (Mid-term goal)
      3. ROI Projection (Estimated time saved or efficiency gain)
      
      Keep it professional, concise, and persuasive (under 300 words). 
      Format with clear headings. Do not use markdown bolding, just plain text with line breaks.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Unable to generate strategy at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while generating your strategy. Please try again later.";
  }
};