import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { generateStrategy, StrategyResponse } from '../services/geminiService';
import { Loader2, Sparkles, Rocket, Target, TrendingUp, RefreshCcw, CheckCircle, Download, User, Briefcase, Building, AlertCircle, Share2 } from 'lucide-react';

const StrategyGenerator: React.FC = () => {
  const [industry, setBranche] = useState('');
  const [size, setSize] = useState('1–10 Mitarbeitende');
  const [role, setRole] = useState('');
  const [painPoint, setPainPoint] = useState('');
  const [channel, setChannel] = useState('E-Mail-Nachverfolgung');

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
      setError("Bitte geben Sie Ihre Rolle, Branche und größte Herausforderung an.");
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
          resultRef.current?.focus({ preventScroll: true });
        }, 100);
      }, 500);
    } else {
      setError("Derzeit konnte kein Plan erstellt werden. Bitte versuchen Sie es erneut.");
      setLoading(false);
    }
  };

  const downloadReport = () => {
    if (!result) return;

    const content = `
UMSETZIA – STRATEGIE FÜR PROZESSAUTOMATISIERUNG
=======================================
Erstellt für: ${role} · Unternehmensgröße: ${size}
Branche: ${industry}
Schwerpunkt: ${painPoint}
Gewünschter Arbeitsbereich: ${channel}
Datum: ${new Date().toLocaleDateString('de-DE')}

1. ZUSAMMENFASSUNG
--------------------
${result.executiveSummary}

2. ERSTE MÖGLICHKEIT
------------------------------
Titel: ${result.quickWin.title}
Werkzeug: ${result.quickWin.tool}
Maßnahme: ${result.quickWin.description}

3. NÄCHSTER SCHRITT
----------------------------
Strategie: ${result.longTermPlay.title}
Zielbild: ${result.longTermPlay.description}

4. MÖGLICHE ZEITWIRKUNG (KI-SCHÄTZUNG)
-------------------
Mögliche Zeitersparnis: ${result.roiAnalysis.timeSaved}
Einschätzung: ${result.roiAnalysis.description}

---------------------------------------
Nutzen Sie diese Roadmap als Ausgangspunkt. Prüfen Sie die Annahmen und klären Sie den Umfang einer Umsetzung vor einer Beauftragung.
    `;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Umsetzia_Strategie_${industry.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="bg-brand-900 rounded-3xl p-6 md:p-12 text-white overflow-hidden relative min-w-0 shadow-2xl border border-brand-700">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 transform -translate-x-1/2 translate-y-1/2"></div>

      {!result ? (
        <div className="relative z-10 transition-opacity duration-500 ease-in-out">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-brand-800 p-2 rounded-lg border border-brand-600">
              <Sparkles className="text-yellow-400 h-6 w-6" />
            </div>
            <h3 className="text-2xl font-bold">Kostenlose Einschätzung Ihrer Arbeitsabläufe</h3>
          </div>
          <p className="text-brand-100 mb-8 max-w-xl text-lg">
            Beschreiben Sie eine wiederkehrende Aufgabe oder ein Problem im Kundenprozess. Sie erhalten einen praktischen Ansatz. Das KI-Ergebnis ist weder ein Angebot noch eine Erfolgsgarantie.
          </p>

          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="grid min-w-0 grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="strategy-role" className="flex items-center text-sm font-medium text-brand-200">
                  <User className="w-4 h-4 mr-2" /> Ihre Rolle <span className="text-red-400 ml-1">*</span>
                </label>
                <input
                  id="strategy-role"
                  name="role"
                  autoComplete="organization-title"
                  type="text"
                  placeholder="z. B. Inhaber, Berater, Betriebsleitung"
                  maxLength={500}
                  className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="strategy-industry" className="flex items-center text-sm font-medium text-brand-200">
                   <Briefcase className="w-4 h-4 mr-2" /> Branche <span className="text-red-400 ml-1">*</span>
                </label>
                <input
                  id="strategy-industry"
                  name="industry"
                  type="text"
                  placeholder="z. B. Handwerk, Beratung, Onlinehandel"
                  maxLength={500}
                  className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all"
                  value={industry}
                  onChange={(e) => setBranche(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                 <label htmlFor="strategy-size" className="flex items-center text-sm font-medium text-brand-200">
                   <Building className="w-4 h-4 mr-2" /> Unternehmensgröße
                 </label>
                <select
                  id="strategy-size"
                  name="size"
                  className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all [&>option]:text-dark-900"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                >
                  <option value="1–10 Mitarbeitende">1–10 Mitarbeitende (Solo/Kleinstunternehmen)</option>
                  <option value="11–50 Mitarbeitende">11–50 Mitarbeitende (kleines Unternehmen)</option>
                  <option value="51–200 Mitarbeitende">51–200 Mitarbeitende (mittleres Unternehmen)</option>
                  <option value="Über 200 Mitarbeitende">Über 200 Mitarbeitende (Großunternehmen)</option>
                </select>
              </div>
              <div className="space-y-2">
                 <label htmlFor="strategy-channel" className="flex items-center text-sm font-medium text-brand-200">
                   <Share2 className="w-4 h-4 mr-2" /> Welcher Arbeitsbereich passt am besten?
                 </label>
                <select
                  id="strategy-channel"
                  name="channel"
                  className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all [&>option]:text-dark-900"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                >
                  <option value="E-Mail-Nachverfolgung">E-Mail-Nachverfolgung</option>
                  <option value="Teamkommunikation">Teamkommunikation</option>
                  <option value="Dokumente und PDFs">Dokumente und PDFs</option>
                </select>
              </div>
              <div className="space-y-2 md:col-span-2">
                <label htmlFor="strategy-pain-point" className="flex items-center text-sm font-medium text-brand-200">
                  <AlertCircle className="w-4 h-4 mr-2" /> Größter Engpass <span className="text-red-400 ml-1">*</span>
                </label>
                <input
                   id="strategy-pain-point"
                   name="painPoint"
                   type="text"
                   placeholder="z. B. manuelle Dateneingabe, Supportanfragen ..."
                   maxLength={500}
                   className="w-full min-w-0 max-w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:bg-white/10 transition-all"
                   value={painPoint}
                   onChange={(e) => setPainPoint(e.target.value)}
                   required
                />
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm leading-relaxed text-brand-100">
              <strong className="text-white">Keine E-Mail-Adresse erforderlich.</strong> Das Ergebnis erscheint auf dieser Seite und kann als Textdatei heruntergeladen werden. Ihre Angaben werden zur Erstellung an den konfigurierten KI-Anbieter übermittelt. Geben Sie keine Passwörter, Zahlungsdaten oder sensiblen personenbezogenen Daten ein.
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center rounded-xl bg-brand-500 px-7 py-4 font-bold text-dark-900 shadow-lg shadow-brand-500/30 transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {loading ? (
                <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Erstelle Vorschlag ...</>
              ) : (
                <><Sparkles className="mr-2 h-5 w-5" />Meine Prozess-Roadmap erstellen</>
              )}
            </button>

            {loading && (
              <div className="w-full bg-brand-800 rounded-full h-2.5 mt-4" role="progressbar" aria-label="Fortschritt der Erstellung" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
                <div
                  className="bg-brand-400 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
                <p className="text-center text-xs text-brand-300 mt-2" role="status" aria-live="polite">Analysiere {industry} ...</p>
              </div>
            )}

            {error && <p role="alert" className="text-red-300 text-sm mt-2 bg-red-900/20 p-2 rounded border border-red-500/30">{error}</p>}

            <p className="text-xs text-brand-300 mt-4 text-center">
              KI-generierte Planungshilfe. Prüfen Sie Werkzeugempfehlungen, Zeitschätzungen und Eignung, bevor Sie handeln.
            </p>
          </form>
        </div>
      ) : (
        <div className="relative z-10 animate-fade-in-up" ref={resultRef} tabIndex={-1} role="region" aria-labelledby="strategy-report-title">
          <div className="flex flex-col md:flex-row justify-between items-start mb-8 pb-6 border-b border-brand-700 gap-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                 <span className="bg-brand-500/20 text-brand-200 text-xs font-bold px-2 py-1 rounded border border-brand-500/30 uppercase">
                    Individueller Bericht für {role}
                 </span>
              </div>
              <h3 id="strategy-report-title" className="text-3xl font-bold mb-2">Automatisierungsstrategie</h3>
              <p className="text-brand-200 text-sm">Branche: {industry} • Größe: {size}</p>
            </div>
            <div className="flex gap-2">
               <button
                onClick={downloadReport}
                className="group flex items-center text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 transition-colors px-4 py-2 rounded-lg shadow-md"
              >
                <Download className="w-4 h-4 mr-2" /> Textbericht herunterladen
              </button>
              <button
                onClick={() => setResult(null)}
                className="group flex items-center text-sm text-brand-200 hover:text-white transition-colors bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg"
              >
                <RefreshCcw className="w-4 h-4 mr-2 group-hover:-rotate-180 transition-transform duration-500" /> Neu starten
              </button>
            </div>
          </div>

          <div className="mb-8 bg-brand-800/50 p-6 rounded-xl border border-brand-700 shadow-inner">
            <h4 className="text-brand-300 text-xs font-bold uppercase tracking-wider mb-2 flex items-center">
              <Sparkles className="w-3 h-3 mr-1" /> Zusammenfassung
            </h4>
            <p className="text-lg leading-relaxed font-medium text-white">{result.executiveSummary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Quick Win Card */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-green-400/50 transition-colors group">
              <div className="bg-green-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-green-400 group-hover:scale-110 transition-transform">
                <Rocket className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold mb-2">Erste Möglichkeit</h4>
              <div className="h-1 w-12 bg-green-500 rounded-full mb-4"></div>
              <h5 className="font-semibold text-brand-100 mb-2 min-h-[3rem]">{result.quickWin.title}</h5>
              <p className="text-sm text-brand-200 mb-4 leading-relaxed">{result.quickWin.description}</p>
              <div className="mt-auto inline-block bg-green-900/40 text-green-300 text-xs font-bold px-3 py-1.5 rounded border border-green-500/30">
                 Werkzeug: {result.quickWin.tool}
              </div>
            </div>

            {/* Strategic Play Card */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-blue-400/50 transition-colors group">
              <div className="bg-blue-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-blue-400 group-hover:scale-110 transition-transform">
                <Target className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold mb-2">Nächster Schritt</h4>
              <div className="h-1 w-12 bg-blue-500 rounded-full mb-4"></div>
              <h5 className="font-semibold text-brand-100 mb-2 min-h-[3rem]">{result.longTermPlay.title}</h5>
              <p className="text-sm text-brand-200 leading-relaxed">{result.longTermPlay.description}</p>
            </div>

            {/* ROI Card */}
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-purple-400/50 transition-colors group">
              <div className="bg-purple-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 text-purple-400 group-hover:scale-110 transition-transform">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h4 className="text-xl font-bold mb-2">Mögliche Zeitwirkung</h4>
              <div className="h-1 w-12 bg-purple-500 rounded-full mb-4"></div>
              <div className="text-3xl font-bold text-white mb-1">{result.roiAnalysis.timeSaved}</div>
              <p className="text-xs text-brand-200 uppercase tracking-wide mb-3">KI-Schätzung – nicht garantiert</p>
              <p className="text-sm text-brand-200 border-t border-white/10 pt-3 leading-relaxed">
                {result.roiAnalysis.description}
              </p>
            </div>
          </div>

          <div className="text-center bg-brand-800/30 rounded-2xl p-6 border border-brand-500/30">
            <h4 className="text-xl font-bold text-white mb-2">Möchten Sie das umsetzen?</h4>
            <p className="text-brand-200 mb-6 max-w-lg mx-auto">
              Nutzen Sie diese Roadmap als Gesprächsgrundlage. Jede Umsetzung benötigt eine separate Leistungsbeschreibung, Machbarkeitsprüfung und vereinbarte Zeitplanung.
            </p>
            <Link to="/contact" className="inline-flex items-center bg-white text-brand-900 font-bold py-4 px-8 rounded-xl hover:bg-brand-50 transition-colors shadow-lg">
              <CheckCircle className="w-5 h-5 mr-2 text-brand-600" />
              Umsetzung besprechen
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default StrategyGenerator;
