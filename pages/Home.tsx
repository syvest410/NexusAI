import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, CheckCircle2, ClipboardList, Globe2, MessageSquareText, Workflow } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import ROICalculator from '../components/ROICalculator';
import StrategyGenerator from '../components/StrategyGenerator';

const segments = [
  {
    title: 'Lokale Dienstleistungsbetriebe',
    examples: 'Handwerk, Reparatur, haushaltsnahe Dienste und lokale Anbieter',
    focus: 'Machen Sie es Kundinnen und Kunden vor Ort leichter, Ihr Angebot zu verstehen, anzufragen und zeitnah eine Antwort zu erhalten.',
  },
  {
    title: 'Freiberufliche und beratende Dienstleistungen',
    examples: 'Beratung, Agenturen und selbstständige Fachleute',
    focus: 'Machen Sie aus wiederkehrender Verwaltung, Dokumentenbearbeitung und Nachverfolgung klare, verlässliche Abläufe.',
  },
  {
    title: 'Onlinehandel',
    examples: 'Kleine Onlineshops und wachsende Produktmarken',
    focus: 'Verbessern Sie Produktsuche, Kundenanfragen, Bestellkommunikation und interne Übergaben.',
  },
];

const services = [
  {
    icon: <Globe2 className="h-7 w-7" />,
    title: 'Websites, die Kunden Orientierung geben',
    description: 'Klare Leistungsseiten, hilfreiche Handlungsaufforderungen und mobiloptimierte Seiten zeigen Besuchern den nächsten Schritt.',
    items: ['Website-Struktur und Texte', 'Anfrageformulare und Kontaktwege', 'Grundlagen für lokale Suche'],
  },
  {
    icon: <MessageSquareText className="h-7 w-7" />,
    title: 'Anfragen erfassen und nachfassen',
    description: 'Vermeiden Sie Lücken zwischen einer neuen Anfrage und dem nächsten sinnvollen Schritt – mit passenden Werkzeugen.',
    items: ['Anfragen weiterleiten und Benachrichtigungen', 'Erinnerungen zur Nachverfolgung', 'Einfache CRM-Einrichtung und Übergabe'],
  },
  {
    icon: <Workflow className="h-7 w-7" />,
    title: 'Praktische Prozessautomatisierung',
    description: 'Verbinden Sie wiederkehrende Arbeitsschritte Ihrer vorhandenen Werkzeuge. KI kommt nur dort zum Einsatz, wo sie einen konkreten Prozess verbessert.',
    items: ['Verwaltungs- und Dokumentenabläufe', 'Kundenanfragen vorsortieren', 'KI-unterstützte interne Prozesse'],
  },
];

