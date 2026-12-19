import React, { useMemo, useState } from 'react';
import { CheckCircle2, Copy, Mail, Send } from 'lucide-react';

type InquiryComposerProps = {
  defaultTopic?: string;
  callRequest?: boolean;
};

const businessTypes = [
  'Lokaler Dienstleistungsbetrieb',
  'Beratung und professionelle Dienstleistungen',
  'Onlinehandel',
  'Sonstiges / noch unklar',
];

const serviceTypes = [
  'Website und Anfragen verbessern',
  'Anfragen erfassen und nachfassen',
  'Prozessautomatisierung',
  'SEO und Online-Sichtbarkeit',
  'Noch unklar – bitte beraten Sie mich',
];

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? '';

const InquiryComposer: React.FC<InquiryComposerProps> = ({
  defaultTopic = 'Project enquiry',
  callRequest = false,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState(businessTypes[0]);
  const [service, setService] = useState(serviceTypes[0]);
  const [timing, setTiming] = useState('Ich informiere mich noch');
  const [callAvailability, setCallAvailability] = useState('Flexibel');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const subject = callRequest ? 'Anfrage für ein Erstgespräch' : defaultTopic;

  const emailBody = useMemo(() => [
    callRequest ? 'Anfrage für ein Erstgespräch' : 'Projektanfrage an Umsetzia',
    '',
    `Name: ${name}`,
    `E-Mail: ${email}`,
    `Unternehmenstyp: ${businessType}`,
    `Interessensbereich: ${service}`,
    `Geplanter Start: ${timing}`,
    ...(callRequest ? [`Bevorzugter Gesprächszeitraum: ${callAvailability}`] : []),
    '',
    'Projektdetails:',
    message || 'Keine weiteren Angaben.',
  ].join('\n'), [businessType, callAvailability, callRequest, email, message, name, service, timing]);

  const copyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${subject}\n\n${emailBody}`);
      setStatus('Anfrage kopiert. Sie können sie in eine E-Mail einfügen oder später verwenden.');
    } catch {
      setStatus('Der Zugriff auf die Zwischenablage ist in diesem Browser nicht verfügbar. Bitte kopieren Sie Ihre Angaben manuell.');
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!CONTACT_EMAIL) {
      setStatus('Das Umsetzia-Postfach ist noch nicht eingerichtet. Ihre Angaben wurden weder versendet noch gespeichert.');
      return;
    }

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailto;
    setStatus('Ihr E-Mail-Programm sollte einen Entwurf öffnen. Die Anfrage wird erst versendet, wenn Sie dort auf „Senden“ klicken.');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="inquiry-name" className="block text-sm font-semibold text-gray-700 mb-2">Ihr Name</label>
          <input id="inquiry-name" name="name" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} className="w-full min-w-0 text-gray-900 rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="Ihr Name" />
        </div>
        <div>
          <label htmlFor="inquiry-email" className="block text-sm font-semibold text-gray-700 mb-2">E-Mail-Adresse</label>
          <input id="inquiry-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="w-full min-w-0 text-gray-900 rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="you@company.de" />
        </div>
        <div>
          <label htmlFor="inquiry-business" className="block text-sm font-semibold text-gray-700 mb-2">Ihr Unternehmen</label>
          <select id="inquiry-business" value={businessType} onChange={(event) => setBusinessType(event.target.value)} className="w-full min-w-0 text-gray-900 rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
            {businessTypes.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="inquiry-service" className="block text-sm font-semibold text-gray-700 mb-2">Was möchten Sie verbessern?</label>
          <select id="inquiry-service" value={service} onChange={(event) => setService(event.target.value)} className="w-full min-w-0 text-gray-900 rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
            {serviceTypes.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-timing" className="block text-sm font-semibold text-gray-700 mb-2">Wann möchten Sie starten?</label>
          <select id="inquiry-timing" value={timing} onChange={(event) => setTiming(event.target.value)} className="w-full min-w-0 text-gray-900 rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
            <option>Ich informiere mich noch</option>
            <option>Innerhalb des nächsten Monats</option>
            <option>In 1–3 Monaten</option>
            <option>Später in diesem Jahr</option>
          </select>
        </div>
        {callRequest && (
          <div className="sm:col-span-2">
            <label htmlFor="inquiry-availability" className="block text-sm font-semibold text-gray-700 mb-2">Bevorzugte Gesprächszeit oder Zeitzone (optional)</label>
            <input id="inquiry-availability" value={callAvailability} onChange={(event) => setCallAvailability(event.target.value)} maxLength={200} className="w-full min-w-0 text-gray-900 rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="z. B. werktags nachmittags, Europe/Berlin" />
          </div>
        )}
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-message" className="block text-sm font-semibold text-gray-700 mb-2">
            {callRequest ? 'Was möchten Sie besprechen?' : 'Ein paar Hintergrundinformationen (optional)'}
          </label>
          <textarea id="inquiry-message" rows={5} value={message} onChange={(event) => setMessage(event.target.value)} className="w-full min-w-0 text-gray-900 resize-y rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="Was kostet aktuell zu viel Zeit? Wo stocken Anfragen? Was soll Ihre Website besser leisten?" />
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
        <p className="font-semibold text-gray-800">Keine versteckte Formularübermittlung</p>
        <p className="mt-1">Diese Website versendet oder speichert die Anfrage nicht. Bei eingerichtetem Postfach öffnet die Schaltfläche einen Entwurf in Ihrem E-Mail-Programm. Sie prüfen ihn und entscheiden selbst, ob Sie ihn senden.</p>
      </div>

      {!CONTACT_EMAIL && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" role="status">
          Das geschäftliche Postfach ist noch nicht verbunden. Sie können Ihre Anfrage kopieren; ein E-Mail-Entwurf lässt sich erst öffnen, wenn die offizielle Umsetzia-Adresse eingerichtet ist.
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <button type="submit" disabled={!CONTACT_EMAIL} className="inline-flex flex-1 items-center justify-center rounded-xl bg-dark-900 px-6 py-4 font-bold text-white shadow-lg transition hover:bg-brand-900 disabled:cursor-not-allowed disabled:opacity-50">
          {callRequest ? 'Gesprächsanfrage vorbereiten' : 'Anfrage vorbereiten'} <Send className="ml-2 h-4 w-4" />
        </button>
        <button type="button" onClick={copyInquiry} className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-4 font-semibold text-gray-700 transition hover:border-brand-300 hover:text-brand-700">
          <Copy className="mr-2 h-4 w-4" /> Anfrage kopieren
        </button>
      </div>

      {status && <p className="flex items-start gap-2 text-sm text-gray-700" role="status" aria-live="polite"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{status}</p>}

      {CONTACT_EMAIL && <p className="flex items-center gap-2 text-xs text-gray-500"><Mail className="h-4 w-4" /> Entwurf an: {CONTACT_EMAIL}</p>}
    </form>
  );
};

export default InquiryComposer;
