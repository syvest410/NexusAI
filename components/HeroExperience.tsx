import React, { useState } from 'react';
import { ArrowUpRight, Check, ChevronRight, CircleDot, Clock3, Layers3, MousePointer2, Play, RotateCcw, Sparkles, Workflow, Zap } from 'lucide-react';

type DemoMode = 'website' | 'anfragen' | 'ablauf';

const modes: { id: DemoMode; label: string; eyebrow: string; title: string; description: string; metric: string; metricLabel: string; steps: string[] }[] = [
  {
    id: 'website',
    label: 'Website',
    eyebrow: 'DIGITALER AUFTRITT',
    title: 'Aus Besuchern werden konkrete Anfragen.',
    description: 'Eine klare Leistungsseite führt Menschen vom ersten Eindruck zur passenden Handlung – auf dem Smartphone genauso wie am Desktop.',
    metric: '01',
    metricLabel: 'Klarer nächster Schritt',
    steps: ['Leistung verstehen', 'Vertrauen aufbauen', 'Anfrage starten'],
  },
  {
    id: 'anfragen',
    label: 'Anfragen',
    eyebrow: 'ANFRAGE-MANAGEMENT',
    title: 'Jede Anfrage bekommt einen nächsten Schritt.',
    description: 'Eingänge bündeln, Zuständigkeiten sichtbar machen und Antworten vorbereiten. Ein Mensch prüft und gibt jeden externen Schritt frei.',
    metric: '03',
    metricLabel: 'Beispielhafte Demo-Anfragen',
    steps: ['Eingang erfassen', 'Status zuordnen', 'Nächsten Schritt prüfen'],
  },
  {
    id: 'ablauf',
    label: 'Automatisierung',
    eyebrow: 'WORKFLOW-DESIGN',
    title: 'Wiederkehrende Arbeit läuft geordneter.',
    description: 'Wir verbinden passende Werkzeuge zu einem nachvollziehbaren Ablauf – mit klaren Regeln, Ausnahmen und menschlicher Kontrolle.',
    metric: '24/7',
    metricLabel: 'Prozessbereit, nicht unbeaufsichtigt',
    steps: ['Auslöser erkennen', 'Routine vorbereiten', 'Menschlich freigeben'],
  },
];

const HeroExperience: React.FC = () => {
  const [active, setActive] = useState<DemoMode>('anfragen');
  const [step, setStep] = useState(0);
  const current = modes.find((mode) => mode.id === active) ?? modes[1];

  const choose = (mode: DemoMode) => {
    setActive(mode);
    setStep(0);
  };

  return (
    <section className="um-hero relative overflow-hidden">
      <div className="um-hero-grid" />
      <div className="um-hero-glow um-hero-glow-a" />
      <div className="um-hero-glow um-hero-glow-b" />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[0.94fr_1.06fr] lg:gap-8 lg:px-10 lg:pb-28 lg:pt-24">
        <div className="max-w-2xl">
          <div className="um-kicker"><span className="um-kicker-dot" /> DIGITALE SYSTEME FÜR UNTERNEHMEN, DIE VORANKOMMEN WOLLEN</div>
          <h1 className="um-display mt-7">
            Gute Arbeit verdient einen <span className="um-gradient-text">besseren digitalen Auftritt.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300 md:text-xl">
            Wir verwandeln Website, Kundenanfragen und wiederkehrende Abläufe in ein System, das verständlich aussieht, sauber funktioniert und mit Ihrem Unternehmen mitwachsen kann.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#erlebnis" className="um-button-primary"><Play className="h-4 w-4 fill-current" /> Live-Erlebnis starten</a>
            <a href="#kontaktstart" className="um-button-secondary">Projekt besprechen <ArrowUpRight className="h-4 w-4" /></a>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-slate-400">
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-lime-300" /> Klarer Leistungsumfang</span>
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-lime-300" /> Menschlich geprüft</span>
            <span className="flex items-center gap-2"><Check className="h-4 w-4 text-lime-300" /> Für den Alltag gebaut</span>
          </div>
        </div>

        <div className="um-orbit-stage" aria-label="Animierte 3D-Visualisierung eines vernetzten digitalen Geschäftssystems">
          <div className="um-orbit-halo" />
          <div className="um-orbit um-orbit-one"><span /><i /><b /></div>
          <div className="um-orbit um-orbit-two"><span /><i /></div>
          <div className="um-orbit um-orbit-three"><span /></div>
          <div className="um-core">
            <div className="um-core-inner"><Layers3 className="h-10 w-10 text-lime-200" /><span>UMSETZIA</span><small>BUSINESS ENGINE</small></div>
          </div>
          <div className="um-float-card um-float-top"><span className="um-float-icon"><Workflow className="h-4 w-4" /></span><span><b>Workflows</b><small>klar verbunden</small></span><span className="um-live-dot" /></div>
          <div className="um-float-card um-float-bottom"><span className="um-float-icon"><Zap className="h-4 w-4" /></span><span><b>Mehr Überblick</b><small>weniger Reibung</small></span><span className="um-float-check"><Check className="h-3 w-3" /></span></div>
          <div className="um-orbit-caption"><span className="um-caption-line" /> WEBSITE <span>×</span> ANFRAGEN <span>×</span> AUTOMATISIERUNG</div>
        </div>
      </div>
      <div className="relative z-10 border-t border-white/10">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:grid-cols-3 sm:px-8 lg:px-10">
          <div className="um-proof-item"><span>01</span><div><b>Erst verstehen.</b><small>Wir beginnen bei Ihrem echten Engpass.</small></div></div>
          <div className="um-proof-item"><span>02</span><div><b>Dann umsetzen.</b><small>Passende Lösungen statt Tool-Sammlung.</small></div></div>
          <div className="um-proof-item"><span>03</span><div><b>Sauber übergeben.</b><small>Sie behalten Überblick und Kontrolle.</small></div></div>
        </div>
      </div>
      <div id="erlebnis" className="absolute bottom-0" />
      <div className="sr-only">Interaktive Produktdemonstration folgt direkt unter diesem Bereich.</div>
    </section>
  );
};

