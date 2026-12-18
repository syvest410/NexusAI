import { GoogleGenAI, Type } from "@google/genai";

const MAX_FIELD_LENGTH = 500;
const allowedChannels = new Set(["Email", "Slack", "PDF"]);

function isText(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0 && value.length <= MAX_FIELD_LENGTH;
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "The strategy service is not configured yet." });
  }

  const body = req.body ?? {};
  const { industry, businessSize, painPoint, role, channel } = body;

  if (
    !isText(industry) ||
    !isText(businessSize) ||
    !isText(painPoint) ||
    !isText(role) ||
    typeof channel !== "string" ||
    !allowedChannels.has(channel)
  ) {
    return res.status(400).json({ error: "Please provide valid strategy details." });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = [
      "You are a practical AI and automation consultant for small and medium-sized businesses.",
      "Give realistic, specific advice. Do not promise guaranteed savings or results.",
      "Analyze this business profile:",
      `Role: ${role}`,
      `Industry: ${industry}`,
      `Company size: ${businessSize}`,
      `Main bottleneck: ${painPoint}`,
      `Preferred format: ${channel}`,
      "Return a concise executive summary, one achievable quick win, one longer-term opportunity, and a clearly qualified estimate of possible time savings."
    ].join("\n");

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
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
                tool: { type: Type.STRING }
              },
              required: ["title", "description", "tool"]
            },
            longTermPlay: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["title", "description"]
            },
            roiAnalysis: {
              type: Type.OBJECT,
              properties: {
                timeSaved: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["timeSaved", "description"]
            }
          },
          required: ["executiveSummary", "quickWin", "longTermPlay", "roiAnalysis"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      return res.status(502).json({ error: "The AI service returned an empty response. Please try again." });
    }

    const result = JSON.parse(text);
    return res.status(200).json(result);
  } catch (error) {
    console.error("Strategy generation failed:", error);
    return res.status(502).json({ error: "We couldn't generate a strategy right now. Please try again later." });
  }
}
