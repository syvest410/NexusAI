import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import { ArrowUpRight, Check, Zap, Shield, BarChart, Users } from 'lucide-react';

const systems = [
  {
    title: "The Growth Engine (CRM + Sales)",
    description: "Capture leads, automate follow-ups, and close deals while you sleep. This is the heart of your business.",
    icon: <Zap className="w-6 h-6 text-yellow-500" />,
    recommendations: [
      {
        id: "gohighlevel",
        name: "HighLevel",
        badge: "Best for SMBs",
        summary: "The ultimate 'Business in a Box'. Replaces Calendly, Mailchimp, ClickFunnels, and more.",
        roi: "Saves ~$400/mo in software subscriptions.",
        features: ["Unified Inbox (SMS/Email/FB)", "Automated Appointment Booking", "AI Sales Bot Included"]
      },
      {
        id: "hubspot",
        name: "HubSpot",
        badge: "Enterprise Scale",
        summary: "The gold standard for scaling teams. Infinite customization and robust reporting.",
        roi: "Increases sales team velocity by 30%.",
        features: ["Deep Data Analytics", "Enterprise Security", "Advanced Lead Scoring"]
      }
    ]
  },
  {
    title: "The Support System (24/7 Service)",
    description: "Clone your best support agent. Provide instant answers on your website without hiring night shifts.",
    icon: <Shield className="w-6 h-6 text-green-500" />,
    recommendations: [
      {
        id: "customgpt",
        name: "CustomGPT.ai",
        badge: "Top Rated",
        summary: "Ingest your sitemap, PDFs, and docs to create a hallucination-free business chatbot.",
        roi: "Deflects 80% of Level 1 support tickets.",
        features: ["Zero-Code Setup", "Citations for Accuracy", "Brand Tone Customization"]
      }
    ]
  },
  {
    title: "The Traffic System (Ads & SEO)",
    description: "Feed your growth engine with high-quality traffic using AI-optimized assets.",
    icon: <BarChart className="w-6 h-6 text-blue-500" />,
    recommendations: [
      {
        id: "surfer",
        name: "Surfer SEO",
        badge: "Organic Growth",
        summary: "Don't guess what ranks. Surfer analyzes top results and tells you exactly what to write.",
        roi: "drives consistent free traffic worth thousands.",
        features: ["SERP Analyzer", "Content Editor", "Keyword Research"]
      },
      {
        id: "adcreative",
        name: "AdCreative.ai",
        badge: "Paid Scale",
        summary: "Generate hundreds of high-converting ad creatives in seconds for FB, IG, and Google.",
        roi: "14x higher conversion rates on average.",
        features: ["Brand Consistent Designs", "Conversion Scoring", "Multi-Platform Resize"]
      }
    ]
  }
];

const Solutions: React.FC = () => {
  return (
    <Layout>
      <SEOHead 
        title="AI Automation Solutions | NexusAI" 
        description="Our curated stack of enterprise-grade AI platforms. We prioritize ROI, security, and scalability over hype."
      />
      
      <div className="bg-dark-900 py-20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Automation Ecosystems</h1>
          <p className="text-brand-100 max-w-3xl mx-auto text-xl leading-relaxed">
            We don't sell "tools". We implement <strong>systems</strong>. <br className="hidden md:block" />
            Below is the exact tech stack we use to scale businesses to 7 & 8 figures.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">
        {systems.map((system, idx) => (
          <div key={idx} className="relative">
            <div className="flex items-center space-x-4 mb-8">
              <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100">
                {system.icon}
              </div>
              <div>
                <h2 className="text-3xl font-bold text-dark-900">{system.title}</h2>
                <p className="text-gray-600 mt-1 text-lg">{system.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {system.recommendations.map((rec, rIdx) => (
                <div key={rIdx} className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:border-brand-200 transition-all duration-300 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-dark-900">{rec.name}</h3>
                      <span className="inline-block mt-2 bg-brand-50 text-brand-700 text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">
                        {rec.badge}
                      </span>
                    </div>
                    <Link 
                      to={`/go/${rec.id}`}
                      target="_blank"
                      className="bg-gray-50 hover:bg-brand-50 text-gray-400 hover:text-brand-600 p-2 rounded-full transition-colors"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </Link>
                  </div>
                  
                  <p className="text-gray-700 font-medium mb-4 text-lg">
                    {rec.summary}
                  </p>
                  
                  <div className="bg-green-50 border border-green-100 p-4 rounded-xl mb-6">
                    <p className="text-green-800 text-sm font-semibold flex items-center">
                      <BarChart className="w-4 h-4 mr-2" /> ROI Impact: {rec.roi}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8 flex-grow">
                    {rec.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center text-gray-600 text-sm">
                        <Check className="w-4 h-4 text-brand-500 mr-3 flex-shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-4 mt-auto">
                    <Link 
                      to={`/go/${rec.id}`}
                      className="flex-1 bg-dark-900 text-white font-bold py-3 rounded-lg text-center hover:bg-brand-600 transition-colors shadow-lg shadow-gray-200"
                    >
                      View Platform
                    </Link>
                    <Link 
                      to="/strategy-call"
                      className="flex-1 border-2 border-gray-100 text-gray-600 font-bold py-3 rounded-lg text-center hover:border-brand-200 hover:text-brand-600 transition-colors"
                    >
                      Book Setup
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Upsell Section */}
        <div className="bg-brand-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
           <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
           <div className="relative z-10">
             <h2 className="text-3xl font-bold mb-4">Overwhelmed by the options?</h2>
             <p className="text-brand-100 max-w-2xl mx-auto mb-8 text-lg">
               You don't need to be a software engineer to automate your business. 
               We offer "Done-For-You" implementation packages where we build, test, and hand over the keys.
             </p>
             <Link to="/strategy-call" className="inline-flex items-center bg-white text-brand-900 font-bold py-4 px-10 rounded-xl hover:bg-brand-50 transition-colors shadow-xl">
               <Users className="w-5 h-5 mr-2" />
               Talk to an Architect
             </Link>
           </div>
        </div>
      </div>
    </Layout>
  );
};

export default Solutions;