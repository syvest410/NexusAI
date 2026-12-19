import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, CircleAlert, FileText, Pause, Play, RotateCcw, ShieldCheck, UserCheck, Workflow } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';

type RunState = 'Bereit' | 'In Prüfung' | 'Abgeschlossen' | 'Fehler' | 'Pausiert';
type Sample = { id: string; title: string; detail: string; output: string };
const samples: Sample[] = [
  { id: 'DOC-201', title: 'Eingangsrechnung – Beispieldatei', detail: 'Fiktives PDF · Lieferant: Musterbedarf GmbH · Betrag: 248,90 €', output: 'Dokumenttyp: Rechnung · Betrag erkannt: 248,90 € · Fälligkeitsdatum: zur manuellen Prüfung' },
  { id: 'DOC-202', title: 'Projektanfrage – Musterkunde', detail: 'Fiktiver Formulartext · Gewünschte Leistung: Website', output: 'Kategorie: Website-Projekt · Fehlende Angaben: Zeitrahmen und gewünschte Seiten' },
  { id: 'DOC-203', title: 'Monatsbericht – Beispieldaten', detail: 'Synthetische Kennzahlen · Keine echten Geschäftsdaten', output: 'Berichtsentwurf erstellt · Zahlenquelle und Zeitraum müssen bestätigt werden' },
];

