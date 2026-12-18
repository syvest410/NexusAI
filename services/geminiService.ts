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

export const generateStrategy = async (
  industry: string,
  businessSize: string,
  painPoint: string,
  role: string,
  channel: string
): Promise<StrategyResponse | null> => {
  try {
    const response = await fetch("/api/generate-strategy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ industry, businessSize, painPoint, role, channel })
    });

    if (!response.ok) {
      const error = await response.json().catch(() => null);
      console.error("Strategy API request failed:", error?.error ?? response.statusText);
      return null;
    }

    return await response.json() as StrategyResponse;
  } catch (error) {
    console.error("Strategy API request failed:", error);
    return null;
  }
};
