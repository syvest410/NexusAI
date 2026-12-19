import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck, Clock3, Download, Eye, Filter, Plus, Search, ShieldCheck, UserRound, X } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';

type Status = 'Neu' | 'In Prüfung' | 'Rückfrage offen' | 'Angebot vorbereiten' | 'Geschlossen';
type DemoLead = { id: string; company: string; service: string; summary: string; received: string; status: Status; nextAction: string };

const initialLeads: DemoLead[] = [
  { id: 'DEMO-104', company: 'Beispielbetrieb Sonnental', service: 'Website', summary: 'Die bestehende Website ist auf Mobilgeräten schwer zu bedienen. Gewünscht ist eine klare Leistungsübersicht.', received: 'Heute, 09:20', status: 'Neu', nextAction: 'Anfrage prüfen und fehlende Eckdaten notieren' },
  { id: 'DEMO-105', company: 'Musterwerk Nord', service: 'Anfragen nachfassen', summary: 'Angebotsanfragen werden aktuell in mehreren Postfächern bearbeitet. Eine zentrale Übersicht wird gesucht.', received: 'Gestern, 15:45', status: 'In Prüfung', nextAction: 'Anzahl der Kanäle und zuständige Person klären' },
  { id: 'DEMO-106', company: 'Fiktiv & Partner', service: 'Prozessautomatisierung', summary: 'Wiederkehrende Dokumente werden manuell sortiert. Zunächst soll ein kleiner, prüfbarer Pilot bewertet werden.', received: 'Gestern, 11:10', status: 'Rückfrage offen', nextAction: 'Beispiele ohne personenbezogene Daten anfordern' },
];
const statuses: Status[] = ['Neu', 'In Prüfung', 'Rückfrage offen', 'Angebot vorbereiten', 'Geschlossen'];
const nextStatus: Record<Status, Status> = { 'Neu': 'In Prüfung', 'In Prüfung': 'Angebot vorbereiten', 'Rückfrage offen': 'In Prüfung', 'Angebot vorbereiten': 'Geschlossen', 'Geschlossen': 'Geschlossen' };

