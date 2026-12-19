import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, MessageSquare, ShieldCheck } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import InquiryComposer from '../components/InquiryComposer';

const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const topic = searchParams.get('topic') || 'Project enquiry';

  return (
    <Layout>
      <SEOHead
        title="Website- oder Automatisierungsprojekt besprechen"
        description="Erzählen Sie Umsetzia, was Ihr Unternehmen verbessern möchte. Wir sprechen über Ihre Website, die Bearbeitung von Anfragen oder interne Abläufe."
      />

      <section className="bg-dark-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-brand-300">Kontakt aufnehmen</p>
          <h1 className="mb-5 text-4xl font-bold md:text-5xl">Was würde Ihren Arbeitsalltag erleichtern?</h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-brand-100">
            Beschreiben Sie den Engpass, die Kundenreise oder das Website-Problem, das Sie verbessern möchten. So können wir einschätzen, ob ein gemeinsames Projekt sinnvoll ist.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <aside className="space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-dark-900">Ein unkomplizierter erster Schritt</h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-brand-50 p-3 text-brand-600"><MessageSquare className="h-5 w-5" /></div>
                <div><h3 className="font-semibold text-gray-900">Wo hakt es gerade?</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">Zum Beispiel: Anfragen gehen verloren, Verwaltungsaufgaben wiederholen sich oder Ihre Website zeigt den nächsten Schritt nicht klar.</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-brand-50 p-3 text-brand-600"><ShieldCheck className="h-5 w-5" /></div>
                <div><h3 className="font-semibold text-gray-900">Mit einer konkreten Verbesserung starten</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">Die erste Empfehlung soll zu Ihren Werkzeugen, Ihrem Team und Ihrem Budget passen – ohne unnötige Komplexität.</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-brand-50 p-3 text-brand-600"><MapPin className="h-5 w-5" /></div>
                <div><h3 className="font-semibold text-gray-900">Fokus auf Deutschland</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">Unser Schwerpunkt liegt zunächst auf kleinen Unternehmen und Dienstleistern in Deutschland. Projektgespräche sind auch online möglich.</p></div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-sm leading-relaxed text-gray-700">
            <strong className="text-gray-900">E-Mail-Kontakt</strong>
            <p className="mt-2">Sie erreichen Umsetzia unter <a className="font-semibold text-brand-700 underline" href="mailto:support.umsetzia@gmail.com">support.umsetzia@gmail.com</a>.</p>
            <p className="mt-2">Das Anfrageformular öffnet einen Entwurf in Ihrem E-Mail-Programm. Prüfen Sie die Angaben und klicken Sie dort selbst auf „Senden“. Die Website versendet nichts automatisch.</p>
          </div>
        </aside>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-dark-900">Erzählen Sie uns von Ihrem Projekt</h2>
            <p className="mt-2 text-sm text-gray-600">Ein paar Angaben reichen für den Anfang. Bitte senden Sie keine Passwörter, Zahlungsdaten oder sensiblen personenbezogenen Informationen.</p>
          </div>
          <InquiryComposer defaultTopic={topic} />
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
