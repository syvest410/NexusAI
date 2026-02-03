import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, BarChart3, Users, Clock } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import ROICalculator from '../components/ROICalculator';
import StrategyGenerator from '../components/StrategyGenerator';

const Home: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "NexusAI",
    "url": "https://nexusai.demo",
    "logo": "https://picsum.photos/200/200",
    "description": "Enterprise AI Automation Solutions for SMBs."
  };

  return (
    <Layout>
      <SEOHead 
        title="Automate Your Business with Proven AI Systems" 
        description="NexusAI helps small and mid-size businesses scale operations, reduce overhead, and improve customer experience through custom AI automation workflows."
        schema={schema}
      />

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-50 text-brand-600 text-sm font-medium mb-6 border border-brand-100">
              <span className="flex h-2 w-2 rounded-full bg-brand-500 mr-2"></span>
              Accepting New Enterprise Clients for Q4
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-dark-900 tracking-tight mb-6">
              Scale Your Operations <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400">Without Hiring More Staff</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              We build custom AI ecosystems that automate your sales, support, and workflows. Stop trading time for money.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/strategy-call" className="flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl text-white bg-brand-600 hover:bg-brand-700 transition-all shadow-xl shadow-brand-500/20">
                Book Free Strategy Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/solutions" className="flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl text-dark-900 bg-white border border-gray-200 hover:bg-gray-50 transition-all">
                Explore Solutions
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-400">No credit card required • 15-min discovery call</p>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-10 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-wider mb-8">Trusted by forward-thinking companies</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Placeholders for logos */}
             {[1, 2, 3, 4, 5].map((i) => (
               <div key={i} className="flex justify-center items-center">
                 <div className="h-8 w-32 bg-gray-300 rounded"></div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Value Prop / Explainer */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-6">Why Businesses Are Switching to AI Now</h2>
              <p className="text-lg text-gray-600 mb-8">
                The traditional scaling model is broken. Hiring is expensive, slow, and risky. AI allows you to clone your best employees and run them 24/7 at a fraction of the cost.
              </p>
              <ul className="space-y-4">
                {[
                  "Reduce operational costs by up to 60%",
                  "Instant response times for customer support (24/7)",
                  "Automated lead nurturing and appointment setting",
                  "Error-free data entry and processing"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-brand-100 rounded-3xl transform rotate-3"></div>
              <img 
                src="https://picsum.photos/800/600?grayscale" 
                alt="AI Dashboard Workflow" 
                className="relative rounded-2xl shadow-2xl border border-gray-100"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lead Magnet: Strategy Generator */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <StrategyGenerator />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-4">Complete Automation Ecosystem</h2>
            <p className="text-gray-600 text-lg">We don't just give you a tool. We build the entire machine.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Zap className="h-8 w-8 text-brand-500" />, title: "Intelligent CRM", desc: "Auto-update deals, track conversations, and score leads without lifting a finger." },
              { icon: <Users className="h-8 w-8 text-brand-500" />, title: "AI Staff Augmentation", desc: "Deploy AI agents to handle support tickets, scheduling, and basic inquiries." },
              { icon: <BarChart3 className="h-8 w-8 text-brand-500" />, title: "Predictive Analytics", desc: "Know exactly which leads will close and where your revenue is coming from." },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100">
                <div className="bg-brand-50 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <ROICalculator />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-dark-900 mb-6">Math That Makes Sense</h2>
              <p className="text-lg text-gray-600 mb-6">
                Most businesses are overpaying for repetitive tasks. See how much you could save in year one by automating just 30% of your operational workflow.
              </p>
              <div className="flex items-center space-x-4 text-gray-700 font-medium">
                <Clock className="h-5 w-5 text-brand-500" />
                <span>Implementation takes 2-4 weeks</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-brand-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Future-Proof Your Business?</h2>
          <p className="text-brand-100 text-lg mb-10 max-w-2xl mx-auto">
            Schedule a free consultation. We'll audit your current workflow and show you exactly where AI can add value.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link to="/strategy-call" className="bg-white text-brand-600 font-bold py-4 px-8 rounded-xl hover:bg-brand-50 transition-colors shadow-lg">
                Book Your Strategy Session
              </Link>
              <Link to="/case-studies" className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-xl hover:bg-white/10 transition-colors">
                View Case Studies
              </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Home;