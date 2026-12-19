import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, Clock3, Eye, ShieldCheck, UserRound } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';

type Status = 'Neu' | 'In Prüfung' | 'Rückfrage offen' | 'Angebot vorbereiten' | 'Geschlossen';
type DemoLead = {
  id: string;
  company: string;
  service: string;
  summary: string;
  received: string;
  status: Status;
  nextAction: string;
};

const initialLeads: DemoLead[] = [
  {
    id: 'DEMO-104',
    company: 'Beispielbetrieb Sonnental',
    service: 'Website',
    summary: 'Die bestehende Website ist auf Mobilgeräten schwer zu bedienen. Gewünscht ist eine klare Leistungsübersicht.',
    received: 'Heute, 09:20',
    status: 'Neu',
    nextAction: 'Anfrage prüfen und fehlende Eckdaten notieren',
  },
  {
    id: 'DEMO-105',
    company: 'Musterwerk Nord',
    service: 'Anfragen nachfassen',
    summary: 'Angebotsanfragen werden aktuell in mehreren Postfächern bearbeitet. Eine zentrale Übersicht wird gesucht.',
    received: 'Gestern, 15:45',
    status: 'In Prüfung',
    nextAction: 'Anzahl der Kanäle und zuständige Person klären',
  },
  {
    id: 'DEMO-106',
    company: 'Fiktiv & Partner',
    service: 'Prozessautomatisierung',
    summary: 'Wiederkehrende Dokumente werden manuell sortiert. Zunächst soll ein kleiner, prüfbarer Pilot bewertet werden.',
    received: 'Gestern, 11:10',
    status: 'Rückfrage offen',
    nextAction: 'Beispiele ohne personenbezogene Daten anfordern',
  },
];

const nextStatus: Record<Status, Status> = {
  'Neu': 'In Prüfung',
  'In Prüfung': 'Angebot vorbereiten',
  'Rückfrage offen': 'In Prüfung',
  'Angebot vorbereiten': 'Geschlossen',
  'Geschlossen': 'Geschlossen',
};

