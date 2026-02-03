import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// Define the interface for the structured response
export interface StrategyResponse {
  executiveSummary: string;
  quickWin: {
    title: string;
    description: string;
    tool: string;
  };
  longTermPlay: {
    title: string;
    description: string;
  };
  roiAnalysis: {
    timeSaved: string;
    description: string;
  };
}

export const generateStrategy = async (industry: string, businessSize: string, painPoint: string): Promise<StrategyResponse | null> => {
  // Graceful fallback if no API key is present in the environment
  if (!apiKey) {
    console.warn("API Key missing. Returning mock data for demo purposes.");
    return {
      executiveSummary: "API Key missing. Displaying demo content. Automation is critical for scaling without headcount.",
      quickWin: {
        title: "Automate Lead Intake",
        description: "Connect your web forms to Slack and your CRM instantly.",
        tool: "Zapier + HubSpot"
      },
      longTermPlay: {
        title: "Autonomous Agent Swarm",
        description: "Deploy AI agents to handle level 1 support and initial sales qualification."
      },
      roiAnalysis: {
        timeSaved: "15-20 hours/week",
        description: "Reduction in manual data entry and email triage."
      }
    };
  }

  try {
    const prompt = `
      You are an expert Enterprise AI CTO.
      Analyze the following business profile:
      - Industry: ${industry}
      - Size: ${businessSize}
      - Core Pain Point: ${painPoint}

      Generate a specific automation strategy.
      1. Summary: A 1-sentence punchy diagnosis.
      2. Quick Win: A specific "Low Hanging Fruit" automation they can build in 24 hours. Be specific about tools (e.g. Zapier, Make, ChatGPT).
      3. Long Term Play: A strategic AI implementation for the next 6 months.
      4. ROI: Estimate time saved per week.
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveSummary: { type: Type.STRING },
            quickWin: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                tool: { type: Type.STRING },
              }
            },
            longTermPlay: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
              }
            },
            roiAnalysis: {
              type: Type.OBJECT,
              properties: {
                timeSaved: { type: Type.STRING },
                description: { type: Type.STRING },
              }
            },
          }
        }
      }
    });

    const jsonStr = response.text;
    if (!jsonStr) throw new Error("Empty response from AI");
    
    return JSON.parse(jsonStr) as StrategyResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};