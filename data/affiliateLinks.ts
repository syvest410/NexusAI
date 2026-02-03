export interface AffiliateLink {
  url: string;
  name: string;
  description?: string;
}

export const AFFILIATE_LINKS: Record<string, AffiliateLink> = {
  "ai-chatbot": {
    url: "https://www.intercom.com/ai-bot",
    name: "Intercom AI",
    description: "AI-first customer service platform"
  },
  "predictive-crm": {
    url: "https://www.hubspot.com/products/crm",
    name: "HubSpot CRM",
    description: "Customer relationship management platform"
  },
  "content-scale": {
    url: "https://jasper.ai/",
    name: "Jasper AI",
    description: "AI marketing copilot"
  },
  "doc-processing": {
    url: "https://www.docparser.com/",
    name: "Docparser",
    description: "Document parsing automation"
  }
};