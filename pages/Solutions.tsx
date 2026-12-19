import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2, MessageSquareText, Search, Workflow } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';

const offers = [
  {
    icon: <Globe2 className="h-7 w-7" />,
    title: 'Website und bessere Anfragen',
    description: 'Eine klare, schnelle und mobilfreundliche Website, die Ihr Angebot erklärt und passende Besucher zur Anfrage führt.',
    deliverables: ['Seitenstruktur und Leistungsbeschreibungen', 'Technische Umsetzung für Mobilgeräte und Desktop', 'Anfrageformular und klare nächste Schritte', 'Technische Grundlagen und lokale SEO'],
    fit: 'Für Unternehmen ohne Website, mit veraltetem Auftritt oder zu wenigen passenden Anfragen.',
  },
  {
    icon: <MessageSquareText className="h-7 w-7" />,
    title: 'Anfragen erfassen und nachfassen',
    description: 'Ein klarer Ablauf vom Erstkontakt bis zum nächsten Schritt, damit Anfragen nachvollziehbar bleiben und nicht untergehen.',
    deliverables: ['Anfragen erfassen und weiterleiten', 'E-Mail- oder Team-Benachrichtigungen', 'Erinnerungen und Statusübersicht', 'CRM einrichten oder aufräumen, falls sinnvoll'],
    fit: 'Für Unternehmen, die Anfragen per Telefon, Website, E-Mail oder über soziale Medien erhalten.',
  },
  {
    icon: <Workflow className="h-7 w-7" />,
    title: 'Prozessautomatisierung und KI',
    description: 'Verbinden Sie wiederkehrende Arbeitsschritte, die Abläufe bremsen. KI setzen wir gezielt dort ein, wo Ergebnisse geprüft und sicher an Menschen übergeben werden können.',
    deliverables: ['Prozessaufnahme und Potenzialanalyse', 'Automatisierung vereinbarter Routineaufgaben', 'KI-gestützte Entwürfe, Vorsortierung oder Dokumentenbearbeitung', 'Tests, Dokumentation und Übergabe'],
    fit: 'Für Teams mit wiederkehrenden Verwaltungs- und Informationsaufgaben.',
  },
  {
    icon: <Search className="h-7 w-7" />,
    title: 'Suchmaschinen-Sichtbarkeit und Inhalte',
    description: 'Machen Sie es Kunden und Suchmaschinen leichter, Ihre Leistungen, Einsatzgebiete und wichtigen Seiten zu verstehen.',
    deliverables: ['Suchintention und Seitenstruktur', 'Struktur lokaler Leistungsseiten', 'Grundlagen der Onpage-SEO', 'Einfacher Messplan'],
    fit: 'Für Unternehmen, die zunächst eine solide Grundlage schaffen möchten.',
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
        <h1 className="text-4xl font-bold md:text-5xl">Ein nützliches digitales System – Schritt für Schritt.</h1>
        <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-brand-100">Wir beginnen bei Ihrer Customer Journey oder einer Aufgabe, die zu viel Zeit kostet. Bevor wir Software oder KI empfehlen, planen wir die einfachste sinnvolle Verbesserung.</p>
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
              <h3 className="mb-5 font-bold text-dark-900">Mögliche Projektbausteine</h3>
              <ul className="space-y-3">
                {offer.deliverables.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /><span className="min-w-0 break-words">{item}</span></li>)}
              </ul>
            </div>
            <Link to={`/contact?topic=${encodeURIComponent(offer.title)}`} className="mt-8 inline-flex items-center justify-center rounded-xl bg-dark-900 px-5 py-3 font-bold text-white transition hover:bg-brand-600">Leistung besprechen <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </div>
        </article>
      ))}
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
        <p className="mt-4 text-lg leading-relaxed text-gray-600">Die passende Lösung hängt von Ihren Systemen, Kundenerwartungen, Daten und Ihrem Budget ab. Erst klären wir den Umfang, dann sprechen wir über Preis und Umsetzung.</p>
        <Link to="/contact" className="mt-8 inline-flex items-center rounded-xl bg-dark-900 px-8 py-4 font-bold text-white transition hover:bg-brand-900">Projekt beschreiben <ArrowRight className="ml-2 h-5 w-5" /></Link>
      </div>
    </section>
  </Layout>
);

export default Solutions;
