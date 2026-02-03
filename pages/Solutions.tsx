import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import { ArrowUpRight } from 'lucide-react';

const solutions = [
  {
    id: "ai-chatbot",
    category: "Customer Support",
    title: "AI Chatbot Agents",
    description: "Train a custom GPT on your company data to answer 80% of support queries instantly.",
    features: ["24/7 Availability", "Multi-language Support", "Seamless Human Handoff"],
    tags: ["Service", "Implementation"]
  },
  {
    id: "predictive-crm",
    category: "Sales Automation",
    title: "Predictive CRM Integration",
    description: "Connect your lead sources directly to your CRM with automated scoring and follow-up sequences.",
    features: ["Lead Scoring", "Auto-Scheduling", "Email Nurturing"],
    tags: ["SaaS Partnership", "HubSpot/Salesforce"]
  },
  {
    id: "content-scale",
    category: "Content & Marketing",
    title: "Content Scale Engine",
    description: "Generate SEO-optimized blog posts, social media captions, and newsletters in minutes, not days.",
    features: ["SEO Optimization", "Brand Voice Cloning", "Auto-Publishing"],
    tags: ["Tool", "Affiliate"]
  },
  {
    id: "doc-processing",
    category: "Operations",
    title: "Document Processing Pipeline",
    description: "Automate invoice extraction, contract review, and data entry tasks with 99% accuracy.",
    features: ["OCR Technology", "Quickbooks Integration", "Audit Trails"],
    tags: ["Enterprise", "Custom"]
  }
];

const Solutions: React.FC = () => {
  return (
    <Layout>
      <SEOHead 
        title="AI Automation Solutions & Tools" 
        description="Explore our curated list of AI automation services and software for business growth."
      />
      
      <div className="bg-dark-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Automation Solutions</h1>
          <p className="text-brand-100 max-w-2xl mx-auto text-lg">
            Whether you need a full-service implementation or the right tools to build it yourself, we have the roadmap.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((sol, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-brand-600 font-semibold text-sm bg-brand-50 px-3 py-1 rounded-full">
                  {sol.category}
                </span>
                <span className="text-xs text-gray-400 font-mono border border-gray-200 px-2 py-0.5 rounded">
                  {sol.tags[0]}
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-dark-900 mb-3 group-hover:text-brand-600 transition-colors">
                {sol.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {sol.description}
              </p>
              
              <div className="mb-8">
                <h4 className="text-sm font-bold text-gray-900 mb-2 uppercase tracking-wide">Key Benefits</h4>
                <ul className="space-y-2">
                  {sol.features.map((f, i) => (
                    <li key={i} className="flex items-center text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-brand-500 rounded-full mr-2"></div>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Link 
                to={`/go/${sol.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center bg-white border-2 border-brand-600 text-brand-600 font-bold py-3 px-6 rounded-lg hover:bg-brand-600 hover:text-white transition-all group-hover:shadow-md"
              >
                Learn More
                <ArrowUpRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Solutions;