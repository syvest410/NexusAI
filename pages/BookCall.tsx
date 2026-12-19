import React from 'react';
import { CalendarClock, Clock3, ListChecks, Video } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import InquiryComposer from '../components/InquiryComposer';

const BookCall: React.FC = () => (
  <Layout>
    <SEOHead
      title="Erstgespräch anfragen"
      description="Fragen Sie ein unverbindliches Erstgespräch mit Umsetzia zu Ihrer Website, Anfragebearbeitung oder Prozessautomatisierung an."
    />

    <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
      <aside className="rounded-3xl bg-brand-900 p-8 text-white lg:p-10">
        <p className="mb-4 inline-flex rounded-full border border-brand-700 bg-brand-800 px-3 py-1 text-xs font-semibold text-brand-200">Unverbindliches Erstgespräch</p>
        <h1 className="mb-5 text-3xl font-bold">Erst das Problem verstehen, dann die passenden Werkzeuge wählen.</h1>
        <p className="mb-9 text-sm leading-relaxed text-brand-100">
          Teilen Sie uns mit, worüber Sie sprechen möchten. Diese Anfrage reserviert keinen Kalendereintrag. Einen Termin bestätigen wir erst, wenn E-Mail-Postfach und Terminplanung eingerichtet sind.
        </p>
        <div className="space-y-6">
          <div className="flex items-start gap-4"><Clock3 className="mt-1 h-5 w-5 shrink-0 text-brand-300" /><div><p className="font-semibold">Kurz und zielgerichtet</p><p className="mt-1 text-sm text-brand-200">Im ersten Gespräch klären wir Ziel, aktuellen Ablauf und Rahmenbedingungen.</p></div></div>
          <div className="flex items-start gap-4"><ListChecks className="mt-1 h-5 w-5 shrink-0 text-brand-300" /><div><p className="font-semibold">Konkrete nächste Schritte</p><p className="mt-1 text-sm text-brand-200">Gemeinsam prüfen wir, ob eine Website-Anpassung, ein Anfrageprozess oder ein Automatisierungspilot der richtige Einstieg ist.</p></div></div>
          <div className="flex items-start gap-4"><Video className="mt-1 h-5 w-5 shrink-0 text-brand-300" /><div><p className="font-semibold">Auch online möglich</p><p className="mt-1 text-sm text-brand-200">Plattform und Termin stimmen wir direkt ab, sobald die Terminplanung eingerichtet ist.</p></div></div>
        </div>
        <div className="mt-10 border-t border-brand-700 pt-6">
          <p className="flex items-center gap-2 text-xs text-brand-300"><CalendarClock className="h-4 w-4" /> Diese Seite erstellt keine automatische Buchung und keine Kalendereinladung.</p>
        </div>
      </aside>

      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9">
        <h2 className="mb-2 text-2xl font-bold text-dark-900">Gespräch anfragen</h2>
        <p className="mb-7 text-sm leading-relaxed text-gray-600">Teilen Sie uns Ihren bevorzugten Zeitraum und Ihr Anliegen mit. Ihr E-Mail-Programm öffnet anschließend einen Entwurf.</p>
        <InquiryComposer defaultTopic="Anfrage für ein Erstgespräch" callRequest />
      </div>
    </section>
  </Layout>
);

export default BookCall;