const Home: React.FC = () => {
  return (
    <Layout>
      <SEOHead
        title="Websites und praktische Automatisierung für kleine Unternehmen"
        description="Umsetzia unterstützt kleine Unternehmen in Deutschland mit klaren Websites, besserer Anfragebearbeitung und praktischer Prozessautomatisierung."
      />

      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(#dbeafe_1px,transparent_1px)] [background-size:18px_18px] opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
              <Bot className="h-4 w-4" /> Websites · Anfragen · Automatisierung
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-dark-900 sm:text-5xl md:text-6xl">
              Eine klarere Website.
              <span className="block text-brand-600">Weniger wiederkehrende Aufgaben.</span>
              Mehr Zeit für Ihre Kunden.
            </h1>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-gray-600 md:text-xl">
              Umsetzia unterstützt kleine Unternehmen in Deutschland dabei, Kunden zu gewinnen, Anfragen besser zu bearbeiten und Abläufe zu vereinfachen – mit durchdachten Websites und praxisnaher Automatisierung.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-brand-500/20 transition hover:bg-brand-700">
                Projekt besprechen <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/solutions" className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-8 py-4 text-base font-bold text-dark-900 transition hover:border-brand-200 hover:bg-brand-50">
                Unsere Leistungen
              </Link>
            </div>
            <p className="mt-5 text-sm text-gray-500">Beginnen Sie bei einem konkreten Engpass. Ihre vorhandenen Werkzeuge müssen nicht komplett ersetzt werden.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-gray-50 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 text-center sm:grid-cols-3">
            <div><p className="text-lg font-bold text-dark-900">An Ihren Abläufen orientiert</p><p className="mt-1 text-sm text-gray-600">Erst den Ablauf verstehen, dann die passende Software auswählen.</p></div>
            <div><p className="text-lg font-bold text-dark-900">Ein sinnvoller erster Schritt</p><p className="mt-1 text-sm text-gray-600">Zunächst eine konkrete Verbesserung planen.</p></div>
            <div><p className="text-lg font-bold text-dark-900">Klare Übergabe</p><p className="mt-1 text-sm text-gray-600">Wir dokumentieren, was umgesetzt wurde und wie Sie es nutzen.</p></div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-600">Woran wir arbeiten</p>
            <h2 className="text-3xl font-bold text-dark-900 md:text-4xl">Digitale Lösungen mit konkretem Nutzen</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">Es geht nicht darum, überall KI einzusetzen. Wir möchten Abläufe für Kunden und im Unternehmen einfacher, zuverlässiger und überschaubarer machen.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">{service.icon}</div>
                <h3 className="text-xl font-bold text-dark-900">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-gray-600">{service.description}</p>
                <ul className="mt-6 space-y-3">
                  {service.items.map((item) => <li key={item} className="flex items-start gap-2 text-sm text-gray-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{item}</li>)}
                </ul>
                <Link to="/contact" className="mt-7 inline-flex items-center font-bold text-brand-700 hover:text-brand-900">Diesen Bereich besprechen <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-300">Für wen wir unser Angebot entwickeln</p>
            <h2 className="text-3xl font-bold md:text-4xl">Drei Unternehmenstypen. Unterschiedliche Herausforderungen. Ein praxisnaher Ansatz.</h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-100">Umsetzia startet in Deutschland und prüft diese Kundengruppen, bevor das Angebot weiter fokussiert wird. Dies sind Anwendungsbeispiele, keine behaupteten Kundenergebnisse.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {segments.map((segment) => (
              <article key={segment.title} className="rounded-2xl border border-brand-700 bg-brand-800/50 p-7">
                <h3 className="text-xl font-bold">{segment.title}</h3>
                <p className="mt-2 text-sm font-semibold text-brand-300">{segment.examples}</p>
                <p className="mt-5 leading-relaxed text-brand-100">{segment.focus}</p>
                <Link to={`/contact?topic=${encodeURIComponent(segment.title)}`} className="mt-6 inline-flex items-center font-bold text-white hover:text-brand-200">Über Ihr Unternehmen sprechen <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-600">Eine transparente Einschätzung</p>
            <h2 className="text-3xl font-bold text-dark-900 md:text-4xl">Was könnte weniger Verwaltungsaufwand bewirken?</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">Schätzen Sie anhand Ihrer eigenen Annahmen den möglichen monatlichen Wert frei werdender Zeit. Dies ist eine Planungshilfe, keine Einsparzusage oder Preisofferte.</p>
            <div className="mt-7 space-y-3 text-sm text-gray-700">
              <p className="flex items-start gap-2"><ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" /> Wählen Sie eine Aufgabe, die jede Woche anfällt.</p>
              <p className="flex items-start gap-2"><ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" /> Schätzen Sie Zeitaufwand und interne Stundenkosten.</p>
              <p className="flex items-start gap-2"><ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" /> Legen Sie eine realistische Zeitersparnis fest, um ein Szenario zu berechnen.</p>
            </div>
          </div>
          <ROICalculator />
        </div>
      </section>

      <section className="bg-brand-600 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold md:text-4xl">Beginnen Sie mit dem Problem, nicht mit der Plattform.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-brand-100">Erzählen Sie uns, was zu viel Zeit kostet, wo Kunden nicht weiterkommen oder was Ihre Website besser machen soll. Gemeinsam prüfen wir, ob eine Website-Anpassung, Automatisierung oder ein kleiner Pilot sinnvoll ist.</p>
          <Link to="/contact" className="mt-8 inline-flex items-center rounded-xl bg-white px-8 py-4 font-bold text-brand-900 shadow-lg transition hover:bg-brand-50">Erzählen Sie uns, was Sie benötigen. <ArrowRight className="ml-2 h-5 w-5" /></Link>
        </div>
      </section>

      <section className="bg-dark-900 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <StrategyGenerator />
        </div>
      </section>
    </Layout>
  );
};

export default Home;
