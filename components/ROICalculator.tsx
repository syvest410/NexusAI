import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ROICalculator: React.FC = () => {
  const [employees, setEmployees] = useState(2);
  const [avgSalary, setAvgSalary] = useState(50000);
  const [automationRate, setAutomationRate] = useState(30); // % of work automated

  const data = useMemo(() => {
    const annualCost = employees * avgSalary;
    const automatedSavings = annualCost * (automationRate / 100);
    const softwareCost = 500 * 12; // Assumed $500/mo for high-end stack
    const implementationCost = 3000; // One time

    const year1Cost = implementationCost + softwareCost + (annualCost - automatedSavings);
    const year1Savings = automatedSavings - (implementationCost + softwareCost);

    return [
      {
        name: 'Current Process',
        Cost: annualCost,
        Savings: 0,
      },
      {
        name: 'With NexusAI',
        Cost: year1Cost,
        Savings: Math.max(0, year1Savings),
      },
    ];
  }, [employees, avgSalary, automationRate]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
      <h3 className="text-2xl font-bold text-dark-900 mb-6">ROI & Savings Estimator</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Team Size (Employees)</label>
          <input 
            type="number" 
            value={employees} 
            onChange={(e) => setEmployees(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Avg. Annual Salary ($)</label>
          <input 
            type="number" 
            value={avgSalary} 
            onChange={(e) => setAvgSalary(Number(e.target.value))}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Potential Automation (%)</label>
          <div className="flex items-center space-x-2">
            <input 
              type="range" 
              min="10" 
              max="80" 
              value={automationRate} 
              onChange={(e) => setAutomationRate(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <span className="text-brand-600 font-bold w-12">{automationRate}%</span>
          </div>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
            <Tooltip 
              cursor={{ fill: '#f0f9ff' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
            />
            <Legend />
            <Bar dataKey="Cost" fill="#94a3b8" radius={[4, 4, 0, 0]} barSize={50} />
            <Bar dataKey="Savings" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={50} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-6 text-center">
        <p className="text-gray-600">
          Estimated 1st Year Savings: <span className="text-3xl font-bold text-green-600">${data[1].Savings.toLocaleString()}</span>
        </p>
        <p className="text-xs text-gray-400 mt-2">
          *Estimates based on industry averages. Includes implementation and software costs.
        </p>
      </div>
    </div>
  );
};

export default ROICalculator;