const DemoAutomation: React.FC = () => {
  const [sampleId, setSampleId] = useState(samples[0].id);
  const [state, setState] = useState<RunState>('Bereit');
  const [errorMode, setErrorMode] = useState(false);
  const [log, setLog] = useState<string[]>(['Demo bereit. Noch wurde kein Prozess ausgeführt.']);
  const sample = useMemo(() => samples.find((item) => item.id === sampleId) ?? samples[0], [sampleId]);
  const addLog = (entry: string) => setLog((current) => [entry, ...current].slice(0, 5));

  const start = () => {
    if (state !== 'Bereit' && state !== 'Fehler') return;
    if (errorMode) { setState('Fehler'); addLog('Simulierter Verbindungsfehler: Zielsystem nicht erreichbar. Kein Datensatz wurde übertragen.'); }
    else { setState('In Prüfung'); addLog('Beispiel verarbeitet. Ergebnis wartet auf menschliche Freigabe.'); }
  };
  const approve = () => { if (state !== 'In Prüfung') return; setState('Abgeschlossen'); addLog('Freigabe in der Demo erteilt. Der Ablauf wurde lokal als abgeschlossen markiert.'); };
  const reset = () => { setState('Bereit'); setErrorMode(false); setLog(['Demo zurückgesetzt. Noch wurde kein Prozess ausgeführt.']); };
  const retry = () => { if (state !== 'Fehler') return; setErrorMode(false); setState('In Prüfung'); addLog('Simulierter Wiederholungsversuch erfolgreich. Ergebnis wartet weiterhin auf menschliche Freigabe.'); };
  const selectSample = (id: string) => { setSampleId(id); reset(); };

  const steps = [
    { title: 'Auslöser', description: 'Eine freigegebene Datei oder Eingabe trifft ein.' },
    { title: 'Prüfung', description: 'Regeln und optionale KI bereiten ein Ergebnis vor.' },
    { title: 'Freigabe', description: 'Eine verantwortliche Person kontrolliert den Entwurf.' },
    { title: 'Übergabe', description: 'Erst nach Freigabe wird der nächste Schritt ausgeführt.' },
  ];
  const activeStep = state === 'Bereit' ? 0 : state === 'Fehler' || state === 'Pausiert' ? 1 : state === 'In Prüfung' ? 2 : 4;

  return (
    <Layout>
      <SEOHead title="Workflow-Automatisierung – interaktive Demo" description="Fiktive Demonstration eines kontrollierten Automatisierungsprozesses mit menschlicher Freigabe, Fehlerbehandlung und manuellem Rückfall." noIndex />
      <div className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-sm font-semibold text-amber-950">DEMONSTRATION · Synthetische Beispieldaten · Keine KI-Verarbeitung, keine externe Verbindung, keine Speicherung</div>
      <section className="bg-slate-950 py-14 text-white"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link to="/solutions" className="inline-flex items-center text-sm font-semibold text-sky-300 hover:text-white"><ArrowLeft className="mr-2 h-4 w-4" /> Zurück zu den Leistungen</Link>
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-sky-300">Automatisierungs-Demonstration</p>
        <h1 className="mt-3 max-w-4xl text-3xl font-bold md:text-5xl">Automatisieren, ohne die Kontrolle abzugeben.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">Sehen Sie einen beispielhaften Ablauf vom Eingang eines Dokuments bis zur kontrollierten Übergabe. Sie können Freigabe, Fehler und Wiederholung selbst durchspielen.</p>
      </div></section>

      <section className="bg-slate-50 py-10"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="flex items-center gap-3"><div className="rounded-xl bg-sky-50 p-3 text-sky-800"><FileText className="h-6 w-6" /></div><div><p className="text-xs font-bold uppercase tracking-wider text-sky-700">Testeingabe</p><h2 className="text-xl font-bold text-slate-950">Beispiel auswählen</h2></div></div>
            <label className="block text-sm font-semibold text-slate-700">Synthetischer Vorgang<select value={sampleId} onChange={(event) => selectSample(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100">{samples.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
            <div className="rounded-2xl bg-slate-50 p-5"><p className="text-xs font-bold uppercase tracking-wider text-slate-500">Eingangsdaten · {sample.id}</p><p className="mt-2 font-semibold text-slate-900">{sample.title}</p><p className="mt-2 text-sm leading-relaxed text-slate-600">{sample.detail}</p></div>
            <div className="rounded-2xl border border-sky-100 bg-sky-50 p-5"><p className="text-xs font-bold uppercase tracking-wider text-sky-800">Simuliertes Verarbeitungsergebnis</p><p className="mt-2 text-sm leading-relaxed text-slate-800">{sample.output}</p><p className="mt-3 text-xs font-semibold text-slate-600">Dieses Ergebnis ist vorbereiteter Beispieldatentext – es wurde nicht von einem KI-Modell erzeugt.</p></div>
            <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4 text-sm text-slate-700"><input type="checkbox" checked={errorMode} onChange={(event) => { setErrorMode(event.target.checked); if (state !== 'Bereit') reset(); }} className="mt-0.5 h-4 w-4 accent-sky-700" /><span><strong>Fehlerfall simulieren</strong><br />Der nächste Start zeigt, wie ein Verbindungsfehler sichtbar wird und ein manueller Rückfall möglich bleibt.</span></label>
            <div className="flex flex-wrap gap-3"><button type="button" onClick={start} disabled={state !== 'Bereit' && state !== 'Fehler'} className="inline-flex flex-1 items-center justify-center rounded-xl bg-slate-950 px-5 py-3 font-bold text-white hover:bg-sky-800 disabled:cursor-not-allowed disabled:opacity-40"><Play className="mr-2 h-4 w-4" /> Workflow starten</button><button type="button" onClick={reset} className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-4 py-3 font-semibold text-slate-800 hover:bg-slate-50"><RotateCcw className="mr-2 h-4 w-4" /> Zurücksetzen</button></div>
          </div>

          <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-wider text-sky-700">Workflow-Status</p><h2 className="mt-1 text-2xl font-bold text-slate-950">Kontrollierte Verarbeitung</h2></div><span className={`rounded-full px-4 py-2 text-sm font-bold ${state === 'Abgeschlossen' ? 'bg-emerald-100 text-emerald-800' : state === 'Fehler' ? 'bg-rose-100 text-rose-800' : state === 'Pausiert' ? 'bg-amber-100 text-amber-900' : 'bg-sky-100 text-sky-900'}`}>{state}</span></div>
            <div className="grid gap-3 sm:grid-cols-4">{steps.map((step, index) => { const done = activeStep > index; const current = activeStep === index + 1 || (activeStep === 0 && index === 0); return <div key={step.title} className={`relative rounded-2xl border p-4 transition ${done ? 'border-emerald-200 bg-emerald-50' : current ? 'border-sky-400 bg-sky-50 shadow-sm' : 'border-slate-200 bg-slate-50'}`}><div className={`grid h-9 w-9 place-items-center rounded-full text-sm font-black ${done ? 'bg-emerald-600 text-white' : current ? 'bg-sky-700 text-white' : 'bg-slate-200 text-slate-600'}`}>{done ? <CheckCircle2 className="h-5 w-5" /> : `0${index + 1}`}</div><h3 className="mt-3 font-bold text-slate-950">{step.title}</h3><p className="mt-1 text-xs leading-relaxed text-slate-600">{step.description}</p></div>; })}</div>
            {state === 'In Prüfung' && <div className="rounded-2xl border border-sky-200 bg-sky-50 p-5"><div className="flex items-center gap-2 text-sky-900"><UserCheck className="h-5 w-5" /><h3 className="font-bold">Menschliche Freigabe erforderlich</h3></div><p className="mt-2 text-sm leading-relaxed text-slate-700">Prüfen Sie den vorbereiteten Inhalt, bevor eine echte Implementierung einen weiteren Schritt ausführen dürfte. In dieser Demo markiert die Freigabe nur den Abschluss des Beispiels.</p><button type="button" onClick={approve} className="mt-4 inline-flex items-center rounded-xl bg-emerald-700 px-5 py-3 font-bold text-white hover:bg-emerald-800">Beispiel freigeben <CheckCircle2 className="ml-2 h-4 w-4" /></button></div>}
            {state === 'Fehler' && <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5"><div className="flex items-center gap-2 text-rose-900"><CircleAlert className="h-5 w-5" /><h3 className="font-bold">Verbindung fehlgeschlagen</h3></div><p className="mt-2 text-sm leading-relaxed text-slate-700">Die Demo zeigt einen Fehlerzustand. Ein echtes System müsste den Vorgang sichtbar halten, eine verantwortliche Person informieren und einen manuellen Weg anbieten – statt den Fehler zu verschweigen.</p><div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={retry} className="rounded-xl bg-rose-700 px-5 py-3 font-bold text-white hover:bg-rose-800">Erneut versuchen</button><button type="button" onClick={() => { setState('Pausiert'); addLog('Fehler an manuelle Bearbeitung übergeben.'); }} className="rounded-xl border border-rose-300 px-5 py-3 font-semibold text-rose-900 hover:bg-white">Manuell übernehmen</button></div></div>}
            {state === 'Pausiert' && <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><div className="flex items-center gap-2 text-amber-900"><Pause className="h-5 w-5" /><h3 className="font-bold">Workflow pausiert / manuelle Bearbeitung</h3></div><p className="mt-2 text-sm leading-relaxed text-slate-700">Die Automatisierung führt keine weiteren Schritte aus. Eine Person kann den Vorgang außerhalb der Automation prüfen und weiterbearbeiten.</p><button type="button" onClick={() => { setState('Bereit'); addLog('Demo in den Ausgangszustand zurückgesetzt.'); }} className="mt-4 rounded-xl border border-amber-300 px-5 py-3 font-bold text-amber-950 hover:bg-white">Demo zurücksetzen</button></div>}
            {state === 'Abgeschlossen' && <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5"><div className="flex items-center gap-2 text-emerald-900"><CheckCircle2 className="h-5 w-5" /><h3 className="font-bold">Beispiel erfolgreich abgeschlossen</h3></div><p className="mt-2 text-sm leading-relaxed text-slate-700">Der Ablauf wurde nach menschlicher Freigabe als abgeschlossen markiert. Es wurde kein Dokument verschoben, keine Nachricht versendet und kein externes System verändert.</p></div>}
            <div className="rounded-2xl border border-slate-200 p-5"><div className="flex items-center justify-between gap-3"><h3 className="font-bold text-slate-950">Ereignisprotokoll der Demo</h3><Workflow className="h-5 w-5 text-slate-500" /></div><ul className="mt-3 space-y-2">{log.map((entry, index) => <li key={`${entry}-${index}`} className="border-l-2 border-slate-200 pl-3 text-sm leading-relaxed text-slate-600">{entry}</li>)}</ul></div>
            <div className="flex items-start gap-3 rounded-2xl bg-slate-950 p-5 text-white"><ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-emerald-300" /><div><h3 className="font-bold">Sicherheit durch klare Grenzen</h3><p className="mt-1 text-sm leading-relaxed text-slate-300">Diese Demo führt keine echte Automatisierung aus. In Kundenprojekten werden Datenflüsse, Zugriffe, Anbieter, menschliche Freigaben, Protokollierung und Rückfallwege vor dem Produktivstart separat geprüft.</p></div></div>
          </div>
        </div>
      </div></section>
      <section className="bg-slate-950 py-14 text-white"><div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8"><div><p className="text-sm font-bold uppercase tracking-wider text-sky-300">Nächster Schritt</p><h2 className="mt-2 text-2xl font-bold">Ein echter Prozess beginnt mit einer klaren Aufgabe.</h2><p className="mt-2 max-w-2xl text-slate-300">Wir prüfen zuerst, ob eine Automatisierung sinnvoll, sicher und wirtschaftlich ist.</p></div><Link to="/contact?topic=Prozessautomatisierung" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-sky-500 px-6 py-4 font-bold text-slate-950 hover:bg-sky-400">Prozess besprechen <ArrowRight className="ml-2 h-5 w-5" /></Link></div></section>
    </Layout>
  );
};
export default DemoAutomation;
