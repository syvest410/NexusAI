import generateStrategy from "./generate-strategy.js";

export default async function handler(req: any, res: any) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }

  let apiStatus = 0;
  let apiPayload: any;
  const internalResponse = {
    status(code: number) {
      apiStatus = code;
      return this;
    },
    setHeader() {
      return this;
    },
    json(payload: unknown) {
      apiPayload = payload;
      return this;
    }
  };

  try {
    await generateStrategy({
      method: "POST",
      headers: req.headers,
      body: {
        industry: "local plumbing services",
        businessSize: "5-10 employees",
        painPoint: "missed enquiries outside business hours",
        role: "Owner",
        channel: "Email"
      }
    }, internalResponse as any);
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: error instanceof Error ? error.message : "Unhandled strategy test error."
    });
  }

  if (apiStatus !== 200 || !apiPayload || typeof apiPayload.executiveSummary !== "string") {
    return res.status(apiStatus || 502).json({
      ok: false,
      apiStatus: apiStatus || 502,
      error: apiPayload?.error || "Strategy smoke test failed."
    });
  }

  return res.status(200).json({
    ok: true,
    apiStatus,
    summaryLength: apiPayload.executiveSummary.length,
    quickWinTitle: apiPayload.quickWin?.title || null
  });
}
