import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';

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

export const generateStrategy = async (industry: string, businessSize: string, painPoint: string, role: string, channel: string): Promise<StrategyResponse | null> => {
  // Graceful fallback if no API key is present in the environment
  if (!apiKey) {
    console.warn("API Key missing. Returning mock data for demo purposes.");
    return {
      executiveSummary: `As a ${role} in ${industry}, your focus is efficiency. Automation is critical for scaling without headcount in a ${businessSize} organization.`,
      quickWin: {
        title: "Automate Lead Intake",
        description: "Connect your web forms to Slack and your CRM instantly to reduce response time.",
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
    const ai = new GoogleGenAI({ apiKey });
    
    const prompt = `
      You are an expert Enterprise AI CTO.
      Analyze the following business profile:
      - Role of User: ${role}
      - Industry: ${industry}
      - Size: ${businessSize}
      - Core Pain Point: ${painPoint}
      - Preferred Communication Channel: ${channel}

      Generate a specific automation strategy tailored to this person's role.
      Note: The user prefers receiving info via ${channel}. 
      - If 'Slack', emphasize Slack-based alerts or bots in the Quick Win.
      - If 'Email', emphasize automated reporting or digest workflows.
      
      1. Summary: A 1-sentence punchy diagnosis addressing the ${role}.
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

    let jsonStr = response.text;
    if (!jsonStr) throw new Error("Empty response from AI");

    // Clean markdown code blocks if present
    jsonStr = jsonStr.replace(/```json\n?|\n?```/g, "").trim();
    
    return JSON.parse(jsonStr) as StrategyResponse;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};