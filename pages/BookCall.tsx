import React from 'react';
import { CalendarClock, Clock3, ListChecks, Video } from 'lucide-react';
import Layout from '../components/Layout';
import SEOHead from '../components/SEOHead';
import InquiryComposer from '../components/InquiryComposer';

const BookCall: React.FC = () => (
  <Layout>
    <SEOHead
      title="Request an introductory call"
      description="Request an introductory conversation with Umsetzia about a website, lead follow-up or workflow automation project."
    />

    <section className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-14 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
      <aside className="rounded-3xl bg-brand-900 p-8 text-white lg:p-10">
        <p className="mb-4 inline-flex rounded-full border border-brand-700 bg-brand-800 px-3 py-1 text-xs font-semibold text-brand-200">Introductory conversation</p>
        <h1 className="mb-5 text-3xl font-bold">Let's understand the problem before choosing the tools.</h1>
        <p className="mb-9 text-sm leading-relaxed text-brand-100">
          Use this request to tell us what you would like to discuss. It does not reserve a calendar slot. We will only confirm a time after the business inbox and scheduling process are connected.
        </p>
        <div className="space-y-6">
          <div className="flex items-start gap-4"><Clock3 className="mt-1 h-5 w-5 shrink-0 text-brand-300" /><div><p className="font-semibold">Short and focused</p><p className="mt-1 text-sm text-brand-200">A first conversation to clarify the goal, current process and constraints.</p></div></div>
          <div className="flex items-start gap-4"><ListChecks className="mt-1 h-5 w-5 shrink-0 text-brand-300" /><div><p className="font-semibold">Practical next steps</p><p className="mt-1 text-sm text-brand-200">Identify whether a website change, lead workflow or automation pilot is the right starting point.</p></div></div>
          <div className="flex items-start gap-4"><Video className="mt-1 h-5 w-5 shrink-0 text-brand-300" /><div><p className="font-semibold">Remote-friendly</p><p className="mt-1 text-sm text-brand-200">Call platform and confirmed time will be agreed directly once scheduling is enabled.</p></div></div>
        </div>
        <div className="mt-10 border-t border-brand-700 pt-6">
          <p className="flex items-center gap-2 text-xs text-brand-300"><CalendarClock className="h-4 w-4" /> No automatic booking or calendar invitation is created by this page.</p>
        </div>
      </aside>

      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm sm:p-9">
        <h2 className="mb-2 text-2xl font-bold text-dark-900">Request a conversation</h2>
        <p className="mb-7 text-sm leading-relaxed text-gray-600">Share a preferred timeframe and what you want to cover. Your email app will open with a draft only after the official business inbox is configured.</p>
        <InquiryComposer defaultTopic="Introductory call request" callRequest />
      </div>
    </section>
  </Layout>
);

export default BookCall;
