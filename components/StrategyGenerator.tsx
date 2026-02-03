import React, { useState, useEffect } from 'react';
import { generateStrategy, StrategyResponse } from '../services/geminiService';
import { Loader2, Sparkles, Rocket, Target, TrendingUp, RefreshCcw, CheckCircle } from 'lucide-react';

const StrategyGenerator: React.FC = () => {
  const [industry, setIndustry] = useState('');
  const [size, setSize] = useState('1-10 Employees');
  const [painPoint, setPainPoint] = useState('');
  const [email, setEmail] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<StrategyResponse | null>(null);
  const [error, setError] = useState('');

  // Loading text animation
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (loading) {
      const steps = [
        "Analyzing industry trends...",
        "Identifying bottleneck patterns...",
        "Selecting optimal AI tools...",
        "Calculating ROI projections..."
      ];
      setLoadingStep(0);
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % steps.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !industry || !painPoint) {
      setError("Please fill in all fields to generate your plan.");
      return;
    }
    
    setError('');
    setLoading(true);
    setResult(null);

    const data = await generateStrategy(industry, size, painPoint);
    
    if (data) {
      setResult(data);
    } else {
      setError("We couldn't generate a plan at this moment. Please try again.");
    }
    setLoading(false);
  };

  const loadingMessages = [
    "Analyzing industry trends...",
    "Identifying bottleneck patterns...",
    "Selecting optimal AI tools...",
    "Calculating ROI projections..."
  ];

  return (
    <div className="bg-brand-900 rounded-3xl p-6 md:p-12 text-white overflow-hidden relative shadow-2xl border border-brand-700">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>
      
      {!result ? (
        <div className="relative z-10 transition-opacity duration-500 ease-in-out">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-brand-800 p-2 rounded-lg">
              <Sparkles className="text-yellow-400 h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold">Free AI Readiness Assessment</h3>
          </div>
          <p className="text-brand-100 mb-8 max-w-xl text-lg">
            Our agent analyzes your specific constraints to generate a 3-step automation roadmap. <span className="text-white font-semibold">No generic advice.</span>
          </p>
          
          <form onSubmit={handleGenerate} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-brand-200">Industry</label>
                <input 
                  type="text" 
                  placeholder="e.g. Real Estate, Dental, Logistics" 
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                 <label className="text-sm font-medium text-brand-200">Company Size</label>
                <select 
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all [&>option]:text-dark-900"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                >
                  <option value="1-10 Employees">1-10 Employees (Solopreneur/Micro)</option>
                  <option value="11-50 Employees">11-50 Employees (Small Business)</option>
                  <option value="51-200 Employees">51-200 Employees (Mid-Market)</option>
                  <option value="200+ Employees">200+ Employees (Enterprise)</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-brand-200">Biggest Operational Bottleneck</label>
              <textarea 
                placeholder="e.g. My sales team spends 4 hours a day manually entering data into Salesforce and answering the same FAQ emails."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all resize-none"
                rows={3}
                value={painPoint}
                onChange={(e) => setPainPoint(e.target.value)}
              ></textarea>
            </div>
            
            <div className="pt-2">
              <label className="text-sm font-medium text-brand-200 mb-2 block">Where should we send the detailed report?</label>
              <div className="flex flex-col md:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="name@company.com"
                  className="flex-grow px-4 py-3 rounded-xl bg-white text-dark-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-400 shadow-lg"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button 
                  type="submit" 
                  disabled={loading}
                  className="bg-brand-500 hover:bg-brand-400 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg shadow-brand-500/30 flex items-center justify-center min-w-[200px] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="flex items-center">
                       <Loader2 className="animate-spin h-5 w-5 mr-2" />
                       Processing...
                    </div>
                  ) : "Generate Roadmap"}
                </button>
              </div>
            </div>

            {loading && (
              <div className="flex items-center justify-center pt-2 text-brand-200 text-sm animate-pulse">
                <Sparkles className="w-4 h-4 mr-2" />
                {loadingMessages[loadingStep]}
              </div>
            )}
            
            {error && <p className="text-red-300 text-sm mt-2 bg-red-900/20 p-2 rounded border border-red-500/30">{error}</p>}
            
            <p className="text-xs text-brand-300 mt-4 text-center">
              Generated by Gemini 3.0 Flash. Your data is processed securely and never shared.
            </p>
          </form>
        </div>
      ) : (
        <div className="relative z-10 animate-fade-in-up">
          <div className="flex justify-between items-start mb-8 pb-6 border-b border-brand-700">
            <div>
              <h3 className="text-3xl font-bold mb-2">Custom Automation Plan</h3>
              <p className="text-brand-200 text-sm">Based on {industry} industry standards</p>
            </div>
            <button 
              onClick={() => setResult(null)} 
              className="group flex items-center text-sm text-brand-200 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg"
            >
              <RefreshCcw className="w-4 h-4 mr-2 group-hover:-rotate-180 transition-transform duration-500" /> Start Over
            </button>
          </div>

          <div className="mb-8 bg-brand-800/50 p-6 rounded-xl border border-brand-700">
            <h4 className="text-brand-300 text-xs font-bold uppercase tracking-wider mb-2">Executive Summary</h4>
            <p className="text-lg leading-relaxed font-medium text-white">{result.executiveSummary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Quick Win Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-brand-400 transition-colors">
              <div className="bg-green-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-green-400">
                <Rocket className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold mb-2">Immediate Win</h4>
              <div className="h-1 w-12 bg-green-500 rounded-full mb-4"></div>
              <h5 className="font-semibold text-brand-100 mb-2">{result.quickWin.title}</h5>
              <p className="text-sm text-brand-200 mb-4">{result.quickWin.description}</p>
              <div className="mt-auto inline-block bg-green-900/40 text-green-300 text-xs font-bold px-2 py-1 rounded border border-green-500/30">
                 Tool: {result.quickWin.tool}
              </div>
            </div>

            {/* Strategic Play Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-brand-400 transition-colors">
              <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-blue-400">
                <Target className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold mb-2">Long Term Play</h4>
              <div className="h-1 w-12 bg-blue-500 rounded-full mb-4"></div>
              <h5 className="font-semibold text-brand-100 mb-2">{result.longTermPlay.title}</h5>
              <p className="text-sm text-brand-200">{result.longTermPlay.description}</p>
            </div>

            {/* ROI Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-brand-400 transition-colors">
              <div className="bg-purple-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-purple-400">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold mb-2">Projected Impact</h4>
              <div className="h-1 w-12 bg-purple-500 rounded-full mb-4"></div>
              <div className="text-3xl font-bold text-white mb-1">{result.roiAnalysis.timeSaved}</div>
              <p className="text-xs text-brand-200 uppercase tracking-wide mb-3">Time Saved</p>
              <p className="text-sm text-brand-200 border-t border-white/10 pt-3">
                {result.roiAnalysis.description}
              </p>
            </div>
          </div>

          <div className="text-center bg-brand-800/30 rounded-2xl p-6 border border-brand-500/30">
            <h4 className="text-xl font-bold text-white mb-2">Ready to implement this?</h4>
            <p className="text-brand-200 mb-6 max-w-lg mx-auto">
              This roadmap is just the beginning. Our team can build the "{result.quickWin.title}" workflow for you in under 48 hours.
            </p>
            <a href="/strategy-call" className="inline-flex items-center bg-white text-brand-900 font-bold py-4 px-8 rounded-xl hover:bg-brand-50 transition-colors shadow-lg">
              <CheckCircle className="w-5 h-5 mr-2 text-brand-600" />
              Book Implementation Call
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default StrategyGenerator;