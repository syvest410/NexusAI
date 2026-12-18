import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2, MessageSquareText, Search, Workflow } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';

const offers = [
  {
    icon: <Globe2 className="h-7 w-7" />,
    title: 'Website and conversion foundation',
    description: 'A clear, fast and mobile-friendly website that explains what you do and guides the right visitors towards an enquiry.',
    deliverables: ['Page structure and service messaging', 'Responsive website implementation', 'Enquiry form and clear next steps', 'Basic technical and local SEO foundations'],
    fit: 'For businesses whose website is missing, outdated or not generating useful enquiries.',
  },
  {
    icon: <MessageSquareText className="h-7 w-7" />,
    title: 'Lead capture and follow-up',
    description: 'A practical flow from first contact to next action, so enquiries are easier to track and less likely to be forgotten.',
    deliverables: ['Lead capture and routing', 'Email or team notifications', 'Follow-up reminders and status tracking', 'CRM setup or cleanup where appropriate'],
    fit: 'For businesses that receive enquiries across phone, website, email or social channels.',
  },
  {
    icon: <Workflow className="h-7 w-7" />,
    title: 'Workflow automation and AI',
    description: 'Connect the repetitive steps that slow down delivery. AI is used selectively for tasks where it can be checked and safely handed to a person.',
    deliverables: ['Process map and opportunity review', 'Automation of agreed repetitive steps', 'AI-assisted drafting, triage or document handling', 'Testing, documentation and handover'],
    fit: 'For teams that repeat the same admin or information-handling tasks every week.',
  },
  {
    icon: <Search className="h-7 w-7" />,
    title: 'Search visibility and content structure',
    description: 'Make it easier for customers and search engines to understand your services, service areas and important pages.',
    deliverables: ['Search intent and page mapping', 'Local service page structure', 'On-page SEO foundations', 'Simple measurement plan'],
    fit: 'For businesses that need a clearer foundation before investing in larger marketing activity.',
  },
];

const Solutions: React.FC = () => (
  <Layout>
    <SEOHead
      title="Website, lead and automation services"
      description="Explore Umsetzia services for small businesses in Germany: websites, enquiry handling, practical automation and search visibility."
    />

    <section className="bg-dark-900 py-20 text-white">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-brand-300">Services</p>
        <h1 className="text-4xl font-bold md:text-5xl">A useful digital system, built one step at a time.</h1>
        <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-brand-100">Start with your customer journey or the task that takes too much time. We will scope the simplest sensible improvement before recommending software or AI.</p>
      </div>
    </section>

    <section className="mx-auto max-w-7xl space-y-7 px-4 py-16 sm:px-6 lg:px-8">
      {offers.map((offer, index) => (
        <article key={offer.title} className="grid gap-8 rounded-3xl border border-gray-200 bg-white p-7 shadow-sm md:grid-cols-[1.1fr_0.9fr] md:p-10">
          <div>
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">{offer.icon}</div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-600">0{index + 1}</p>
            <h2 className="text-2xl font-bold text-dark-900 md:text-3xl">{offer.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">{offer.description}</p>
            <p className="mt-6 rounded-xl bg-gray-50 p-4 text-sm leading-relaxed text-gray-700"><strong>Often a fit when:</strong> {offer.fit}</p>
          </div>
          <div className="flex flex-col justify-between rounded-2xl bg-gray-50 p-6">
            <div>
              <h3 className="mb-5 font-bold text-dark-900">Possible project components</h3>
              <ul className="space-y-3">
                {offer.deliverables.map((item) => <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-gray-700"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />{item}</li>)}
              </ul>
            </div>
            <Link to={`/contact?topic=${encodeURIComponent(offer.title)}`} className="mt-8 inline-flex items-center justify-center rounded-xl bg-dark-900 px-5 py-3 font-bold text-white transition hover:bg-brand-600">Discuss this service <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </div>
        </article>
      ))}
    </section>

    <section className="bg-brand-50 py-16">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-dark-900">No fixed tool stack for every business.</h2>
        <p className="mt-4 text-lg leading-relaxed text-gray-600">The right setup depends on your current systems, customer expectations, data and budget. A short scoping conversation comes before a price or implementation promise.</p>
        <Link to="/contact" className="mt-8 inline-flex items-center rounded-xl bg-brand-600 px-8 py-4 font-bold text-white transition hover:bg-brand-700">Describe your project <ArrowRight className="ml-2 h-5 w-5" /></Link>
      </div>
    </section>
  </Layout>
);

export default Solutions;
