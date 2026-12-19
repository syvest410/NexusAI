import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Compass, Gauge, Globe2, Layers3, MessageSquareText, ShieldCheck, Workflow } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import ROICalculator from '../components/ROICalculator';
import StrategyGenerator from '../components/StrategyGenerator';
import HeroExperience, { LiveShowcase } from '../components/HeroExperience';

const services = [
  { number: '01', icon: <Globe2 className="h-6 w-6" />, title: 'Websites mit Richtung', text: 'Ein digitaler Auftritt, der Ihr Angebot auf den Punkt bringt, Vertrauen aufbaut und Besucher zum nächsten Schritt führt.', bullets: ['Strategie, Struktur und Inhalte', 'Responsives Design und Entwicklung', 'Technische SEO-Grundlagen'] },
  { number: '02', icon: <MessageSquareText className="h-6 w-6" />, title: 'Anfragen im Griff', text: 'Ein nachvollziehbarer Prozess vom ersten Kontakt bis zur Rückmeldung – ohne dass wichtige Details zwischen Postfächern verschwinden.', bullets: ['Zentrale Anfrageübersicht', 'Status und nächste Schritte', 'Antwortentwürfe mit Freigabe'] },
  { number: '03', icon: <Workflow className="h-6 w-6" />, title: 'Abläufe, die mitdenken', text: 'Wiederkehrende Aufgaben sinnvoll verbinden. KI dort einsetzen, wo sie einen konkreten Schritt verbessert – mit menschlicher Kontrolle.', bullets: ['Prozessaufnahme und Konzeption', 'Werkzeuge sinnvoll verbinden', 'Tests, Dokumentation und Übergabe'] },
];

