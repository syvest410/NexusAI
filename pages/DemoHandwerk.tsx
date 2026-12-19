import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock3, Hammer, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';

const services = [
  { title: 'Badmodernisierung', text: 'Planung und handwerkliche Umsetzung aus einer Hand – vom ersten Gespräch bis zur sauberen Übergabe.' },
  { title: 'Reparatur und Instandhaltung', text: 'Kleinere Reparaturen und regelmäßige Arbeiten nach klarer Abstimmung.' },
  { title: 'Innenausbau', text: 'Praktische Lösungen für Räume, die besser zu Ihrem Alltag passen sollen.' },
];

const DemoHandwerk: React.FC = () => (
  <Layout>
    <SEOHead
      title="Handwerksbetrieb – Website-Demonstration"
      description="Fiktives Beispiel einer klaren Website für einen lokalen Handwerksbetrieb. Alle Firmendaten sind erfunden."
      noIndex
    />

    <div className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-sm font-semibold text-amber-950">
      DEMONSTRATION · Fiktiver Beispielbetrieb und erfundene Angaben · Keine echte Firma
    </div>

    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(14,165,233,0.22),transparent_35%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center md:py-28 lg:px-8">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-sky-100">
            <Hammer className="h-4 w-4" /> Handwerk mit Plan
          </div>
          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Gute Arbeit beginnt mit einem klaren Gespräch.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">Ein fiktives Beispiel dafür, wie ein lokaler Handwerksbetrieb Leistungen verständlich erklären, Vertrauen aufbauen und passende Projektanfragen erleichtern kann.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#leistungen" className="inline-flex items-center justify-center rounded-xl bg-sky-500 px-6 py-4 font-bold text-slate-950 transition hover:bg-sky-400">Leistungen ansehen <ArrowRight className="ml-2 h-5 w-5" /></a>
            <Link to="/contact?topic=Website-Demonstration%20Handwerk" className="inline-flex items-center justify-center rounded-xl border border-white/20 px-6 py-4 font-bold text-white transition hover:bg-white/10">Ähnliche Website besprechen</Link>
          </div>
          <p className="mt-5 text-xs text-slate-400">Beispielinhalte – vor einer echten Nutzung durch geprüfte Unternehmensangaben zu ersetzen.</p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-7 shadow-2xl backdrop-blur">
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <div><p className="text-sm text-slate-400">Beispielbetrieb</p><p className="text-2xl font-bold">Werkraum Muster</p></div>
            <div className="rounded-2xl bg-sky-400/15 p-4 text-sky-300"><Wrench className="h-8 w-8" /></div>
          </div>
          <div className="grid gap-5 py-6 sm:grid-cols-2">
            <div><MapPin className="mb-2 h-5 w-5 text-sky-300" /><p className="font-semibold">Musterstadt</p><p className="text-sm text-slate-400">Fiktives Einsatzgebiet</p></div>
            <div><Clock3 className="mb-2 h-5 w-5 text-sky-300" /><p className="font-semibold">Klare Absprachen</p><p className="text-sm text-slate-400">Rückmeldung nach Prüfung der Anfrage</p></div>
          </div>
          <div className="rounded-2xl bg-slate-900/80 p-5">
            <p className="text-sm font-semibold text-sky-200">So läuft ein Projekt ab</p>
            <ol className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex gap-3"><span className="font-bold text-sky-300">01</span> Anliegen und Rahmen klären</li>
              <li className="flex gap-3"><span className="font-bold text-sky-300">02</span> Umfang und nächsten Schritt abstimmen</li>
              <li className="flex gap-3"><span className="font-bold text-sky-300">03</span> Angebot und Zeitplan erhalten</li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section id="leistungen" className="w-full bg-white"><div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">Beispielhafte Leistungen</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">Was soll bei Ihnen besser werden?</h2>
        <p className="mt-5 text-lg leading-relaxed text-slate-600">Eine gute lokale Website beantwortet die wichtigsten Fragen früh: Was wird angeboten? Für wen? In welchem Gebiet? Wie geht es weiter?</p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {services.map((service) => (
          <article key={service.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="mb-5 inline-flex rounded-xl bg-sky-50 p-3 text-sky-700"><Wrench className="h-6 w-6" /></div>
            <h3 className="text-xl font-bold text-slate-950">{service.title}</h3>
            <p className="mt-3 leading-relaxed text-slate-600">{service.text}</p>
          </article>
        ))}
      </div>
    </div></section>

    <section className="bg-slate-50 py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">Verständlicher Ablauf</p>
          <h2 className="mt-3 text-3xl font-bold text-slate-950 md:text-4xl">Wissen, was als Nächstes passiert.</h2>
          <p className="mt-5 leading-relaxed text-slate-600">Das Beispiel zeigt eine einfache Kontaktstrecke ohne erfundene Bewertungen, Erfolgszahlen oder falsche Verfügbarkeitsversprechen.</p>
          <ul className="mt-7 space-y-4">
            {['Klare Leistungsbeschreibungen statt allgemeiner Werbeversprechen', 'Ein nachvollziehbarer Ablauf vom Erstkontakt bis zum Angebot', 'Eindeutige Kontaktmöglichkeit und realistische Erwartungen'].map((item) => <li key={item} className="flex gap-3 text-slate-700"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />{item}</li>)}
          </ul>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <ShieldCheck className="h-9 w-9 text-sky-700" />
          <h3 className="mt-5 text-2xl font-bold text-slate-950">Ehrlich und nachvollziehbar</h3>
          <p className="mt-3 leading-relaxed text-slate-600">Auf einer echten Kundenwebsite würden hier geprüfte Angaben zum Unternehmen, zu Qualifikationen, Einsatzgebiet, Erreichbarkeit und Datenschutz stehen. In dieser Demo bleiben diese Angaben bewusst fiktiv.</p>
          <Link to="/contact?topic=Handwerksbetrieb%20Website" className="mt-7 inline-flex items-center font-bold text-sky-800 hover:text-sky-950">Eine ähnliche Website planen <ArrowRight className="ml-2 h-4 w-4" /></Link>
        </div>
      </div>
    </section>

    <section className="bg-sky-50 px-4 py-14">
      <div className="mx-auto flex max-w-5xl flex-col gap-5 rounded-3xl border border-sky-100 bg-white p-7 shadow-sm md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">Zweites Beispiel</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">Ein Anfrageprozess mit klaren nächsten Schritten.</h2>
          <p className="mt-2 max-w-2xl text-slate-600">Sehen Sie, wie eine fiktive Anfrageübersicht mit Status, Aufgaben und menschlicher Freigabe funktionieren kann.</p>
        </div>
        <Link to="/demo/anfragen" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-slate-950 px-6 py-4 font-bold text-white hover:bg-sky-700">Workflow-Demo öffnen <ArrowRight className="ml-2 h-5 w-5" /></Link>
      </div>
    </section>

    <section className="bg-slate-950 px-4 py-16 text-center text-white">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold md:text-4xl">Eine Website, die den nächsten Schritt erleichtert.</h2>
        <p className="mt-4 text-lg text-slate-300">Dies ist ein Konzeptbeispiel. Ein echtes Projekt beginnt mit Ihren Leistungen, Kunden und Abläufen.</p>
        <Link to="/contact?topic=Website%20für%20lokalen%20Dienstleister" className="mt-8 inline-flex items-center rounded-xl bg-sky-500 px-7 py-4 font-bold text-slate-950 hover:bg-sky-400">Projekt besprechen <ArrowRight className="ml-2 h-5 w-5" /></Link>
      </div>
    </section>
  </Layout>
);

export default DemoHandwerk;
