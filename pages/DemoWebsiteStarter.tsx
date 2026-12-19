import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Braces, LayoutTemplate, ShieldCheck } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import ClientSiteTemplate from '../components/ClientSiteTemplate';
import clientSiteExample from '../config/clientSite.example';

const DemoWebsiteStarter: React.FC = () => (
  <Layout>
    <SEOHead
      title="Konfigurierbarer Website-Starter – Demonstration"
      description="Vorschau eines wiederverwendbaren, konfigurationsgesteuerten Website-Starters für lokale Unternehmen. Alle Beispieldaten sind fiktiv."
      noIndex
    />
    <section className="bg-slate-950 px-5 py-8 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <Link to="/solutions" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white"><ArrowLeft className="h-4 w-4" />Zurück zu den Leistungen</Link>
        <div className="mt-8 grid gap-8 md:grid-cols-[1fr_.8fr] md:items-end">
          <div><span className="inline-flex items-center gap-2 rounded-full border border-lime-300/20 bg-lime-300/10 px-3 py-2 text-xs font-bold uppercase tracking-wider text-lime-200"><LayoutTemplate className="h-4 w-4" />Website-Starter</span><h1 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">Ein Grundsystem. Unterschiedliche Unternehmen.</h1><p className="mt-4 max-w-2xl leading-7 text-slate-300">Diese Vorschau wird aus einer einzigen TypeScript-Konfiguration aufgebaut. Leistungen, Region, Farben, Ablauf, FAQs und freigegebene Kontaktwege lassen sich pro Projekt austauschen – ohne die Seitenstruktur neu zu schreiben.</p></div>
          <div className="rounded-2xl border border-white/10 bg-white/[.05] p-5"><div className="flex items-center gap-3"><Braces className="h-5 w-5 text-lime-200" /><strong>Konfigurationsprinzip</strong></div><p className="mt-3 text-sm leading-6 text-slate-300">Typisierte Inhalte statt kopierter Seiten. Optionale Bereiche erscheinen nur, wenn freigegebene Daten vorhanden sind. Das Beispiel enthält absichtlich keine echten Kontaktdaten oder Kundenreferenzen.</p><div className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-300"><ShieldCheck className="h-4 w-4 text-lime-200" />Keine Formulare, Speicherung oder externen Übermittlungen</div></div>
        </div>
      </div>
    </section>
    <ClientSiteTemplate config={clientSiteExample} />
    <section className="bg-slate-950 px-5 py-14 text-white sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 rounded-3xl border border-white/10 bg-white/[.04] p-8 md:flex-row md:items-center md:justify-between">
        <div><p className="text-sm font-bold uppercase tracking-wider text-lime-200">Nächster Schritt im echten Projekt</p><h2 className="mt-2 text-2xl font-black">Inhalte, Umfang und Kontaktweg zuerst abstimmen.</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">Der Starter ist ein Implementierungsgrundgerüst, keine fertige Kundenwebsite. Vor einem Einsatz werden Inhalte, Rechte, Barrierefreiheit, Datenschutz, Hosting und Abnahmekriterien projektbezogen geprüft.</p></div>
        <Link to="/contact?topic=Website-Starter" className="inline-flex shrink-0 items-center justify-center rounded-xl bg-lime-300 px-6 py-4 font-extrabold text-slate-950 transition hover:bg-lime-200">Website besprechen <ArrowRight className="ml-2 h-5 w-5" /></Link>
      </div>
    </section>
  </Layout>
);

export default DemoWebsiteStarter;
