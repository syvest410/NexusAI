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
        <p className="text-sm font-bold uppercase tracking-[0.15em] text-brand-600">Your assumptions</p>
        <h3 className="mt-2 text-2xl font-bold text-dark-900">Explore a time-value scenario</h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">Change the inputs to match your own process. Nothing here is an estimate of guaranteed savings.</p>
      </div>

      <div className="space-y-6">
        <div>
          <div className="mb-2 flex items-center justify-between gap-4">
            <label htmlFor="hours-week" className="text-sm font-semibold text-gray-700">Hours spent on this task each week</label>
            <span className="font-bold tabular-nums text-dark-900">{hoursPerWeek} h</span>
          </div>
          <input id="hours-week" type="range" min="0" max="40" step="1" value={hoursPerWeek} onChange={(event) => setHoursPerWeek(Number(event.target.value))} className="w-full accent-sky-600" />
          <div className="mt-1 flex justify-between text-xs text-gray-400"><span>0 h</span><span>40 h</span></div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-4">
            <label htmlFor="hourly-cost" className="text-sm font-semibold text-gray-700">Internal cost per hour</label>
            <span className="font-bold tabular-nums text-dark-900">{euro.format(hourlyCost)}</span>
          </div>
          <input id="hourly-cost" type="range" min="10" max="150" step="5" value={hourlyCost} onChange={(event) => setHourlyCost(Number(event.target.value))} className="w-full accent-sky-600" />
          <div className="mt-1 flex justify-between text-xs text-gray-400"><span>€10</span><span>€150</span></div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between gap-4">
            <label htmlFor="reduction" className="text-sm font-semibold text-gray-700">Possible reduction in time spent</label>
            <span className="font-bold tabular-nums text-dark-900">{reduction}%</span>
          </div>
          <input id="reduction" type="range" min="0" max="80" step="5" value={reduction} onChange={(event) => setReduction(Number(event.target.value))} className="w-full accent-sky-600" />
          <div className="mt-1 flex justify-between text-xs text-gray-400"><span>0%</span><span>80%</span></div>
        </div>
      </div>

      <div className="mt-8 rounded-2xl bg-brand-50 p-6">
        <p className="text-sm font-semibold text-brand-900">Illustrative monthly value of released capacity</p>
        <p className="mt-2 text-3xl font-bold tabular-nums text-brand-700">{euro.format(estimate.monthlyValue)}</p>
        <p className="mt-2 text-sm text-brand-900">{estimate.monthlyHours.toFixed(1)} hours per month in this scenario</p>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-gray-500">Calculation: weekly hours × your chosen reduction × 4.33 weeks × your chosen hourly cost. It excludes software, implementation, maintenance and the possibility that some tasks cannot be automated. Actual outcomes depend on testing and process design.</p>
    </div>
  );
};

export default ROICalculator;
