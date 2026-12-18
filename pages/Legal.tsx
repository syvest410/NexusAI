import React from 'react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';

type LegalPageKind = 'imprint' | 'privacy' | 'terms';

type LegalPageProps = {
  page: LegalPageKind;
};

const pageContent: Record<LegalPageKind, { title: string; intro: string; sections: { title: string; body: string }[] }> = {
  imprint: {
    title: 'Impressum',
    intro: 'This is a pre-launch draft. It is not a completed legal notice and must not be treated as the final Impressum.',
    sections: [
      { title: 'Business identity', body: 'Insert the full legal name of the business operator, legal form and the name of the person responsible for the website. Do not publish a trading name alone where the legal operator must be identified.' },
      { title: 'Business address', body: 'Insert the complete geographic address at which the operator can be contacted. A mailbox or virtual-only address may not be sufficient for every legal form or circumstance.' },
      { title: 'Contact details', body: 'Insert an active email address and any additional contact channel required for the business. The contact details on the site must match the details used in customer communications.' },
      { title: 'Additional disclosures', body: 'Confirm whether register details, VAT identification, professional rules, supervisory authorities or other disclosures apply to the actual legal form and services.' },
    ],
  },
  privacy: {
    title: 'Privacy information',
    intro: 'This is a pre-launch privacy checklist, not a completed GDPR privacy notice. The final notice must describe the real data flows on the live website and in project delivery.',
    sections: [
      { title: 'Data controller', body: 'Insert the legal identity and contact details of the controller, and the contact details of a data protection officer if one is required.' },
      { title: 'Website and enquiry data', body: 'List the data collected through forms, server logs, hosting, security controls and any analytics or embedded services. Explain each purpose and the applicable legal basis.' },
      { title: 'Recipients and processors', body: 'Identify the actual hosting, AI, email, scheduling, analytics and automation providers that receive personal data. Add the relevant transfer information and data processing arrangements where applicable.' },
      { title: 'Retention and data subject rights', body: 'State the real retention periods or criteria, explain the rights available to individuals, and identify the competent supervisory authority and how to contact it.' },
      { title: 'Cookies and similar technologies', body: 'Describe the technologies actually used by the website. Add consent information where required; do not claim that a consent banner covers services that have not been assessed.' },
    ],
  },
  terms: {
    title: 'Terms of service',
    intro: 'This is a pre-launch outline. It is not a contract and must be adapted to the actual business, services and customer types before use.',
    sections: [
      { title: 'Scope and acceptance', body: 'Define how offers are made and accepted, how project scope and deliverables are documented, and how changes are approved.' },
      { title: 'Fees and payment', body: 'Set out the applicable prices, VAT treatment, payment milestones, third-party software costs and any recurring fees.' },
      { title: 'Delivery and handover', body: 'Clarify dependencies, customer responsibilities, testing, acceptance, support, maintenance and ownership or licensing of deliverables.' },
      { title: 'AI and third-party services', body: 'Explain when AI or external platforms are used, what data may be processed, what human review is included and which provider terms apply.' },
      { title: 'Liability and cancellation', body: 'Have the applicable consumer and business-to-business provisions reviewed for the specific services and customer types.' },
    ],
  },
};

const LegalPage: React.FC<LegalPageProps> = ({ page }) => {
  const content = pageContent[page];

  return (
    <Layout>
      <SEOHead title={content.title} description={content.intro} />
      <meta name="robots" content="noindex,nofollow" />
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
          <p className="text-sm font-bold uppercase tracking-wide">Pre-launch draft — not final</p>
          <p className="mt-2 text-sm leading-relaxed">{content.intro}</p>
        </div>
        <h1 className="mt-10 text-4xl font-bold text-dark-900">{content.title}</h1>
        <div className="mt-8 space-y-8">
          {content.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-xl font-bold text-dark-900">{section.title}</h2>
              <p className="mt-3 leading-relaxed text-gray-700">{section.body}</p>
            </section>
          ))}
        </div>
        <p className="mt-12 border-t border-gray-200 pt-6 text-sm leading-relaxed text-gray-500">The final wording depends on the operator's legal identity, actual website technologies, service contracts and customer base. Obtain an appropriate review before accepting customers.</p>
      </section>
    </Layout>
  );
};

export default LegalPage;
