import React, { useState } from 'react';
import { generateStrategy } from '../services/geminiService';
import { Loader2, Sparkles } from 'lucide-react';

const StrategyGenerator: React.FC = () => {
  const [industry, setIndustry] = useState('');
  const [size, setSize] = useState('1-10 Employees');
  const [painPoint, setPainPoint] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [showResult, setShowResult] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return alert("Please enter your email to receive the strategy.");
    
    setLoading(true);
    const strategy = await generateStrategy(industry, size, painPoint);
    setResult(strategy);
    setLoading(false);
    setShowResult(true);
  };

  return (
    <div className="bg-brand-900 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
      
      {!showResult ? (
        <div className="relative z-10">
          <div className="flex items-center space-x-2 mb-6">
            <Sparkles className="text-yellow-400" />
            <h3 className="text-2xl font-bold">Free AI Readiness Assessment</h3>
          </div>
          <p className="text-brand-100 mb-8 max-w-xl">
            Not sure where to start? Our AI agent will analyze your industry and generate a custom 3-step automation plan instantly.
          </p>
          
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input 
                type="text" 
                placeholder="Industry (e.g., Real Estate, Dental)" 
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-400"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                required
              />
              <select 
                className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-brand-400"
                value={size}
                onChange={(e) => setSize(e.target.value)}
              >
                <option value="1-10 Employees" className="text-dark-900">1-10 Employees</option>
                <option value="11-50 Employees" className="text-dark-900">11-50 Employees</option>
                <option value="50+ Employees" className="text-dark-900">50+ Employees</option>
              </select>
            </div>
            <textarea 
              placeholder="Biggest time waster? (e.g., responding to emails, scheduling)"
              className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-brand-200 focus:outline-none focus:ring-2 focus:ring-brand-400"
              rows={2}
              value={painPoint}
              onChange={(e) => setPainPoint(e.target.value)}
              required
            ></textarea>
            
            <div className="flex flex-col md:flex-row gap-4 pt-2">
              <input 
                type="email" 
                placeholder="Work Email Address"
                className="flex-grow px-4 py-3 rounded-xl bg-white text-dark-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button 
                type="submit" 
                disabled={loading}
                className="bg-brand-500 hover:bg-brand-400 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-brand-500/30 flex items-center justify-center min-w-[180px]"
              >
                {loading ? <Loader2 className="animate-spin h-5 w-5" /> : "Generate Plan"}
              </button>
            </div>
            <p className="text-xs text-brand-200 mt-2">
              We respect your privacy. No spam.
            </p>
          </form>
        </div>
      ) : (
        <div className="relative z-10 animate-fade-in">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-2xl font-bold">Your Custom AI Plan</h3>
            <button onClick={() => setShowResult(false)} className="text-sm text-brand-200 hover:text-white underline">Start Over</button>
          </div>
          <div className="bg-white/10 rounded-xl p-6 border border-white/20 backdrop-blur-md mb-6 whitespace-pre-line text-brand-50 leading-relaxed">
            {result}
          </div>
          <div className="text-center">
            <p className="text-brand-100 mb-4">Want help implementing this?</p>
            <a href="/strategy-call" className="inline-block bg-white text-brand-900 font-bold py-3 px-8 rounded-xl hover:bg-brand-50 transition-colors">
              Book a Strategy Call
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default StrategyGenerator;