export const LiveShowcase: React.FC = () => {
  const [active, setActive] = useState<DemoMode>('anfragen');
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const current = modes.find((mode) => mode.id === active) ?? modes[1];

  const selectMode = (mode: DemoMode) => {
    setActive(mode);
    setStep(0);
    setCompleted(false);
  };

  const runStep = () => {
    if (step >= current.steps.length - 1) {
      setStep(0);
      setCompleted(false);
      return;
    }
    setStep((value) => value + 1);
    setCompleted(step + 1 === current.steps.length - 1);
  };

  return (
    <section className="um-showcase-wrap">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="um-section-kicker"><Sparkles className="h-4 w-4" /> NICHT NUR ERZÄHLEN. ZEIGEN.</div>
            <h2 className="um-section-title mt-4">Erleben Sie, wie aus Einzelteilen ein <span>System</span> wird.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-400">Wählen Sie einen Bereich und spielen Sie einen beispielhaften Ablauf durch. Keine Folien, keine leeren Versprechen – eine kleine, interaktive Vorschau.</p>
          </div>
          <div className="um-demo-stamp"><CircleDot className="h-4 w-4" /> INTERAKTIVE DEMO <span>·</span> SYNTHETISCHE DATEN</div>
        </div>

        <div className="um-console">
          <div className="um-console-top">
            <div className="flex items-center gap-2"><span className="um-window-dot" /><span className="um-window-dot" /><span className="um-window-dot" /><span className="ml-3 text-xs font-semibold tracking-widest text-slate-500">UMSETZIA / EXPERIENCE</span></div>
            <div className="hidden items-center gap-2 text-xs text-slate-500 sm:flex"><span className="um-live-dot" /> LOKALE DEMO-UMGEBUNG</div>
          </div>
          <div className="grid lg:grid-cols-[250px_1fr]">
            <aside className="um-console-sidebar">
              <p className="um-sidebar-label">BEREICHE</p>
              {modes.map((mode, index) => (
                <button key={mode.id} type="button" onClick={() => selectMode(mode.id)} className={`um-mode-button ${active === mode.id ? 'active' : ''}`}>
                  <span className="um-mode-number">0{index + 1}</span><span>{mode.label}</span><ChevronRight className="ml-auto h-4 w-4" />
                </button>
              ))}
              <div className="um-sidebar-note"><MousePointer2 className="h-4 w-4 text-lime-300" /><p>Wählen Sie einen Bereich und starten Sie den Ablauf.</p></div>
            </aside>

            <div className="um-console-main">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="um-console-eyebrow">{current.eyebrow}</span>
                <span className="um-console-state"><span className="um-live-dot" /> SIMULATION AKTIV</span>
              </div>
              <div className="mt-6 grid gap-8 xl:grid-cols-[1fr_0.9fr]">
                <div>
                  <h3 className="text-3xl font-semibold leading-tight tracking-tight text-white md:text-4xl">{current.title}</h3>
                  <p className="mt-4 max-w-xl leading-7 text-slate-400">{current.description}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <button type="button" onClick={runStep} className="um-button-primary"><Play className="h-4 w-4 fill-current" /> {completed ? 'Demo zurücksetzen' : 'Nächsten Schritt ausführen'}</button>
                    <button type="button" onClick={() => { setStep(0); setCompleted(false); }} className="um-reset-button"><RotateCcw className="h-4 w-4" /> Zurücksetzen</button>
                  </div>
                </div>
                <div className="um-flow-card">
                  <div className="flex items-start justify-between"><div><p className="text-xs font-semibold tracking-widest text-slate-500">LIVE-PROZESS</p><p className="mt-2 text-3xl font-semibold text-white">{current.metric}</p><p className="mt-1 text-xs text-slate-400">{current.metricLabel}</p></div><div className="um-flow-symbol"><Workflow className="h-5 w-5" /></div></div>
                  <div className="mt-7 space-y-3">
                    {current.steps.map((label, index) => (
                      <div key={label} className={`um-flow-step ${index < step ? 'done' : index === step ? 'current' : ''}`}>
                        <span className="um-flow-index">{index < step ? <Check className="h-3.5 w-3.5" /> : `0${index + 1}`}</span>
                        <span>{label}</span>
                        <span className="ml-auto text-[10px] font-bold tracking-widest">{index < step ? 'ERLEDIGT' : index === step ? 'JETZT' : 'WARTET'}</span>
                      </div>
                    ))}
                  </div>
                  {completed && <div className="um-complete-note"><Check className="h-4 w-4" /> Beispielablauf abgeschlossen. In einem echten Projekt werden Regeln, Daten und Freigaben individuell eingerichtet.</div>}
                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-500"><span className="flex items-center gap-2"><Clock3 className="h-3.5 w-3.5" /> Interaktive Vorschau</span><span>Keine echten Daten oder Aktionen</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-5 text-center text-xs text-slate-500">Die Simulation verändert nur diesen Bildschirm. Sie versendet keine Nachrichten, speichert keine Daten und verbindet keine externen Konten.</p>
      </div>
    </section>
  );
};

export default HeroExperience;
