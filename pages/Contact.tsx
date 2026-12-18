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
        title="Discuss a website or automation project"
        description="Tell Umsetzia what your business needs to improve. Start with a practical conversation about your website, lead follow-up or workflows."
      />

      <section className="bg-dark-900 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-brand-300">Start a conversation</p>
          <h1 className="mb-5 text-4xl font-bold md:text-5xl">What would make work easier?</h1>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-brand-100">
            Share the bottleneck, the customer journey or the website problem you want to improve. We will use the details to understand whether there is a practical project fit.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <aside className="space-y-6">
          <div className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm">
            <h2 className="mb-5 text-xl font-bold text-dark-900">A straightforward first step</h2>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-brand-50 p-3 text-brand-600"><MessageSquare className="h-5 w-5" /></div>
                <div><h3 className="font-semibold text-gray-900">Tell us what is getting stuck</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">For example: enquiries are missed, admin is repetitive, or your website does not make the next step clear.</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-brand-50 p-3 text-brand-600"><ShieldCheck className="h-5 w-5" /></div>
                <div><h3 className="font-semibold text-gray-900">Start with one useful improvement</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">The first recommendation should fit your current tools, team and budget — not add complexity for its own sake.</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-brand-50 p-3 text-brand-600"><MapPin className="h-5 w-5" /></div>
                <div><h3 className="font-semibold text-gray-900">Germany-first</h3><p className="mt-1 text-sm leading-relaxed text-gray-600">The initial focus is small businesses and service providers in Germany. Remote-first project discussions are possible.</p></div>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 text-sm leading-relaxed text-gray-700">
            <strong className="text-gray-900">Email contact</strong>
            <p className="mt-2">You can reach Umsetzia at <a className="font-semibold text-brand-700 underline" href="mailto:support.umsetzia@gmail.com">support.umsetzia@gmail.com</a>.</p>
            <p className="mt-2">The enquiry form opens a draft in your own email app. Review the details and press Send there; nothing is sent automatically by this website.</p>
          </div>
        </aside>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-7">
            <h2 className="text-2xl font-bold text-dark-900">Tell us about your project</h2>
            <p className="mt-2 text-sm text-gray-600">A few details are enough to start. Please do not include passwords, payment details or sensitive personal information.</p>
          </div>
          <InquiryComposer defaultTopic={topic} />
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
