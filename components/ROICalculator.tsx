import React, { useMemo, useState } from 'react';

const euro = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

const ROICalculator: React.FC = () => {
  const [hoursPerWeek, setHoursPerWeek] = useState(5);
  const [hourlyCost, setHourlyCost] = useState(35);
  const [reduction, setReduction] = useState(25);

  const estimate = useMemo(() => {
    const safeHours = Math.max(0, Math.min(80, hoursPerWeek));
    const safeRate = Math.max(0, Math.min(1000, hourlyCost));
    const safeReduction = Math.max(0, Math.min(100, reduction));
    const weeklyHours = safeHours * (safeReduction / 100);
    const monthlyHours = weeklyHours * 4.33;
    return {
      monthlyHours,
      monthlyValue: monthlyHours * safeRate,
    };
  }, [hoursPerWeek, hourlyCost, reduction]);

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8">
      <div className="mb-7">
        <p className="text-sm font-bold uppercase tracking-[0.15em] text-brand-900">Ihre Annahmen</p>
        <h3 className="mt-2 text-2xl font-bold text-dark-900">Szenario zum Wert Ihrer Zeit berechnen</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">Passen Sie die Werte an Ihre Abläufe an. Die Berechnung ist keine Garantie für Einsparungen.</p>
      </div>

      <div className="space-y-6">
        <div>
          <div className="mb-2 flex items-center justify-between gap-4">
            <label htmlFor="hours-week" className="text-sm font-semibold text-gray-700">Stunden pro Woche für diese Aufgabe</label>
            <span className="font-bold tabular-nums text-dark-900">{hoursPerWeek} h</span>
          </div>
          <input id="hours-week" type="range" min="0" max="40" step="1" value={hoursPerWeek} onChange={(event) => setHoursPerWeek(Number(event.target.value))} className="w-full accent-sky-600" />
          <div className="mt-1 flex justify-between text-xs text-gray-600"><span>0 h</span><span>40 h</span></div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-4">
            <label htmlFor="hourly-cost" className="text-sm font-semibold text-gray-700">Interne Kosten pro Stunde</label>
            <span className="font-bold tabular-nums text-dark-900">{euro.format(hourlyCost)}</span>
          </div>
          <input id="hourly-cost" type="range" min="10" max="150" step="5" value={hourlyCost} onChange={(event) => setHourlyCost(Number(event.target.value))} className="w-full accent-sky-600" />
          <div className="mt-1 flex justify-between text-xs text-gray-600"><span>€10</span><span>€150</span></div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-4">
            <label htmlFor="reduction" className="text-sm font-semibold text-gray-700">Mögliche Zeitersparnis</label>
            <span className="font-bold tabular-nums text-dark-900">{reduction}%</span>
          </div>
          <input id="reduction" type="range" min="0" max="80" step="5" value={reduction} onChange={(event) => setReduction(Number(event.target.value))} className="w-full accent-sky-600" />
          <div className="mt-1 flex justify-between text-xs text-gray-600"><span>0%</span><span>80%</span></div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-brand-50 p-6">
        <p className="text-sm font-semibold text-brand-900">Beispielhafter monatlicher Wert frei werdender Kapazität</p>
        <p className="mt-2 text-3xl font-bold tabular-nums text-brand-900">{euro.format(estimate.monthlyValue)}</p>
        <p className="mt-2 text-sm text-brand-900">{estimate.monthlyHours.toFixed(1)} Stunden pro Monat in diesem Szenario</p>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-gray-600">Berechnung: Wochenstunden × gewählte Zeitersparnis × 4,33 Wochen × gewählte Stundenkosten. Software, Umsetzung, Wartung und nicht automatisierbare Aufgaben sind nicht berücksichtigt. Tatsächliche Ergebnisse hängen von Tests und Prozessgestaltung ab.</p>
    </div>
  );
};

export default ROICalculator;
