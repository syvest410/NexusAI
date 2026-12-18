import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, CheckCircle2, ClipboardList, Globe2, MessageSquareText, Workflow } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import ROICalculator from '../components/ROICalculator';
import StrategyGenerator from '../components/StrategyGenerator';

const segments = [
  {
    title: 'Local service businesses',
    examples: 'Trades, repair, home services and local providers',
    focus: 'Make it easier for nearby customers to understand your offer, enquire and get a timely response.',
  },
  {
    title: 'Professional services',
    examples: 'Consultants, agencies and independent specialists',
    focus: 'Turn repeated admin, document handling and follow-up into clearer, more consistent workflows.',
  },
  {
    title: 'E-commerce',
    examples: 'Small online shops and growing product brands',
    focus: 'Improve product discovery, customer questions, order communication and internal hand-offs.',
  },
];

const services = [
  {
    icon: <Globe2 className="h-7 w-7" />,
    title: 'Websites that guide customers',
    description: 'Clear service pages, useful calls to action and mobile-friendly layouts that help visitors understand what to do next.',
    items: ['Website structure and copy', 'Lead forms and enquiry paths', 'Local search foundations'],
  },
  {
    icon: <MessageSquareText className="h-7 w-7" />,
    title: 'Lead capture and follow-up',
    description: 'Reduce avoidable gaps between a new enquiry and the next useful action, using tools that fit the business.',
    items: ['Enquiry routing and notifications', 'Follow-up reminders', 'Simple CRM setup and hand-off'],
  },
  {
    icon: <Workflow className="h-7 w-7" />,
    title: 'Practical workflow automation',
    description: 'Connect repetitive steps across the tools you already use. Add AI only where it improves a defined process.',
    items: ['Admin and document workflows', 'Customer support triage', 'AI-assisted internal processes'],
  },
];

const Home: React.FC = () => {
  return (
    <Layout>
      <SEOHead
        title="Websites and practical automation for small businesses"
        description="Umsetzia helps small businesses in Germany improve their websites, enquiry handling and repetitive workflows with practical digital systems."
      />

      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(#dbeafe_1px,transparent_1px)] [background-size:18px_18px] opacity-50" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-700">
              <Bot className="h-4 w-4" /> Websites · Enquiries · Automation
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-dark-900 sm:text-5xl md:text-6xl">
              A clearer website.
              <span className="block text-brand-600">Fewer repetitive tasks.</span>
              More time for customers.
            </h1>
            <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-gray-600 md:text-xl">
              Umsetzia helps small businesses in Germany improve how they attract, respond to and serve customers — with useful websites, better enquiry handling and automation designed around real work.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-brand-500/20 transition hover:bg-brand-700">
                Discuss your project <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/solutions" className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-8 py-4 text-base font-bold text-dark-900 transition hover:border-brand-200 hover:bg-brand-50">
                Explore how we help
              </Link>
            </div>
            <p className="mt-5 text-sm text-gray-500">Start with one bottleneck. No need to replace every tool you already use.</p>
          </div>
        </div>
      </section>

      <section className="border-y border-gray-100 bg-gray-50 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 text-center sm:grid-cols-3">
            <div><p className="text-lg font-bold text-dark-900">Built around your process</p><p className="mt-1 text-sm text-gray-600">Understand the work before choosing software.</p></div>
            <div><p className="text-lg font-bold text-dark-900">A sensible first step</p><p className="mt-1 text-sm text-gray-600">Scope one useful improvement before expanding.</p></div>
            <div><p className="text-lg font-bold text-dark-900">Clear handover</p><p className="mt-1 text-sm text-gray-600">Document what has been built and how to use it.</p></div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-600">What we work on</p>
            <h2 className="text-3xl font-bold text-dark-900 md:text-4xl">Digital improvements with a job to do</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">The goal is not to add AI everywhere. It is to make a customer-facing or internal process simpler, more reliable or easier to manage.</p>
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
                <Link to="/contact" className="mt-7 inline-flex items-center font-bold text-brand-700 hover:text-brand-900">Discuss this area <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dark-900 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-300">Who we are testing the offer with</p>
            <h2 className="text-3xl font-bold md:text-4xl">Three business types. Different problems. One practical approach.</h2>
            <p className="mt-4 text-lg leading-relaxed text-brand-100">Umsetzia is starting in Germany and validating these customer groups before narrowing the offer. These are example use cases, not claimed client results.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {segments.map((segment) => (
              <article key={segment.title} className="rounded-2xl border border-brand-700 bg-brand-800/50 p-7">
                <h3 className="text-xl font-bold">{segment.title}</h3>
                <p className="mt-2 text-sm font-semibold text-brand-300">{segment.examples}</p>
                <p className="mt-5 leading-relaxed text-brand-100">{segment.focus}</p>
                <Link to={`/contact?topic=${encodeURIComponent(segment.title)}`} className="mt-6 inline-flex items-center font-bold text-white hover:text-brand-200">Talk about your business <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.16em] text-brand-600">A transparent estimate</p>
            <h2 className="text-3xl font-bold text-dark-900 md:text-4xl">What could a little less admin be worth?</h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">Use your own assumptions to estimate the monthly value of time that might be freed up. This is a planning aid, not a savings promise or a quote.</p>
            <div className="mt-7 space-y-3 text-sm text-gray-700">
              <p className="flex items-start gap-2"><ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" /> Choose a task you repeat every week.</p>
              <p className="flex items-start gap-2"><ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" /> Estimate the time and internal hourly cost.</p>
              <p className="flex items-start gap-2"><ClipboardList className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" /> Set a realistic reduction percentage to explore a scenario.</p>
            </div>
          </div>
          <ROICalculator />
        </div>
      </section>

      <section className="bg-brand-600 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold md:text-4xl">Start with the problem, not the platform.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-brand-100">Tell us what takes too long, where customers get stuck, or what your website should do better. We can then decide whether a website change, an automation or a small pilot makes sense.</p>
          <Link to="/contact" className="mt-8 inline-flex items-center rounded-xl bg-white px-8 py-4 font-bold text-brand-900 shadow-lg transition hover:bg-brand-50">Tell us what you need <ArrowRight className="ml-2 h-5 w-5" /></Link>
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