const DemoAnfragen: React.FC = () => {
  const [leads, setLeads] = useState(initialLeads);
  const [selectedId, setSelectedId] = useState('DEMO-104');
  const [showDraft, setShowDraft] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'Alle' | Status>('Alle');
  const [showNew, setShowNew] = useState(false);
  const [newCompany, setNewCompany] = useState('');
  const [newService, setNewService] = useState('Website');
  const [newSummary, setNewSummary] = useState('');
  const [notice, setNotice] = useState('');

  const filtered = useMemo(() => leads.filter((lead) => (filter === 'Alle' || lead.status === filter) && `${lead.company} ${lead.service} ${lead.summary} ${lead.id}`.toLowerCase().includes(query.toLowerCase())), [filter, leads, query]);
  const selected = useMemo(() => filtered.find((lead) => lead.id === selectedId) ?? filtered[0], [filtered, selectedId]);
  const counts = useMemo(() => statuses.reduce((acc, status) => ({ ...acc, [status]: leads.filter((lead) => lead.status === status).length }), {} as Record<Status, number>), [leads]);

  const advance = (id: string) => {
    setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, status: nextStatus[lead.status], nextAction: nextStatus[lead.status] === 'Geschlossen' ? 'Vorgang abgeschlossen' : 'Nächsten Schritt manuell bestätigen' } : lead));
    setShowDraft(false);
    setNotice('Demo-Status aktualisiert. Es wurde keine externe Aktion ausgelöst.');
  };

  const addDemoLead = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const id = `DEMO-${107 + leads.length - initialLeads.length}`;
    const lead: DemoLead = { id, company: newCompany.trim(), service: newService, summary: newSummary.trim(), received: 'Gerade eben', status: 'Neu', nextAction: 'Neue Demo-Anfrage prüfen und zuständige Person festlegen' };
    setLeads((current) => [lead, ...current]);
    setSelectedId(id); setFilter('Alle'); setQuery(''); setShowNew(false); setNewCompany(''); setNewSummary(''); setNotice('Fiktiver Demo-Eintrag hinzugefügt. Er bleibt nur bis zum Neuladen dieser Seite erhalten.');
  };

  const exportCsv = () => {
    const rows = [['Referenz', 'Unternehmen', 'Leistung', 'Eingang', 'Status', 'Nächste Aktion', 'Zusammenfassung'], ...leads.map((lead) => [lead.id, lead.company, lead.service, lead.received, lead.status, lead.nextAction, lead.summary])];
    const csv = rows.map((row) => row.map((cell) => `"${cell.replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob); const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'umsetzia-demo-anfragen.csv'; document.body.appendChild(anchor); anchor.click(); anchor.remove(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice('CSV mit ausschließlich fiktiven Demo-Daten wurde erstellt.');
  };

  const draft = selected ? `Guten Tag,\n\nvielen Dank für Ihre Anfrage zum Thema ${selected.service.toLowerCase()}. Wir prüfen gerade die Angaben und melden uns mit den nächsten sinnvollen Schritten.\n\nDamit wir den Umfang besser einschätzen können, würden wir gegebenenfalls noch einige Details abstimmen.\n\nFreundliche Grüße\nIhr Team` : '';

  return (
    <Layout>
      <SEOHead title="Anfragen-Workflow – interaktive Demonstration" description="Interaktive Demonstration eines fiktiven, menschlich geprüften Anfrageprozesses für kleine Unternehmen." noIndex />
      <div className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-sm font-semibold text-amber-950">DEMONSTRATION · Ausschließlich fiktive Datensätze · Keine Speicherung oder Verbindung zu externen Systemen</div>
      <section className="bg-slate-950 py-14 text-white"><div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link to="/solutions" className="inline-flex items-center text-sm font-semibold text-sky-300 hover:text-white"><ArrowLeft className="mr-2 h-4 w-4" /> Zurück zu den Leistungen</Link>
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.16em] text-sky-300">Workflow-Demonstration</p>
        <h1 className="mt-3 text-3xl font-bold md:text-5xl">Keine Anfrage sollte im Postfach verschwinden.</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">Erkunden Sie eine Beispiel-Pipeline: Einträge suchen, nach Status filtern, einen fiktiven Vorgang ergänzen, den nächsten Schritt prüfen und Demo-Daten exportieren. Alle Änderungen bleiben lokal in dieser Sitzung.</p>
      </div></section>

      <section className="bg-slate-50 py-8"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 sm:px-6 md:grid-cols-5 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs font-semibold text-slate-500">Alle Demo-Einträge</p><p className="mt-1 text-2xl font-bold text-slate-950">{leads.length}</p></div>
        {statuses.slice(0, 4).map((status) => <div key={status} className="rounded-2xl border border-slate-200 bg-white p-4"><p className="text-xs font-semibold text-slate-500">{status}</p><p className="mt-1 text-2xl font-bold text-slate-950">{counts[status]}</p></div>)}
      </div></section>

      <section className="w-full bg-white"><div className="mx-auto grid min-w-0 max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-bold text-slate-950">Eingegangene Anfragen</h2><span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800">{filtered.length} angezeigt</span></div>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="relative block"><span className="sr-only">Demo-Anfragen durchsuchen</span><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Suche nach Betrieb oder Anliegen" className="w-full rounded-xl border border-slate-300 py-3 pl-10 pr-3 text-sm text-slate-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100" /></label>
            <label className="flex items-center gap-2 rounded-xl border border-slate-300 px-3"><Filter className="h-4 w-4 text-slate-500" /><span className="sr-only">Nach Status filtern</span><select value={filter} onChange={(event) => setFilter(event.target.value as 'Alle' | Status)} className="min-w-0 bg-transparent py-3 text-sm font-semibold text-slate-800 outline-none"><option>Alle</option>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label>
          </div>
          <div className="flex flex-wrap gap-2"><button type="button" onClick={() => setShowNew((value) => !value)} className="inline-flex items-center rounded-xl bg-slate-950 px-4 py-3 text-sm font-bold text-white hover:bg-sky-800"><Plus className="mr-2 h-4 w-4" /> Demo-Eintrag hinzufügen</button><button type="button" onClick={exportCsv} className="inline-flex items-center rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"><Download className="mr-2 h-4 w-4" /> CSV exportieren</button></div>
          {showNew && <form onSubmit={addDemoLead} className="space-y-3 rounded-2xl border border-sky-200 bg-sky-50 p-4"><div className="flex items-center justify-between"><h3 className="font-bold text-slate-950">Fiktive Anfrage ergänzen</h3><button type="button" onClick={() => setShowNew(false)} aria-label="Formular schließen" className="rounded-lg p-2 text-slate-600 hover:bg-white"><X className="h-4 w-4" /></button></div><label className="block text-sm font-semibold text-slate-700">Beispielbetrieb<input required maxLength={80} value={newCompany} onChange={(event) => setNewCompany(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" placeholder="z. B. Musterbetrieb West" /></label><label className="block text-sm font-semibold text-slate-700">Thema<select value={newService} onChange={(event) => setNewService(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"><option>Website</option><option>Anfragen nachfassen</option><option>Prozessautomatisierung</option></select></label><label className="block text-sm font-semibold text-slate-700">Kurze Zusammenfassung<textarea required maxLength={500} rows={3} value={newSummary} onChange={(event) => setNewSummary(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900" placeholder="Welche fiktive Herausforderung besteht?" /></label><button type="submit" className="w-full rounded-xl bg-sky-700 px-4 py-3 font-bold text-white hover:bg-sky-800">Demo-Eintrag erstellen</button><p className="text-xs text-slate-600">Keine echten Personen- oder Kundendaten eingeben. Der Eintrag wird nicht gespeichert.</p></form>}
          {filtered.length === 0 && <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">Keine passenden Demo-Einträge gefunden. Ändern Sie die Suche oder den Filter.</div>}
          {filtered.map((lead) => <button key={lead.id} type="button" aria-pressed={selected?.id === lead.id} onClick={() => { setSelectedId(lead.id); setShowDraft(false); }} className={`w-full rounded-2xl border p-5 text-left transition ${selected?.id === lead.id ? 'border-sky-500 bg-sky-50 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
            <div className="flex items-start justify-between gap-3"><div className="min-w-0"><p className="text-xs font-bold tracking-wide text-slate-600">{lead.id} · {lead.received}</p><p className="mt-2 break-words font-bold text-slate-950">{lead.company}</p><p className="mt-1 break-words text-sm text-slate-600">{lead.service}</p></div><span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">{lead.status}</span></div><p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">{lead.summary}</p>
          </button>)}
        </div>

        {selected ? <div className="min-w-0 self-start rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8" role="region" aria-label="Details zur ausgewählten Demo-Anfrage" aria-live="polite">
          <div className="flex items-center justify-between gap-3"><div className="min-w-0"><p className="text-xs font-bold uppercase tracking-[0.15em] text-sky-700">Ausgewählte Anfrage</p><h2 className="mt-2 break-words text-2xl font-bold text-slate-950">{selected.company}</h2></div><div className="rounded-xl bg-sky-50 p-3 text-sky-800"><ClipboardCheck className="h-7 w-7" /></div></div>
          <div className="mt-7 grid gap-4 sm:grid-cols-2"><div className="rounded-xl bg-slate-50 p-4"><UserRound className="h-5 w-5 text-slate-500" /><p className="mt-2 text-xs text-slate-500">Referenz</p><p className="font-semibold text-slate-900">{selected.id}</p></div><div className="rounded-xl bg-slate-50 p-4"><Clock3 className="h-5 w-5 text-slate-500" /><p className="mt-2 text-xs text-slate-500">Status</p><p className="font-semibold text-slate-900">{selected.status}</p></div></div>
          <div className="mt-6"><h3 className="font-bold text-slate-900">Anliegen</h3><p className="mt-2 leading-relaxed text-slate-600">{selected.summary}</p></div>
          <div className="mt-6 rounded-2xl border border-sky-100 bg-sky-50 p-5"><p className="text-xs font-bold uppercase tracking-wide text-sky-800">Nächste Aktion</p><p className="mt-2 font-semibold text-slate-900">{selected.nextAction}</p></div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row"><button type="button" onClick={() => setShowDraft((visible) => !visible)} className="inline-flex flex-1 items-center justify-center rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:bg-slate-50"><Eye className="mr-2 h-4 w-4" /> {showDraft ? 'Entwurf schließen' : 'Antwortentwurf ansehen'}</button><button type="button" onClick={() => advance(selected.id)} disabled={selected.status === 'Geschlossen'} className="inline-flex flex-1 items-center justify-center rounded-xl bg-slate-950 px-5 py-3 font-bold text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40">Status weiterführen <ArrowRight className="ml-2 h-4 w-4" /></button></div>
          {showDraft && <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-5"><p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">Nicht versendeter Entwurf</p><pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700">{draft}</pre><p className="mt-4 text-xs font-semibold text-amber-800">Der Entwurf wird nicht versendet. Vor einer echten Antwort muss ein Mitarbeiter Inhalt, Empfänger und rechtliche Grundlage prüfen.</p></div>}
          {selected.status === 'Geschlossen' && <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-emerald-700"><CheckCircle2 className="h-4 w-4" /> Demo-Vorgang abgeschlossen.</p>}
        </div> : <div className="rounded-3xl border border-dashed border-slate-300 p-8 text-center text-slate-600">Wählen Sie einen Demo-Eintrag aus.</div>}
      </div></section>

      <section className="bg-slate-50 py-12"><div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8"><div className="flex items-start gap-3"><ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-emerald-700" /><div><h2 className="font-bold text-slate-950">Menschliche Freigabe bleibt Pflicht.</h2><p className="mt-1 text-sm leading-relaxed text-slate-600">Diese Demo speichert nichts dauerhaft, kontaktiert niemanden und nutzt keine KI. CSV-Export enthält nur die fiktiven Beispieldaten.</p></div></div><Link to="/contact?topic=Anfrage-Workflow" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-sky-700 px-5 py-3 font-bold text-white hover:bg-sky-800">Workflow besprechen <ArrowRight className="ml-2 h-4 w-4" /></Link></div></section>
      {notice && <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-xl" role="status" aria-live="polite">{notice}<button type="button" className="ml-3 text-sky-800 underline" onClick={() => setNotice('')}>Schließen</button></div>}
    </Layout>
  );
};
export default DemoAnfragen;
