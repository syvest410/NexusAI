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
    intro: 'Vorläufiger Entwurf – nicht vollständig und nicht zur Veröffentlichung freigegeben. Die fehlenden Pflichtangaben müssen vor dem öffentlichen Geschäftsbetrieb ergänzt und rechtlich geprüft werden.',
    sections: [
      { title: 'Anbieter / verantwortliche Person', body: '[Vollständiger bürgerlicher Name oder vollständige Firma und Rechtsform ergänzen. Bei einem Einzelunternehmen ist zu prüfen, welche natürliche Person als Anbieter zu nennen ist.]' },
      { title: 'Anschrift', body: 'Teplitzstraße [Hausnummer und ggf. weitere Adressangaben fehlen], 65203 Wiesbaden, Deutschland. Vor Veröffentlichung muss eine vollständige ladungsfähige Anschrift eingetragen werden.' },
      { title: 'Kontakt', body: 'E-Mail: support.umsetzia@gmail.com. Weitere Kontaktangaben ergänzen, soweit sie gesetzlich erforderlich sind.' },
      { title: 'Weitere Angaben – je nach Anbieter und Tätigkeit', body: '[Register und Registernummer, Umsatzsteuer-Identifikationsnummer oder Wirtschafts-Identifikationsnummer, zuständige Aufsichtsbehörde, Kammerzugehörigkeit, Berufsbezeichnung und berufsrechtliche Regelungen ergänzen, soweit anwendbar.]' },
      { title: 'Inhaltlich verantwortlich', body: '[Name und vollständige Anschrift der inhaltlich verantwortlichen Person ergänzen, soweit die medienrechtlichen Vorschriften dies für die konkreten Inhalte verlangen.]' },
    ],
  },
  privacy: {
    title: 'Datenschutzhinweise',
    intro: 'Vorläufiger Transparenzentwurf auf Basis der derzeit erkennbaren Website-Funktionen. Verantwortlicher, Rechtsgrundlagen, Empfänger, Speicherfristen, Drittlandtransfers und Betroffenenrechte müssen vor Veröffentlichung vollständig geprüft und ergänzt werden.',
    sections: [
      { title: 'Verantwortlicher', body: '[Vollständigen rechtlichen Namen, Rechtsform und ladungsfähige Anschrift ergänzen.] Kontakt: support.umsetzia@gmail.com. Einen Datenschutzbeauftragten mit Kontaktdaten nennen, falls ein solcher bestellt werden muss.' },
      { title: 'Kontaktformular und E-Mail', body: 'Die Website übermittelt die Eingaben des Kontakt- oder Gesprächsanfrageformulars nicht an einen eigenen Formularspeicher. Beim Auswählen der Schaltfläche wird ein E-Mail-Entwurf im E-Mail-Programm der besuchenden Person vorbereitet. Die Nachricht wird erst versendet, wenn die Person sie in ihrem E-Mail-Programm selbst absendet. Ab diesem Zeitpunkt werden die Angaben im Rahmen der E-Mail-Kommunikation verarbeitet. Die tatsächlich eingesetzten E-Mail-Dienste und deren Bedingungen müssen in der finalen Datenschutzerklärung berücksichtigt werden.' },
      { title: 'KI-gestützte Workflow-Einschätzung', body: 'Wenn die freiwillige Workflow-Einschätzung verwendet wird, werden die eingegebenen Angaben zu Rolle, Branche, Unternehmensgröße, Arbeitsproblem und gewünschtem Ausgabeformat an die serverseitige API dieser Website übermittelt und zur Erstellung einer Antwort an die Google-Gemini-API weitergegeben. Bitte keine Passwörter, besonderen Kategorien personenbezogener Daten oder vertraulichen Kundendaten eingeben. Die genaue Google-Vertragskonfiguration, Datenverarbeitung, mögliche Drittlandübermittlungen und Speicherfristen müssen vor dem Start geprüft und hier konkret beschrieben werden.' },
      { title: 'Hosting, technische Protokolle und Missbrauchsschutz', body: 'Die Website wird über Vercel bereitgestellt. Für den Schutz des KI-Endpunkts wird Upstash Redis als Ratenbegrenzung eingesetzt. Dabei wird eine aus der Client-IP gebildete SHA-256-Kennung als Schlüssel für ein zeitlich begrenztes Zählfenster verwendet; die unveränderte IP-Adresse wird nicht als Redis-Schlüssel gespeichert. Technische Zugriffs- und Fehlerprotokolle der eingesetzten Anbieter sowie deren Speicherfristen müssen anhand der tatsächlichen Kontoeinstellungen und Verträge ergänzt werden.' },
      { title: 'Schriftarten', body: 'Die aktuelle Startseite bindet die Schriftart Inter über Google Fonts ein. Beim Laden der Seite kann der Browser deshalb eine Verbindung zu Google-Servern herstellen. Vor Veröffentlichung sollte entschieden werden, ob die Schrift lokal gehostet wird; andernfalls sind die damit verbundenen Empfänger- und Transferinformationen sowie die Rechtsgrundlage zu prüfen und korrekt zu erläutern.' },
      { title: 'Cookies und ähnliche Technologien', body: 'Die aktuell überprüften Dateien enthalten keine bewusst eingebundene Analyse- oder Werbeplattform. Das ist keine abschließende technische Prüfung aller ausgelieferten Skripte und Anbieter. Vor Veröffentlichung müssen sämtliche Cookies, Local-Storage-Einträge, eingebetteten Dienste und sonstigen Zugriffe auf Endgeräte geprüft werden. Eine Einwilligung ist nach § 25 TDDDG erforderlich, soweit keine gesetzliche Ausnahme greift.' },
      { title: 'Rechtsgrundlagen, Empfänger und Drittlandübermittlungen', body: '[Für jeden einzelnen Zweck die konkrete Rechtsgrundlage nach DSGVO angeben. Alle Empfänger und Auftragsverarbeiter, Rollen, eingesetzten Vertragsgrundlagen, Drittlandtransfers und ggf. Garantien konkret benennen. Keine pauschale Einwilligung für alle Verarbeitungen verwenden.]' },
      { title: 'Speicherdauer und Betroffenenrechte', body: '[Konkrete Speicherdauer oder nachvollziehbare Kriterien je Verarbeitung nennen. Informationen zu Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch, Widerruf erteilter Einwilligungen und Beschwerderecht bei einer Datenschutzaufsichtsbehörde ergänzen.]' },
    ],
  },
  terms: {
    title: 'Allgemeine Geschäftsbedingungen',
    intro: 'Vorläufige Gliederung – keine fertigen Vertragsbedingungen. Vor Verwendung müssen Zielkundschaft, Rechtsform, konkrete Leistungen und Vertragsabläufe feststehen und rechtlich geprüft werden.',
    sections: [
      { title: 'Vertragspartner und Geltungsbereich', body: '[Vollständigen Anbieter und Rechtsform ergänzen. Festlegen, ob und in welchem Umfang die Bedingungen gegenüber Unternehmern, Verbrauchern oder beiden Gruppen gelten.]' },
      { title: 'Angebot, Leistungsumfang und Änderungen', body: 'Leistungsumfang, Meilensteine, Mitwirkungspflichten, Abnahme und Änderungswünsche müssen im jeweiligen Angebot oder Projektvertrag eindeutig beschrieben werden. Diese Website stellt derzeit kein verbindliches Preis- oder Leistungsangebot dar.' },
      { title: 'Vergütung und Zahlung', body: '[Preise, Umsatzsteuerbehandlung, Zahlungsplan, Fälligkeit, Auslagen, Drittanbieter- und Lizenzkosten sowie mögliche laufende Gebühren konkret festlegen.]' },
      { title: 'Drittanbieter und KI', body: 'Bei Websites und Automatisierungen können externe Hosting-, Software-, E-Mail- und KI-Dienste eingesetzt werden. Die konkret eingesetzten Dienste, Verantwortlichkeiten, Datenverarbeitungen, Nutzungsrechte und laufenden Kosten müssen vor jedem Projekt transparent vereinbart werden.' },
      { title: 'Rechte an Arbeitsergebnissen und Mitwirkung', body: '[Regeln zu Nutzungsrechten, Quellmaterial, Lizenzen, Zugangsdaten, Datensicherung, Übergabe, Kundenzuarbeit und Freigaben ergänzen.]' },
      { title: 'Laufzeit, Kündigung, Widerruf und Haftung', body: '[Projektbeendigung, Kündigungsfristen, gesetzliche Widerrufsrechte für Verbraucher, Mängelrechte und Haftungsregelungen passend zum konkreten Vertrag und Kundentyp rechtlich prüfen und formulieren.]' },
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
          <p className="text-sm font-bold uppercase tracking-wide">Vorläufiger Entwurf – nicht final</p>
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
        <p className="mt-12 border-t border-gray-200 pt-6 text-sm leading-relaxed text-gray-500">Diese Seiten sind noch nicht vollständig und dürfen erst nach Ergänzung der tatsächlichen Anbieterangaben, Prüfung der technischen Datenflüsse und rechtlicher Prüfung als endgültige Rechtstexte verwendet werden.</p>
      </section>
    </Layout>
  );
};

export default LegalPage;
