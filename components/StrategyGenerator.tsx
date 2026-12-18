import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { generateStrategy, StrategyResponse } from '../services/geminiService';
import { Loader2, Sparkles, Rocket, Target, TrendingUp, RefreshCcw, CheckCircle, Download, User, Briefcase, Building, AlertCircle, Share2 } from 'lucide-react';

const StrategyGenerator: React.FC = () => {
  const [industry, setIndustry] = useState('');
  const [size, setSize] = useState('1-10 Employees');
  const [role, setRole] = useState('');
  const [painPoint, setPainPoint] = useState('');
  const [channel, setChannel] = useState('Email');

  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<StrategyResponse | null>(null);
  const [error, setError] = useState('');

  const resultRef = useRef<HTMLDivElement>(null);

  // Progress Bar Animation
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (loading) {
      setProgress(0);
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 90) return prev; // Hold at 90% until done
          return prev + 10;
        });
      }, 300);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!industry.trim() || !painPoint.trim() || !role.trim()) {
      setError("Please fill in your role, industry and main bottleneck.");
      return;
    }

    setError('');
    setLoading(true);
    setResult(null);

    const data = await generateStrategy(industry, size, painPoint, role, channel);

    if (data) {
      setProgress(100);
      setTimeout(() => {
        setResult(data);
        setLoading(false);
        // Scroll results into view after render
        setTimeout(() => {
          resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }, 500);
    } else {
      setError("We couldn't generate a plan at this moment. Please try again.");
      setLoading(false);
    }
  };

  const downloadReport = () => {
    if (!result) return;

    const content = `
UMSETZIA - STRATEGIC AUTOMATION ROADMAP
=======================================
Generated for: ${role} @ ${size} Company
Sector: ${industry}
Focus: ${painPoint}
Preferred workflow: ${channel}
Date: ${new Date().toLocaleDateString()}

1. EXECUTIVE SUMMARY
--------------------
${result.executiveSummary}

2. FIRST OPPORTUNITY
------------------------------
Title: ${result.quickWin.title}
Tool: ${result.quickWin.tool}
Action: ${result.quickWin.description}

3. NEXT STEP
----------------------------
Strategy: ${result.longTermPlay.title}
Vision: ${result.longTermPlay.description}

4. POTENTIAL TIME IMPACT (AI-GENERATED ESTIMATE)
-------------------
Time Saved: ${result.roiAnalysis.timeSaved}
Analysis: ${result.roiAnalysis.description}

---------------------------------------
Use this roadmap as a starting point. Validate the assumptions and scope any implementation before committing.
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Umsetzia_Strategy_${industry.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="bg-brand-900 rounded-3xl p-6 md:p-12 text-white overflow-hidden relative shadow-2xl border border-brand-700">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>

      {!result ? (
        <div className="relative z-10 transition-opacity duration-500 ease-in-out">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-brand-800 p-2 rounded-lg border border-brand-600">
              <Sparkles className="text-yellow-400 h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold">Free workflow assessment</h3>
          </div>
          <p className="text-brand-100 mb-8 max-w-xl text-lg">
            Describe one repetitive task or customer bottleneck and get a practical starting point. The result is AI-generated guidance, not a quote or a guarantee.
          </p>

          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-brand-200">
                  <User className="w-4 h-4 mr-2" /> Your Role <span className="text-red-400 ml-1">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Owner, Consultant, Operations Manager"
                  maxLength={500}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium text-brand-200">
                   <Briefcase className="w-4 h-4 mr-2" /> Industry <span className="text-red-400 ml-1">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Plumbing, Consulting, Online retail"
                  maxLength={500}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                 <label className="flex items-center text-sm font-medium text-brand-200">
                   <Building className="w-4 h-4 mr-2" /> Company Size
                 </label>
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
              <div className="space-y-2">
                 <label className="flex items-center text-sm font-medium text-brand-200">
                   <Share2 className="w-4 h-4 mr-2" /> Which workflow area is closest?
                 </label>
                <select
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all [&>option]:text-dark-900"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                >
                  <option value="Email">Email follow-up</option>
                  <option value="Slack">Team communication</option>
                  <option value="PDF">Documents and PDFs</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="flex items-center text-sm font-medium text-brand-200">
                  <AlertCircle className="w-4 h-4 mr-2" /> Biggest Bottleneck <span className="text-red-400 ml-1">*</span>
                </label>
                <input
                   type="text"
                   placeholder="e.g. Manual data entry, support tickets..."
                   maxLength={500}
                   className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all"
                   value={painPoint}
                   onChange={(e) => setPainPoint(e.target.value)}
                   required
                />
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-brand-100">
              <strong className="text-white">No email address needed.</strong> The result appears on this page and can be downloaded as a text file. Your answers are sent to the configured AI provider to generate the result; do not enter passwords, payment information or sensitive personal data.
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-xl bg-brand-500 px-7 py-4 font-bold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {loading ? (
                <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Generating roadmap...</>
              ) : (
                <><Sparkles className="mr-2 h-5 w-5" />Generate my workflow roadmap</>
              )}
            </button>

            {loading && (
              <div className="w-full bg-brand-800 rounded-full h-2.5 mt-4">
                <div
                  className="bg-brand-400 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
                <p className="text-center text-xs text-brand-300 mt-2">Analyzing {industry} trends...</p>
              </div>
            )}

            {error && <p className="text-red-300 text-sm mt-2 bg-red-900/20 p-2 rounded border border-red-500/30">{error}</p>}

            <p className="text-xs text-brand-300 mt-4 text-center">
              AI-generated planning guidance. Review tool suggestions, time estimates and suitability before acting.
            </p>
          </form>
        </div>
      ) : (
        <div className="relative z-10 animate-fade-in-up" ref={resultRef}>
          <div className="flex flex-col md:flex-row justify-between items-start mb-8 pb-6 border-b border-brand-700 gap-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                 <span className="bg-brand-500/20 text-brand-200 text-xs font-bold px-2 py-1 rounded border border-brand-500/30 uppercase">
                    Custom Report for {role}
                 </span>
              </div>
              <h3 className="text-3xl font-bold mb-2">Automation Strategy</h3>
              <p className="text-brand-200 text-sm">Sector: {industry} • Size: {size}</p>
            </div>
            <div className="flex gap-2">
               <button
                onClick={downloadReport}
                className="group flex items-center text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 transition-colors px-4 py-2 rounded-lg shadow-md"
              >
                <Download className="w-4 h-4 mr-2" /> Download text report
              </button>
              <button
                onClick={() => setResult(null)}
                className="group flex items-center text-sm text-brand-200 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg"
              >
                <RefreshCcw className="w-4 h-4 mr-2 group-hover:-rotate-180 transition-transform duration-500" /> Start Over
              </button>
            </div>
          </div>

          <div className="mb-8 bg-brand-800/50 p-6 rounded-xl border border-brand-700 shadow-inner">
            <h4 className="text-brand-300 text-xs font-bold uppercase tracking-wider mb-2 flex items-center">
              <Sparkles className="w-3 h-3 mr-1" /> Executive Summary
            </h4>
            <p className="text-lg leading-relaxed font-medium text-white">{result.executiveSummary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Quick Win Card */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-green-400/50 transition-colors group">
              <div className="bg-green-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-green-400 group-hover:scale-110 transition-transform">
                <Rocket className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold mb-2">First opportunity</h4>
              <div className="h-1 w-12 bg-green-500 rounded-full mb-4"></div>
              <h5 className="font-semibold text-brand-100 mb-2 min-h-[3rem]">{result.quickWin.title}</h5>
              <p className="text-sm text-brand-200 mb-4 leading-relaxed">{result.quickWin.description}</p>
              <div className="mt-auto inline-block bg-green-900/40 text-green-300 text-xs font-bold px-3 py-1.5 rounded border border-green-500/30">
                 Tool: {result.quickWin.tool}
              </div>
            </div>

            {/* Strategic Play Card */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-blue-400/50 transition-colors group">
              <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-blue-400 group-hover:scale-110 transition-transform">
                <Target className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold mb-2">Next step</h4>
              <div className="h-1 w-12 bg-blue-500 rounded-full mb-4"></div>
              <h5 className="font-semibold text-brand-100 mb-2 min-h-[3rem]">{result.longTermPlay.title}</h5>
              <p className="text-sm text-brand-200 leading-relaxed">{result.longTermPlay.description}</p>
            </div>

            {/* ROI Card */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-purple-400/50 transition-colors group">
              <div className="bg-purple-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-purple-400 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold mb-2">Potential time impact</h4>
              <div className="h-1 w-12 bg-purple-500 rounded-full mb-4"></div>
              <div className="text-3xl font-bold text-white mb-1">{result.roiAnalysis.timeSaved}</div>
              <p className="text-xs text-brand-200 uppercase tracking-wide mb-3">AI estimate — not guaranteed</p>
              <p className="text-sm text-brand-200 border-t border-white/10 pt-3 leading-relaxed">
                {result.roiAnalysis.description}
              </p>
            </div>
          </div>

          <div className="text-center bg-brand-800/30 rounded-2xl p-6 border border-brand-500/30">
            <h4 className="text-xl font-bold text-white mb-2">Ready to implement this?</h4>
            <p className="text-brand-200 mb-6 max-w-lg mx-auto">
              Use this roadmap as a discussion starter. Any implementation needs a separate scope, feasibility check and agreed timeline.
            </p>
            <Link to="/contact" className="inline-flex items-center bg-white text-brand-900 font-bold py-4 px-8 rounded-xl hover:bg-brand-50 transition-colors shadow-lg">
              <CheckCircle className="w-5 h-5 mr-2 text-brand-600" />
              Discuss an implementation
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default StrategyGenerator;
