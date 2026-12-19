import React from 'react';
import { ArrowRight, CheckCircle2, Clock3, MapPin, Menu, Phone, Mail, ShieldCheck, Wrench } from 'lucide-react';
import { ClientSiteConfig } from '../types/clientSite';

const themeClasses = {
  forest: {
    page: 'bg-[#f5f4ed] text-[#18271f]',
    header: 'border-[#dce4d9] bg-[#f5f4ed]/95',
    accent: 'bg-[#254d3a] text-white hover:bg-[#183c2b]',
    soft: 'bg-[#e7eee6] text-[#244b38]',
    dark: 'bg-[#152b21] text-white',
    line: 'border-[#dce4d9]',
    muted: 'text-[#58675d]',
    panel: 'bg-white',
    badge: 'bg-[#e1ebdf] text-[#244b38]',
  },
  slate: {
    page: 'bg-[#f3f5f7] text-[#17232d]',
    header: 'border-[#d9e0e6] bg-[#f3f5f7]/95',
    accent: 'bg-[#253d52] text-white hover:bg-[#172e42]',
    soft: 'bg-[#e5ebf0] text-[#253d52]',
    dark: 'bg-[#142330] text-white',
    line: 'border-[#d9e0e6]',
    muted: 'text-[#5b6873]',
    panel: 'bg-white',
    badge: 'bg-[#e5ebf0] text-[#253d52]',
  },
  blue: {
    page: 'bg-[#f2f7fa] text-[#172b39]',
    header: 'border-[#d9e7ef] bg-[#f2f7fa]/95',
    accent: 'bg-[#176080] text-white hover:bg-[#104b67]',
    soft: 'bg-[#dff0f6] text-[#155776]',
    dark: 'bg-[#102d3c] text-white',
    line: 'border-[#d9e7ef]',
    muted: 'text-[#5c707d]',
    panel: 'bg-white',
    badge: 'bg-[#dff0f6] text-[#155776]',
  },
} as const;

const safeHref = (href: string): string => {
  const value = href.trim();
  if (value.startsWith('#') || value.startsWith('/') || value.startsWith('mailto:') || value.startsWith('tel:')) return value;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.toString() : '#kontakt';
  } catch {
    return '#kontakt';
  }
};

