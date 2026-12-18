import React, { useMemo, useState } from 'react';
import { CheckCircle2, Copy, Mail, Send } from 'lucide-react';

type InquiryComposerProps = {
  defaultTopic?: string;
  callRequest?: boolean;
};

const businessTypes = [
  'Local service business',
  'Professional services',
  'E-commerce',
  'Other / not sure yet',
];

const serviceTypes = [
  'Website and conversion improvements',
  'Lead capture and follow-up',
  'Workflow automation',
  'SEO and online visibility',
  'Not sure yet — help me assess it',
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
  const [timing, setTiming] = useState('Exploring options');
  const [callAvailability, setCallAvailability] = useState('Flexible — suggest a time');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const subject = callRequest ? 'Introductory call request' : defaultTopic;

  const emailBody = useMemo(() => [
    callRequest ? 'Introductory call request' : 'Umsetzia project enquiry',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Business type: ${businessType}`,
    `Area of interest: ${service}`,
    `Project timing: ${timing}`,
    ...(callRequest ? [`Preferred call window: ${callAvailability}`] : []),
    '',
    'Project details:',
    message || 'No additional details provided.',
  ].join('\n'), [businessType, callAvailability, callRequest, email, message, name, service, timing]);

  const copyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${subject}\n\n${emailBody}`);
      setStatus('Inquiry copied. You can paste it into an email or save it for later.');
    } catch {
      setStatus('Clipboard access is unavailable in this browser. Please select and copy your details manually.');
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!CONTACT_EMAIL) {
      setStatus('The Umsetzia business inbox has not been configured yet. Your details have not been sent or stored.');
      return;
    }

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;
    window.location.href = mailto;
    setStatus('Your email app should open with a draft. The request is not sent until you press Send in your email app.');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="inquiry-name" className="block text-sm font-semibold text-gray-700 mb-2">Your name</label>
          <input id="inquiry-name" name="name" autoComplete="name" required value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="inquiry-email" className="block text-sm font-semibold text-gray-700 mb-2">Email address</label>
          <input id="inquiry-email" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="you@company.de" />
        </div>
        <div>
          <label htmlFor="inquiry-business" className="block text-sm font-semibold text-gray-700 mb-2">Your business</label>
          <select id="inquiry-business" value={businessType} onChange={(event) => setBusinessType(event.target.value)} className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
            {businessTypes.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="inquiry-service" className="block text-sm font-semibold text-gray-700 mb-2">What would you like to improve?</label>
          <select id="inquiry-service" value={service} onChange={(event) => setService(event.target.value)} className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
            {serviceTypes.map((option) => <option key={option}>{option}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-timing" className="block text-sm font-semibold text-gray-700 mb-2">When are you looking to start?</label>
          <select id="inquiry-timing" value={timing} onChange={(event) => setTiming(event.target.value)} className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
            <option>Exploring options</option>
            <option>Within the next month</option>
            <option>In 1–3 months</option>
            <option>Later this year</option>
          </select>
        </div>
        {callRequest && (
          <div className="sm:col-span-2">
            <label htmlFor="inquiry-availability" className="block text-sm font-semibold text-gray-700 mb-2">Preferred call time or time zone (optional)</label>
            <input id="inquiry-availability" value={callAvailability} onChange={(event) => setCallAvailability(event.target.value)} maxLength={200} className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="e.g. weekday afternoons, Europe/Berlin" />
          </div>
        )}
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-message" className="block text-sm font-semibold text-gray-700 mb-2">
            {callRequest ? 'What would you like to discuss?' : 'A little context (optional)'}
          </label>
          <textarea id="inquiry-message" rows={5} value={message} onChange={(event) => setMessage(event.target.value)} className="w-full resize-y rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100" placeholder="Tell us what currently takes too much time, where enquiries get stuck, or what you want your website to do." />
        </div>
      </div>

      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
        <p className="font-semibold text-gray-800">No hidden form submission</p>
        <p className="mt-1">This site does not send or store this enquiry. When an inbox is configured, the button opens a draft in your own email app. You review it and choose whether to send it.</p>
      </div>

      {!CONTACT_EMAIL && (
        <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900" role="status">
          The business inbox is not connected yet. You can copy your enquiry, but it cannot be sent from this page until the official Umsetzia email address is configured.
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <button type="submit" disabled={!CONTACT_EMAIL} className="inline-flex flex-1 items-center justify-center rounded-xl bg-brand-600 px-6 py-4 font-bold text-white shadow-lg shadow-brand-500/20 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50">
          {callRequest ? 'Prepare call request' : 'Prepare enquiry'} <Send className="ml-2 h-4 w-4" />
        </button>
        <button type="button" onClick={copyInquiry} className="inline-flex items-center justify-center rounded-xl border border-gray-300 bg-white px-6 py-4 font-semibold text-gray-700 transition hover:border-brand-300 hover:text-brand-700">
          <Copy className="mr-2 h-4 w-4" /> Copy enquiry
        </button>
      </div>

      {status && <p className="flex items-start gap-2 text-sm text-gray-700" role="status" aria-live="polite"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{status}</p>}

      {CONTACT_EMAIL && <p className="flex items-center gap-2 text-xs text-gray-500"><Mail className="h-4 w-4" /> Draft recipient: {CONTACT_EMAIL}</p>}
    </form>
  );
};

export default InquiryComposer;
