export interface AffiliateLink {
  url: string;
  name: string;
  description?: string;
  trackingCategory: string;
}

export const AFFILIATE_LINKS: Record<string, AffiliateLink> = {
  // TIER 1: Core Money Makers (High Retention / High Ticket)
  "gohighlevel": {
    url: "https://www.gohighlevel.com/", 
    name: "HighLevel",
    description: "The #1 All-In-One Sales & Marketing Automation Platform",
    trackingCategory: "CRM"
  },
  "hubspot": {
    url: "https://www.hubspot.com/",
    name: "HubSpot",
    description: "Enterprise-Grade CRM & Marketing Suite",
    trackingCategory: "CRM"
  },
  "customgpt": {
    url: "https://customgpt.ai/",
    name: "CustomGPT.ai",
    description: "Business-Grade AI Chatbot Trained on Your Data",
    trackingCategory: "AI Support"
  },

  // TIER 2: Authority & Traffic (Supporting Tools)
  "surfer": {
    url: "https://surferseo.com/",
    name: "Surfer SEO",
    description: "AI-Driven SEO Strategy & Content Intelligence",
    trackingCategory: "SEO"
  },
  "adcreative": {
    url: "https://adcreative.ai/",
    name: "AdCreative.ai",
    description: "High-Conversion Ad Creative Automation",
    trackingCategory: "AdTech"
  }
};