const Home: React.FC = () => (
  <Layout>
    <SEOHead
      title="Umsetzia – Websites, Anfragen und digitale Abläufe, die funktionieren"
      description="Umsetzia entwickelt hochwertige Websites, klare Anfrageprozesse und praktische Automatisierung für kleine Unternehmen in Deutschland."
    />
    <HeroExperience />

    <section className="um-intro-band">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-10">
        <div><p className="um-section-kicker">DIGITAL. DURCHDACHT. UMGESETZT.</p><h2 className="mt-3 max-w-3xl text-2xl font-semibold leading-snug text-white md:text-3xl">Nicht noch ein Tool. Ein besserer Weg, Ihr Geschäft digital zu organisieren.</h2></div>
        <Link to="/solutions" className="um-inline-link">Leistungen entdecken <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </section>

    <LiveShowcase />

    <section className="um-services-section">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl"><div className="um-section-kicker"><Compass className="h-4 w-4" /> WAS WIR FÜR SIE UMSETZEN</div><h2 className="um-light-title mt-4">Drei Bausteine. <span>Ein klarer Fortschritt.</span></h2></div>
          <p className="max-w-md leading-7 text-slate-400">Sie müssen nicht alles auf einmal verändern. Wir finden den Engpass mit dem größten praktischen Nutzen und beginnen dort.</p>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.number} className="um-service-card">
              <div className="flex items-start justify-between"><span className="um-service-icon">{service.icon}</span><span className="um-service-number">{service.number}</span></div>
              <h3 className="mt-8 text-2xl font-semibold text-white">{service.title}</h3>
              <p className="mt-4 min-h-[84px] leading-7 text-slate-400">{service.text}</p>
              <ul className="mt-7 space-y-3">{service.bullets.map((item) => <li key={item} className="flex items-center gap-3 text-sm text-slate-300"><Check className="h-4 w-4 text-lime-300" />{item}</li>)}</ul>
              <Link to="/solutions" className="um-card-link mt-9">So funktioniert es <ArrowRight className="h-4 w-4" /></Link>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="um-method-section">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-10 lg:py-28">
        <div><div className="um-section-kicker"><Gauge className="h-4 w-4" /> UNSER ANSATZ</div><h2 className="um-light-title mt-4">Weniger Komplexität. <span>Mehr Kontrolle.</span></h2><p className="mt-6 text-lg leading-8 text-slate-400">Gute digitale Arbeit ist nicht die mit den meisten Effekten. Sie ist die, die im Alltag zuverlässig funktioniert – und die Sie selbst verstehen und steuern können.</p><Link to="/contact" className="um-button-primary mt-8">Mit einem konkreten Ziel starten <ArrowRight className="h-4 w-4" /></Link></div>
        <div className="um-method-stack">
          <div className="um-method-row"><span>01</span><div><h3>Verstehen</h3><p>Wir klären Ziel, Engpass, Zielgruppe und vorhandene Werkzeuge.</p></div><ShieldCheck className="ml-auto h-5 w-5 text-lime-300" /></div>
          <div className="um-method-row"><span>02</span><div><h3>Entwerfen</h3><p>Sie erhalten einen verständlichen Umfang, Ablauf und nächste Schritte.</p></div><Layers3 className="ml-auto h-5 w-5 text-lime-300" /></div>
          <div className="um-method-row"><span>03</span><div><h3>Umsetzen</h3><p>Wir bauen, testen und stimmen die Lösung mit Ihnen ab.</p></div><Workflow className="ml-auto h-5 w-5 text-lime-300" /></div>
          <div className="um-method-row"><span>04</span><div><h3>Übergeben</h3><p>Dokumentation, Einweisung und klare Verantwortlichkeiten.</p></div><Check className="ml-auto h-5 w-5 text-lime-300" /></div>
        </div>
      </div>
    </section>

    <section className="um-demo-section">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="max-w-2xl"><div className="um-section-kicker">ZUM ANFASSEN STATT NUR VORSTELLEN</div><h2 className="um-light-title mt-4">Sehen Sie, wie das Ergebnis aussehen kann.</h2><p className="mt-5 leading-7 text-slate-400">Zwei interaktive Konzeptbeispiele zeigen einen möglichen Website-Auftritt und einen Anfrageprozess. Beide arbeiten ausschließlich mit fiktiven Daten.</p></div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Link to="/demo/handwerk" className="um-demo-tile"><div className="um-demo-browser"><div className="um-browser-bar"><i /><i /><i /><span>WERKRAUM / WEBSITE-DEMO</span></div><div className="um-browser-body"><div className="um-browser-copy"><small>HANDWERK MIT PLAN</small><b>Gute Arbeit beginnt mit einem klaren Gespräch.</b><span>Leistungen · Vertrauen · Anfrage</span></div><div className="um-browser-art"><div /></div></div></div><div className="flex items-end justify-between gap-4"><div><p className="text-xs font-bold tracking-widest text-lime-300">DEMO 01 / WEBSITE</p><h3 className="mt-2 text-xl font-semibold text-white">Ein digitaler Auftritt für lokale Betriebe</h3><p className="mt-2 text-sm text-slate-400">Leistungsdarstellung, Kontaktführung und mobile Struktur.</p></div><span className="um-round-arrow"><ArrowUpRight className="h-5 w-5" /></span></div></Link>
          <Link to="/demo/anfragen" className="um-demo-tile"><div className="um-demo-browser um-demo-browser-dashboard"><div className="um-browser-bar"><i /><i /><i /><span>UMSETZIA / ANFRAGEN</span></div><div className="um-mini-dashboard"><div className="um-mini-sidebar"><b /><i /><i /><i /></div><div className="um-mini-content"><div className="um-mini-stat-row"><i /><i /><i /></div><div className="um-mini-lines"><i /><i /><i /><i /></div></div></div></div><div className="flex items-end justify-between gap-4"><div><p className="text-xs font-bold tracking-widest text-lime-300">DEMO 02 / WORKFLOW</p><h3 className="mt-2 text-xl font-semibold text-white">Anfragen strukturiert bearbeiten</h3><p className="mt-2 text-sm text-slate-400">Status, nächste Aktion und menschliche Freigabe.</p></div><span className="um-round-arrow"><ArrowUpRight className="h-5 w-5" /></span></div></Link>
        </div>
      </div>
    </section>

    <section className="um-roi-section">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:px-10 lg:py-28">
        <div><div className="um-section-kicker">IHR POTENZIAL, IHRE ZAHLEN</div><h2 className="um-light-title mt-4">Was wäre, wenn Routine weniger Raum einnimmt?</h2><p className="mt-5 max-w-xl leading-7 text-slate-400">Nutzen Sie den Rechner als Gesprächsgrundlage. Ändern Sie die Annahmen und sehen Sie, welchen rechnerischen Wert freiere Zeit haben könnte. Keine Einspargarantie.</p></div>
        <div className="um-calculator-shell"><ROICalculator /></div>
      </div>
    </section>

    <section className="um-strategy-section">
      <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24"><div className="mb-9 text-center"><div className="um-section-kicker justify-center">IHR NÄCHSTER SCHRITT</div><h2 className="um-light-title mt-4">Erhalten Sie eine erste Richtung.</h2><p className="mt-4 text-slate-400">Beschreiben Sie Ihren Betrieb und Ihre Herausforderung. Der Strategie-Assistent erstellt einen ersten, unverbindlichen Vorschlag.</p></div><StrategyGenerator /></div>
    </section>

    <section className="um-method-section">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <div className="um-section-kicker">KLARHEIT VOR DEM START</div>
            <h2 className="um-light-title mt-4">Sie wissen vorher, <span>was Sie bekommen.</span></h2>
            <p className="mt-5 leading-7 text-slate-400">Kein Projekt sollte mit unklaren Erwartungen beginnen. Bevor etwas umgesetzt wird, stimmen wir Ziel, Umfang und nächste Schritte verständlich mit Ihnen ab.</p>
            <Link to="/contact" className="um-button-primary mt-8">Unverbindlich anfragen <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="um-service-card !min-h-0">
              <span className="um-service-number">VOR DER UMSETZUNG</span>
              <h3 className="mt-6 text-xl font-semibold text-white">Ein gemeinsames Zielbild</h3>
              <p className="mt-3 leading-7 text-slate-400">Ausgangslage, gewünschtes Ergebnis und Prioritäten werden festgehalten. So ist klar, welches Problem die Lösung tatsächlich lösen soll.</p>
            </article>
            <article className="um-service-card !min-h-0">
              <span className="um-service-number">VOR DER FREIGABE</span>
              <h3 className="mt-6 text-xl font-semibold text-white">Ein nachvollziehbarer Umfang</h3>
              <p className="mt-3 leading-7 text-slate-400">Sie erhalten einen abgestimmten Leistungsumfang mit Arbeitsschritten, Zuständigkeiten und einem transparenten Angebot.</p>
            </article>
            <article className="um-service-card !min-h-0">
              <span className="um-service-number">WÄHREND DES PROJEKTS</span>
              <h3 className="mt-6 text-xl font-semibold text-white">Sichtbarer Fortschritt</h3>
              <p className="mt-3 leading-7 text-slate-400">Zwischenergebnisse werden besprochen und geprüft. Änderungen werden abgestimmt, statt stillschweigend vorausgesetzt.</p>
            </article>
            <article className="um-service-card !min-h-0">
              <span className="um-service-number">ZUM ABSCHLUSS</span>
              <h3 className="mt-6 text-xl font-semibold text-white">Saubere Übergabe</h3>
              <p className="mt-3 leading-7 text-slate-400">Sie erhalten die vereinbarten Ergebnisse, eine verständliche Einweisung und Hinweise für den laufenden Betrieb.</p>
            </article>
          </div>
        </div>
        <div className="mt-20 grid gap-8 border-t border-white/10 pt-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div><div className="um-section-kicker">GUTE FRAGEN, KLARE ANTWORTEN</div><h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">Bevor wir sprechen.</h2></div>
          <div className="space-y-3">
            <details className="group rounded-xl border border-white/10 bg-white/[0.025] p-5">
              <summary className="cursor-pointer list-none font-semibold text-white marker:hidden">Muss ich schon genau wissen, was ich brauche?</summary>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">Nein. Beschreiben Sie einfach, was heute nicht gut funktioniert oder welches Ziel Sie erreichen möchten. Wir helfen dabei, den eigentlichen Engpass und einen sinnvollen ersten Schritt herauszuarbeiten.</p>
            </details>
            <details className="group rounded-xl border border-white/10 bg-white/[0.025] p-5">
              <summary className="cursor-pointer list-none font-semibold text-white marker:hidden">Muss ich meine bisherigen Werkzeuge ersetzen?</summary>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">Nicht automatisch. Vorhandene Website-, E-Mail- und Arbeitswerkzeuge werden zunächst betrachtet. Eine Änderung ist nur sinnvoll, wenn sie einen konkreten Vorteil bringt.</p>
            </details>
            <details className="group rounded-xl border border-white/10 bg-white/[0.025] p-5">
              <summary className="cursor-pointer list-none font-semibold text-white marker:hidden">Wie erfahre ich Preis und Zeitrahmen?</summary>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">Nach Klärung von Ziel und Umfang erhalten Sie ein konkretes Angebot. Preis und Zeitrahmen werden nicht aus einer pauschalen Schätzung auf der Website abgeleitet.</p>
            </details>
            <details className="group rounded-xl border border-white/10 bg-white/[0.025] p-5">
              <summary className="cursor-pointer list-none font-semibold text-white marker:hidden">Ist das erste Gespräch verbindlich?</summary>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">Nein. Das erste Gespräch dient dazu, Ihre Situation zu verstehen und mögliche nächste Schritte zu prüfen. Ein Projekt beginnt erst nach einer ausdrücklichen Beauftragung.</p>
            </details>
          </div>
        </div>
      </div>
    </section>

    <section id="kontaktstart" className="um-final-cta">
      <div className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 lg:py-28">
        <div className="um-section-kicker justify-center"><span className="um-kicker-dot" /> DER ERSTE SCHRITT IST EIN GUTES GESPRÄCH</div>
        <h2 className="um-final-title mt-6">Machen wir aus Ihrem Engpass einen <span>konkreten nächsten Schritt.</span></h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300">Erzählen Sie uns, was Ihre Website, Ihre Anfragen oder Ihre Abläufe heute ausbremst. Wir prüfen gemeinsam, was sinnvoll umsetzbar ist.</p>
        <Link to="/contact" className="um-button-primary mt-9">Projekt unverbindlich besprechen <ArrowUpRight className="h-4 w-4" /></Link>
        <p className="mt-5 text-xs text-slate-500">Keine Verpflichtung. Keine vorgefertigte Lösung. Erst verstehen, dann entscheiden.</p>
      </div>
    </section>
  </Layout>
);

export default Home;
