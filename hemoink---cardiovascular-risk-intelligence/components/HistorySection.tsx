
import React, { useState } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { HistoryEntry } from '../types';
import RiskBadge from './RiskBadge';

interface HistorySectionProps {
  history: HistoryEntry[];
  currentPatientName: string;
}

const HistorySection: React.FC<HistorySectionProps> = ({ history, currentPatientName }) => {
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  // All history for this specific patient, always sorted ascending for trend plotting
  const patientTrendData = history
    .filter(entry => entry.patientName === currentPatientName)
    .sort((a, b) => a.date - b.date)
    .map(entry => ({ score: entry.riskScore }));

  // Filtered and sorted history for the table display
  const filteredHistory = history
    .filter(entry => entry.patientName === currentPatientName)
    .sort((a, b) => {
      return sortOrder === 'desc' ? b.date - a.date : a.date - b.date;
    });

  if (filteredHistory.length === 0) return null;

  const toggleSort = () => {
    setSortOrder(prev => prev === 'desc' ? 'asc' : 'desc');
  };

  const handleExportCSV = () => {
    const headers = ['Timestamp', 'Signal Identity', 'Classification', 'Ink Score (%)'];
    const rows = filteredHistory.map(entry => [
      new Date(entry.date).toLocaleString(),
      entry.patientName,
      entry.classification,
      (entry.riskScore * 100).toFixed(1)
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `hemoink_log_${currentPatientName.replace(/\s+/g, '_').toLowerCase()}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="glass-card p-12 rounded-[3.5rem] shadow-2xl border border-white/80 mt-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 pb-6 border-b border-slate-100 gap-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-black text-slate-950 tracking-tighter flex items-center">
            <span className="bg-red-600 w-3 h-10 mr-4 rounded-full"></span>
            HemoInk Log History
          </h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Tracking longitudinal signal drift for {currentPatientName}</p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleExportCSV}
            className="flex items-center space-x-3 bg-slate-50 hover:bg-slate-950 hover:text-white px-6 py-3 rounded-2xl transition-all text-xs font-black uppercase tracking-widest text-slate-600 border border-slate-200"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            <span>Export to CSV</span>
          </button>
          <button 
            onClick={toggleSort}
            className="flex items-center space-x-3 bg-slate-950 text-white px-6 py-3 rounded-2xl transition-all text-xs font-black uppercase tracking-widest border border-white/10"
          >
            <span>{sortOrder === 'desc' ? 'Newest' : 'Oldest'}</span>
            <svg className={`w-5 h-5 transition-transform ${sortOrder === 'asc' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b border-slate-100">
              <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Signal Timestamp</th>
              <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">HemoInk Status</th>
              <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Vascular Trend</th>
              <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] text-right">Inference Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredHistory.map((entry) => (
              <tr key={entry.id} className="group hover:bg-slate-50/50 transition-colors">
                <td className="py-6 text-sm text-slate-500 font-bold">
                  {new Date(entry.date).toLocaleString()}
                </td>
                <td className="py-6">
                  <RiskBadge classification={entry.classification} />
                </td>
                <td className="py-6">
                  <div className="h-10 w-28 bg-white/40 rounded-xl p-1 border border-slate-100 shadow-inner">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={patientTrendData}>
                        <YAxis domain={[0, 1]} hide />
                        <Line 
                          type="monotone" 
                          dataKey="score" 
                          stroke="#DC2626" 
                          strokeWidth={2.5} 
                          dot={false}
                          animationDuration={1000}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </td>
                <td className="py-6 text-right">
                  <span className="text-2xl font-black text-slate-950 tracking-tighter">
                    {(entry.riskScore * 100).toFixed(1)}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default HistorySection;