const DemoAnfragen: React.FC = () => {
  const [leads, setLeads] = useState(initialLeads);
  const [selectedId, setSelectedId] = useState('DEMO-104');
  const [showDraft, setShowDraft] = useState(false);
  const selected = useMemo(() => leads.find((lead) => lead.id === selectedId) ?? leads[0], [leads, selectedId]);

  const advance = (id: string) => {
    setLeads((current) => current.map((lead) => lead.id === id
      ? { ...lead, status: nextStatus[lead.status], nextAction: nextStatus[lead.status] === 'Geschlossen' ? 'Vorgang abgeschlossen' : 'Nächsten Schritt manuell bestätigen' }
      : lead));
    setShowDraft(false);
  };

  const draft = selected
    ? `Guten Tag,

vielen Dank für Ihre Anfrage zum Thema ${selected.service.toLowerCase()}. Wir prüfen gerade die Angaben und melden uns mit den nächsten sinnvollen Schritten.

Damit wir den Umfang besser einschätzen können, würden wir gegebenenfalls noch einige Details abstimmen.

Freundliche Grüße
Ihr Team`
    : '';

  return (
    <Layout>
      <SEOHead
        title="Anfragen-Workflow – interaktive Demonstration"
        description="Interaktive Demonstration eines fiktiven, menschlich geprüften Anfrageprozesses für kleine Unternehmen."
        noIndex
      />
      <div className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-sm font-semibold text-amber-950">
        DEMONSTRATION · Ausschließlich fiktive Datensätze · Änderungen gelten nur in dieser Sitzung
      </div>
      <section className="bg-slate-950 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link to="/solutions" className="inline-flex items-center text-sm font-semibold text-sky-300 hover:text-white"><ArrowLeft className="mr-2 h-4 w-4" /> Zurück zu den Leistungen</Link>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-sky-300">Workflow-Demonstration</p>
          <h1 className="mt-3 text-3xl font-bold md:text-5xl">Keine Anfrage sollte im Postfach verschwinden.</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">Dieses kleine Beispiel zeigt eine zentrale Übersicht mit Status, nächster Aktion und einem Antwortentwurf. Ein Mensch prüft und entscheidet vor jedem externen Schritt.</p>
        </div>
      </section>

      <section className="w-full bg-white"><div className="mx-auto grid min-w-0 max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-950">Eingegangene Anfragen</h2>
            <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800">{leads.length} Demo-Einträge</span>
          </div>
          {leads.map((lead) => (
            <button key={lead.id} type="button" aria-pressed={selectedId === lead.id} onClick={() => { setSelectedId(lead.id); setShowDraft(false); }} className={`w-full rounded-2xl border p-5 text-left transition ${selectedId === lead.id ? 'border-sky-500 bg-sky-50 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0"><p className="text-xs font-bold tracking-wide text-slate-600">{lead.id} · {lead.received}</p><p className="mt-2 break-words font-bold text-slate-950">{lead.company}</p><p className="mt-1 break-words text-sm text-slate-600">{lead.service}</p></div>
                <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">{lead.status}</span>
              </div>
              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">{lead.summary}</p>
            </button>
          ))}
        </div>

        {selected && (
          <div className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8" role="region" aria-label="Details zur ausgewählten Demo-Anfrage" aria-live="polite">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[0.15em] text-sky-700">Ausgewählte Anfrage</p><h2 className="mt-2 break-words text-2xl font-bold text-slate-950">{selected.company}</h2></div>
              <div className="rounded-xl bg-sky-50 p-3 text-sky-800"><ClipboardCheck className="h-7 w-7" /></div>
            </div>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4"><UserRound className="h-5 w-5 text-slate-500" /><p className="mt-2 text-xs text-slate-500">Referenz</p><p className="font-semibold text-slate-900">{selected.id}</p></div>
              <div className="rounded-xl bg-slate-50 p-4"><Clock3 className="h-5 w-5 text-slate-500" /><p className="mt-2 text-xs text-slate-500">Status</p><p className="font-semibold text-slate-900">{selected.status}</p></div>
            </div>
            <div className="mt-6"><h3 className="font-bold text-slate-900">Anliegen</h3><p className="mt-2 leading-relaxed text-slate-600">{selected.summary}</p></div>
            <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50 p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-sky-800">Nächste Aktion</p>
              <p className="mt-2 font-semibold text-slate-900">{selected.nextAction}</p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => setShowDraft((visible) => !visible)} className="inline-flex flex-1 items-center justify-center rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50"><Eye className="mr-2 h-4 w-4" /> {showDraft ? 'Entwurf schließen' : 'Antwortentwurf ansehen'}</button>
              <button type="button" onClick={() => advance(selected.id)} disabled={selected.status === 'Geschlossen'} className="inline-flex flex-1 items-center justify-center rounded-xl bg-slate-950 px-5 py-3 font-bold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40">Status weiterführen <ArrowRight className="ml-2 h-4 w-4" /></button>
            </div>
            {showDraft && <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5"><p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">Nicht versendeter Entwurf</p><pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">{draft}</pre><p className="mt-4 text-xs font-semibold text-amber-800">Der Entwurf wird nicht versendet. Vor einer echten Antwort muss ein Mitarbeiter Inhalt, Empfänger und rechtliche Grundlage prüfen.</p></div>}
            {selected.status === 'Geschlossen' && <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" /> Demo-Vorgang abgeschlossen.</p>}
          </div>
        )}
      </div></section>

      <section className="bg-slate-50 py-12">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex items-start gap-3"><ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-emerald-700" /><div><h2 className="font-bold text-slate-950">Menschliche Freigabe bleibt Pflicht.</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">Diese Demo speichert nichts, kontaktiert niemanden und nutzt keine KI. Sie veranschaulicht nur einen möglichen Ablauf.</p></div></div>
          <Link to="/contact?topic=Anfrage-Workflow" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-sky-700 px-5 py-3 font-bold text-white hover:bg-sky-800">Workflow besprechen <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </div>
      </section>
    </Layout>
  );
};

export default DemoAnfragen;