const ClientSiteTemplate: React.FC<{ config: ClientSiteConfig }> = ({ config }) => {
  const theme = themeClasses[config.theme];
  const contactLinks = [
    config.phone ? { label: config.phone, href: `tel:${config.phone.replace(/[^+\d]/g, '')}`, icon: <Phone className="h-4 w-4" /> } : null,
    config.email ? { label: config.email, href: `mailto:${config.email}`, icon: <Mail className="h-4 w-4" /> } : null,
  ].filter((item): item is { label: string; href: string; icon: React.ReactNode } => Boolean(item));

  return (
    <div className={`min-h-screen ${theme.page}`}>
      {config.demoNotice && (
        <div className="border-b border-amber-300 bg-amber-50 px-4 py-3 text-center text-xs font-bold tracking-wide text-amber-950">
          DEMONSTRATION · {config.demoNotice}
        </div>
      )}

      <header className={`sticky top-0 z-30 border-b backdrop-blur-xl ${theme.header}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 sm:px-8">
          <a href="#start" className="flex min-w-0 items-center gap-3" aria-label={`${config.businessName} – Startseite`}>
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${theme.accent}`}><Wrench className="h-5 w-5" /></span>
            <span className="min-w-0">
              <strong className="block truncate text-base font-extrabold tracking-tight">{config.businessName}</strong>
              <span className={`block truncate text-xs ${theme.muted}`}>{config.tradeLabel}</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm font-semibold lg:flex" aria-label="Website-Navigation">
            <a href="#leistungen" className="transition hover:opacity-70">Leistungen</a>
            <a href="#ablauf" className="transition hover:opacity-70">Ablauf</a>
            {config.projects && config.projects.length > 0 && <a href="#projekte" className="transition hover:opacity-70">Beispiele</a>}
            <a href="#kontakt" className="transition hover:opacity-70">Kontakt</a>
          </nav>
          <a href={safeHref(config.primaryAction.href)} className={`hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition sm:inline-flex ${theme.accent}`}>
            {config.primaryAction.label}<ArrowRight className="h-4 w-4" />
          </a>
          <a href="#kontakt" className={`inline-flex rounded-full px-4 py-2 text-sm font-bold sm:hidden ${theme.soft}`} aria-label="Zum Kontaktbereich">Kontakt</a>
        </div>
      </header>

      <main id="start">
        <section className="relative isolate overflow-hidden">
          <div className={`absolute -right-36 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full opacity-50 blur-3xl ${theme.soft}`} />
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:items-center md:py-24">
            <div>
              <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold uppercase tracking-[.13em] ${theme.badge}`}>
                <Wrench className="h-3.5 w-3.5" />{config.tradeLabel}
              </span>
              <h1 className="mt-7 max-w-3xl text-4xl font-black leading-[1.04] tracking-[-.045em] sm:text-5xl lg:text-6xl">{config.headline}</h1>
              <p className={`mt-6 max-w-2xl text-lg leading-8 ${theme.muted}`}>{config.introduction}</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={safeHref(config.primaryAction.href)} className={`inline-flex items-center justify-center gap-3 rounded-xl px-6 py-4 font-extrabold transition ${theme.accent}`}>{config.primaryAction.label}<ArrowRight className="h-5 w-5" /></a>
                <a href="#leistungen" className={`inline-flex items-center justify-center rounded-xl border px-6 py-4 font-bold transition hover:bg-black/5 ${theme.line}`}>Leistungen entdecken</a>
              </div>
              <p className={`mt-7 flex items-center gap-2 text-sm ${theme.muted}`}><MapPin className="h-4 w-4 shrink-0" />{config.serviceArea}</p>
            </div>

            <div className={`relative overflow-hidden rounded-[2rem] p-7 shadow-2xl sm:p-9 ${theme.dark}`}>
              <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border border-white/10" />
              <div className="absolute -right-1 top-0 h-48 w-48 rounded-full border border-white/10" />
              <div className="relative">
                <div className="flex items-center justify-between border-b border-white/15 pb-6">
                  <div><p className="text-xs font-bold uppercase tracking-[.16em] text-white/60">Auf einen Blick</p><p className="mt-2 text-2xl font-bold">{config.businessName}</p></div>
                  <span className="rounded-2xl bg-white/10 p-4"><ShieldCheck className="h-7 w-7" /></span>
                </div>
                <div className="space-y-5 py-7">
                  {config.services.slice(0, 3).map((service) => (
                    <div key={service.title} className="flex gap-4">
                      <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/10"><CheckCircle2 className="h-4 w-4 text-lime-200" /></span>
                      <div><h2 className="font-bold">{service.title}</h2><p className="mt-1 text-sm leading-6 text-white/65">{service.outcome}</p></div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.06] p-4 text-sm text-white/75"><Clock3 className="h-5 w-5 shrink-0 text-lime-200" /><span>{config.contact.responseExpectation}</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="leistungen" className={`border-y py-16 sm:py-20 ${theme.line}`}>
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl"><p className="text-xs font-black uppercase tracking-[.16em] opacity-70">Leistungen</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Was wir für Sie übernehmen.</h2><p className={`mt-4 text-lg leading-8 ${theme.muted}`}>Klare Beschreibungen helfen Interessenten einzuschätzen, ob das Angebot zu ihrem Vorhaben passt.</p></div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {config.services.map((service, index) => (
                <article key={service.title} className={`rounded-3xl border p-7 shadow-sm ${theme.panel} ${theme.line}`}>
                  <p className={`text-sm font-black ${theme.muted}`}>0{index + 1}</p>
                  <h3 className="mt-5 text-xl font-extrabold">{service.title}</h3>
                  <p className={`mt-3 leading-7 ${theme.muted}`}>{service.description}</p>
                  <div className={`mt-6 rounded-xl p-4 text-sm font-semibold leading-6 ${theme.soft}`}>{service.outcome}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {config.differentiator && (
          <section className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[.8fr_1.2fr] md:items-center">
            <div><p className="text-xs font-black uppercase tracking-[.16em] opacity-70">Was uns wichtig ist</p><h2 className="mt-3 text-3xl font-black tracking-tight">{config.differentiator.heading}</h2></div>
            <p className={`text-lg leading-8 ${theme.muted}`}>{config.differentiator.body}</p>
          </section>
        )}

        <section id="ablauf" className={`py-16 sm:py-20 ${theme.soft}`}>
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-[.16em] opacity-70">Der Ablauf</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Ein klarer nächster Schritt.</h2></div>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {config.process.map((step, index) => (
                <li key={step.title} className={`rounded-2xl border p-6 ${theme.panel} ${theme.line}`}>
                  <span className="text-xs font-black opacity-55">SCHRITT 0{index + 1}</span><h3 className="mt-4 text-lg font-extrabold">{step.title}</h3><p className={`mt-2 text-sm leading-6 ${theme.muted}`}>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {config.projects && config.projects.length > 0 && (
          <section id="projekte" className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
            <div className="max-w-2xl"><p className="text-xs font-black uppercase tracking-[.16em] opacity-70">Einblicke</p><h2 className="mt-3 text-3xl font-black tracking-tight">Ausgewählte Arbeiten.</h2><p className={`mt-3 leading-7 ${theme.muted}`}>Nur freigegebene, echte Projekte gehören in diesen Bereich.</p></div>
            <div className="mt-9 grid gap-5 md:grid-cols-2">
              {config.projects.map((project) => <article key={project.title} className={`rounded-3xl border p-7 ${theme.panel} ${theme.line}`}><span className={`rounded-full px-3 py-1 text-xs font-bold ${theme.badge}`}>{project.category}</span><h3 className="mt-5 text-xl font-extrabold">{project.title}</h3><p className={`mt-3 leading-7 ${theme.muted}`}>{project.description}</p>{project.note && <p className="mt-4 text-xs font-semibold opacity-70">{project.note}</p>}</article>)}
            </div>
          </section>
        )}

        {config.faqs && config.faqs.length > 0 && (
          <section className={`border-y py-16 ${theme.line}`}>
            <div className="mx-auto max-w-5xl px-5 sm:px-8"><h2 className="text-3xl font-black tracking-tight">Häufige Fragen.</h2><div className="mt-8 divide-y divide-current/10">
              {config.faqs.map((faq) => <details key={faq.question} className="group py-5"><summary className="cursor-pointer list-none pr-6 text-lg font-bold marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">{faq.question}</summary><p className={`mt-3 max-w-3xl leading-7 ${theme.muted}`}>{faq.answer}</p></details>)}
            </div></div>
          </section>
        )}

        <section id="kontakt" className={`py-16 sm:py-20 ${theme.dark}`}>
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[1fr_.8fr] md:items-center">
            <div><p className="text-xs font-black uppercase tracking-[.16em] text-lime-200">Kontakt</p><h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Lassen Sie uns über Ihr Vorhaben sprechen.</h2><p className="mt-4 max-w-2xl leading-8 text-white/70">Beschreiben Sie kurz, wobei Sie Unterstützung benötigen. Der nächste Schritt wird gemeinsam abgestimmt.</p></div>
            <div className="rounded-3xl border border-white/15 bg-white/[.06] p-7">
              <p className="font-extrabold">Kontaktmöglichkeiten</p>
              {contactLinks.length > 0 ? <div className="mt-5 space-y-3">{contactLinks.map((item) => <a key={item.href} href={item.href} className="flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm font-semibold hover:bg-white/10">{item.icon}{item.label}</a>)}</div> : <p className="mt-4 text-sm leading-6 text-white/65">Kontaktdaten werden nach Freigabe durch den Betrieb ergänzt.</p>}
              {config.contact.address && <p className="mt-5 flex items-start gap-3 text-sm text-white/70"><MapPin className="mt-0.5 h-4 w-4 shrink-0" />{config.contact.address}</p>}
              <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-6 text-white/65">{config.contact.responseExpectation}</p>
            </div>
          </div>
        </section>
      </main>
      <footer className={`border-t px-5 py-7 text-center text-xs ${theme.line} ${theme.muted}`}>
        <p>{config.businessName} · Angaben und Rechtstexte sind vom realen Unternehmen vor Veröffentlichung zu prüfen.</p>
      </footer>
    </div>
  );
};

export default ClientSiteTemplate;
