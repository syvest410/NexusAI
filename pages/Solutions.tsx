import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2, MessageSquareText, ShieldCheck, Workflow } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';

const offers = [
  {
    icon: <Globe2 className="h-7 w-7" />,
    title: 'Website und bessere Anfragen',
    description: 'Eine klare, schnelle und mobilfreundliche Website, die Ihr Angebot erklärt und passende Besucher zur Anfrage führt.',
    deliverables: ['Abgestimmte Seitenstruktur und Inhalte', 'Responsives Design für Mobilgeräte und Desktop', 'Kontaktweg mit geprüften Testfällen', 'Technische SEO-Grundlagen und Übergabedokumentation'],
    fit: 'Für Unternehmen ohne Website oder mit einem Auftritt, der Angebot und Kontaktweg nicht klar vermittelt.',
  },
  {
    icon: <MessageSquareText className="h-7 w-7" />,
    title: 'Anfragen erfassen und nachfassen',
    description: 'Ein klarer Ablauf vom Erstkontakt bis zum nächsten Schritt, damit Anfragen nachvollziehbar bleiben und nicht untergehen.',
    deliverables: ['Abgestimmte Erfassungsfelder und Statusstufen', 'Zuständigkeiten und nächste Schritte', 'Benachrichtigungen und Erinnerungsregeln nach Prüfung', 'Testfälle, Fehlerweg und Bedienungsanleitung'],
    fit: 'Für Unternehmen, die Anfragen über mehrere Kanäle erhalten und den Bearbeitungsstand nachvollziehen möchten.',
  },
  {
    icon: <Workflow className="h-7 w-7" />,
    title: 'Prozessautomatisierung und KI',
    description: 'Verbinden Sie wiederkehrende Arbeitsschritte, die Abläufe bremsen. KI setzen wir gezielt dort ein, wo Ergebnisse geprüft und sicher an Menschen übergeben werden können.',
    deliverables: ['Prozessaufnahme und Machbarkeitsprüfung', 'Eine klar abgegrenzte Automatisierung im vereinbarten Umfang', 'Menschliche Freigabe und manueller Rückfallweg', 'Fehler-, Datenschutz- und Funktionstests mit Dokumentation'],
    fit: 'Für Teams mit wiederkehrenden, klar regelbaren Aufgaben und einem benennbaren Prozessverantwortlichen.',
  },
  {
    icon: <ShieldCheck className="h-7 w-7" />,
    title: 'Wartung und Weiterentwicklung',
    description: 'Nach der Übergabe können wir vereinbarte Pflege- und Optimierungsaufgaben übernehmen – mit klar definiertem Umfang statt unbegrenzter Verfügbarkeit.',
    deliverables: ['Festgelegtes Kontingent für Updates oder kleine Änderungen', 'Regelmäßige Prüfung vereinbarter Funktionen', 'Dokumentierter Status und Empfehlungen', 'Klare Supportzeiten und Reaktionsziele'],
    fit: 'Für Unternehmen, die nach einem Projekt eine definierte laufende Betreuung wünschen.',
  },
];

