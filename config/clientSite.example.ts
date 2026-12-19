import { ClientSiteConfig } from '../types/clientSite';

/**
 * Fictional sample content for the reusable website starter.
 * Replace every field with client-approved facts before a real release.
 * This example intentionally has no contact details, reviews or project claims.
 */
const clientSiteExample: ClientSiteConfig = {
  businessName: 'Werkraum Muster',
  tradeLabel: 'Musterbetrieb für Ausbau und Reparatur',
  headline: 'Handwerk, das zu Ihrem Vorhaben passt.',
  introduction: 'Ein Beispiel dafür, wie ein lokaler Betrieb seine Leistungen verständlich darstellen und Interessenten den nächsten Schritt erleichtern kann.',
  serviceArea: 'Beispielregion · Einsatzgebiet im Projekt konkretisieren',
  theme: 'forest',
  primaryAction: {
    label: 'Kontaktbereich ansehen',
    href: '#kontakt',
  },
  services: [
    {
      title: 'Innenausbau',
      description: 'Beispielhafte Beschreibung der Arbeiten, des typischen Projektumfangs und der Abstimmung vor Beginn.',
      outcome: 'Ein klarer Überblick darüber, welche Arbeiten angefragt werden können.',
    },
    {
      title: 'Reparatur und Instandhaltung',
      description: 'Beschreiben Sie hier die konkreten Reparaturleistungen, Grenzen und Voraussetzungen des Betriebs.',
      outcome: 'Interessenten erkennen früh, ob ihr Anliegen zum Angebot passt.',
    },
    {
      title: 'Montagearbeiten',
      description: 'Nennen Sie die angebotenen Montagearten und welche Informationen für eine Einschätzung benötigt werden.',
      outcome: 'Der Anfrageweg kann gezielt die wichtigsten Angaben abfragen.',
    },
  ],
  differentiator: {
    heading: 'Klarheit vor dem ersten Termin.',
    body: 'Ein echter Betrieb sollte hier seine nachweisbaren Arbeitsweisen, Spezialisierungen oder nachvollziehbaren Qualitätsmerkmale nennen. In diesem Beispiel werden bewusst keine Qualifikationen oder Erfolgsversprechen erfunden.',
  },
  process: [
    { title: 'Anliegen schildern', description: 'Beschreiben Sie kurz die gewünschte Arbeit und den Ort des Vorhabens.' },
    { title: 'Rückfragen klären', description: 'Fehlende Informationen werden abgestimmt, bevor ein Umfang festgelegt wird.' },
    { title: 'Umfang abstimmen', description: 'Leistung, Voraussetzungen und möglicher Zeitrahmen werden besprochen.' },
    { title: 'Nächsten Schritt planen', description: 'Ein Angebot oder eine weitere Abstimmung erfolgt nach Prüfung.' },
  ],
  faqs: [
    { question: 'Arbeiten Sie in meiner Region?', answer: 'Das konkrete Einsatzgebiet muss der Betrieb vor Veröffentlichung festlegen und aktuell halten.' },
    { question: 'Welche Angaben helfen bei einer Anfrage?', answer: 'Eine kurze Beschreibung, der Ort und – falls vorhanden – passende Fotos erleichtern eine erste Einschätzung.' },
    { question: 'Erhalte ich sofort einen Festpreis?', answer: 'Nicht zwingend. Umfang, Material und Bedingungen müssen gegebenenfalls zuerst geprüft werden.' },
  ],
  contact: {
    responseExpectation: 'Antwortzeiten und tatsächliche Kontaktmöglichkeiten müssen vom Betrieb festgelegt und überwacht werden.',
  },
  demoNotice: 'Fiktives Beispiel · Keine echte Firma · Keine Kontaktanfrage wird übermittelt',
};

export default clientSiteExample;