const Solutions: React.FC = () => (
  <Layout>
    <SEOHead
      title="Websites, Anfragen und Automatisierung"
      description="Entdecken Sie die Leistungen von Umsetzia für kleine Unternehmen in Deutschland: Websites, Anfragebearbeitung, Automatisierung und Sichtbarkeit."
    />

    <section className="bg-dark-900 py-20 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-brand-300">Leistungen</p>
        <h1 className="text-4xl font-bold md:text-5xl">Digitale Systeme mit klarem Umfang und nachvollziehbarem Ergebnis.</h1>
        <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-brand-100">Websites, strukturierte Anfrageprozesse und gezielte Automatisierung. Wir klären zuerst den Bedarf, definieren Lieferumfang und Tests und setzen erst nach gemeinsamer Freigabe um.</p>
      </div>
    </section>

    <section className="mx-auto max-w-7xl space-y-7 px-4 py-16 sm:px-6 lg:px-8">
      {offers.map((offer, index) => (
        <article key={offer.title} className="grid min-w-0 gap-8 rounded-3xl border border-gray-200 bg-white p-7 shadow-sm md:grid-cols-[1.1fr_0.9fr] md:p-10">
          <div className="min-w-0">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-900">{offer.icon}</div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-900">0{index + 1}</p>
            <h2 className="break-words text-2xl font-bold text-dark-900 md:text-3xl">{offer.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">{offer.description}</p>
            <p className="mt-6 rounded-xl bg-gray-50 p-4 text-sm leading-relaxed text-gray-700"><strong>Passt häufig, wenn:</strong> {offer.fit}</p>
          </div>
          <div className="flex min-w-0 flex-col justify-between rounded-2xl bg-gray-50 p-6">
            <div>
              <h3 className="mb-5 font-bold text-dark-900">Typische Bestandteile – final im Angebot festgelegt</h3>
              <ul className="space-y-3">
                {offer.deliverables.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /><span className="min-w-0 break-words">{item}</span></li>)}
              </ul>
            </div>
            <Link to={`/contact?topic=${encodeURIComponent(offer.title)}`} className="mt-8 inline-flex items-center justify-center rounded-xl bg-dark-900 px-5 py-3 font-bold text-white transition hover:bg-brand-600">Leistung besprechen <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </div>
        </article>
      ))}
    </section>

    <section className="bg-dark-900 py-16 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div><p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-300">Unser Ablauf</p><h2 className="mt-3 text-3xl font-bold">Von der ersten Frage bis zur sauberen Übergabe.</h2><p className="mt-4 leading-relaxed text-brand-100">Jedes Projekt erhält einen vereinbarten Umfang, nachvollziehbare Prüfschritte und eine verantwortliche Ansprechperson.</p></div>
        <ol className="grid gap-3 sm:grid-cols-2">{[['01','Verstehen','Ziel, Ist-Prozess und Anforderungen klären.'],['02','Abgrenzen','Lieferumfang, Annahmen und Ausschlüsse festhalten.'],['03','Umsetzen & testen','In vereinbartem Umfang bauen und Testfälle prüfen.'],['04','Übergeben','Zugänge, Anleitung und Supportgrenzen dokumentieren.']].map(([n,title,desc]) => <li key={n} className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"><span className="text-xs font-bold tracking-widest text-brand-300">{n}</span><h3 className="mt-2 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">{desc}</p></li>)}</ol>
      </div>
    </section>

    <section className="bg-slate-950 py-16 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-300">Interaktive Beispiele</p>
        <h2 className="mt-3 max-w-3xl text-3xl font-bold">Nicht nur darüber sprechen. Abläufe selbst erkunden.</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Link to="/demo/anfragen" className="group rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition hover:border-brand-300/50 hover:bg-white/[0.08]"><p className="text-sm font-bold text-brand-300">01 · ANFRAGEN</p><h3 className="mt-2 text-xl font-bold">Anfrage-Pipeline ausprobieren</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">Beispiel-Einträge suchen, filtern, ergänzen, weiterführen und exportieren – ausschließlich lokal mit fiktiven Daten.</p><span className="mt-5 inline-flex items-center font-bold text-white">Demo öffnen <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span></Link>
          <Link to="/demo/automation" className="group rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition hover:border-brand-300/50 hover:bg-white/[0.08]"><p className="text-sm font-bold text-brand-300">02 · AUTOMATISIERUNG</p><h3 className="mt-2 text-xl font-bold">Kontrollierten Workflow durchspielen</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">Freigabe, Fehlerzustand, Wiederholung und manuellen Rückfallweg selbst testen.</p><span className="mt-5 inline-flex items-center font-bold text-white">Demo öffnen <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span></Link>
          <Link to="/demo/website-starter" className="group rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition hover:border-brand-300/50 hover:bg-white/[0.08] md:col-span-2"><p className="text-sm font-bold text-brand-300">03 · WEBSITE-STARTER</p><h3 className="mt-2 text-xl font-bold">Konfigurierbare Kundenwebsite ansehen</h3><p className="mt-2 text-sm leading-relaxed text-slate-300">Ein reales React-Grundgerüst wird aus einer typisierten Unternehmensk Konfiguration aufgebaut. Fiktive Inhalte, keine Formulare oder Datenübermittlung.</p><span className="mt-5 inline-flex items-center font-bold text-white">Starter-Demo öffnen <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" /></span></Link>
        </div>
      </div>
    </section>

    <section className="bg-sky-50 py-16">
      <div className="mx-auto grid min-w-0 max-w-5xl gap-8 px-4 text-center sm:px-6 md:grid-cols-[1fr_auto] md:items-center md:text-left lg:px-8">
        <div className="min-w-0">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-sky-700">Ein konkretes Beispiel</p>
          <h2 className="mt-2 break-words text-3xl font-bold text-dark-900">So kann eine Website für einen lokalen Handwerksbetrieb aussehen.</h2>
          <p className="mt-3 leading-relaxed text-gray-600">Die Demo nutzt ausschließlich erfundene Firmendaten. Sie zeigt Struktur, Leistungsdarstellung und einen nachvollziehbaren Anfrageweg – keine echte Kundenreferenz.</p>
        </div>
        <Link to="/demo/handwerk" className="inline-flex items-center justify-center rounded-xl bg-dark-900 px-6 py-4 font-bold text-white transition hover:bg-sky-700">Demo ansehen <ArrowRight className="ml-2 h-5 w-5" /></Link>
      </div>
    </section>

    <section className="bg-brand-50 py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-dark-900">Nicht jedes Unternehmen braucht dieselben Werkzeuge.</h2>
        <p className="mt-4 text-lg leading-relaxed text-gray-600">Die genannten Bestandteile sind keine Pauschal- oder Festpreisversprechen. Der konkrete Umfang, Preis, Zeitplan, Drittanbieter-Kosten und die Abnahmekriterien werden nach Klärung Ihrer Anforderungen schriftlich vereinbart.</p>
        <Link to="/contact" className="mt-8 inline-flex items-center rounded-xl bg-dark-900 px-8 py-4 font-bold text-white transition hover:bg-brand-900">Projekt beschreiben <ArrowRight className="ml-2 h-5 w-5" /></Link>
      </div>
    </section>
  </Layout>
);

export default Solutions;
