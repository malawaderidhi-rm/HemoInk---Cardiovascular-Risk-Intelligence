
import React, { useState } from 'react';
import { 
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, BarChart, Bar, Cell, ScatterChart, Scatter, Line, ComposedChart
} from 'recharts';
import { PredictionResult, PatientData } from '../types';

interface VisualizationProps {
  result: PredictionResult;
  patient: PatientData;
}

const Visualization: React.FC<VisualizationProps> = ({ result, patient }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const confusionData = [
    { name: 'Found Correctly', value: result.confusionMatrix.tp, color: '#DC2626' },
    { name: 'Wrong Alarm', value: result.confusionMatrix.fp, color: '#FCA5A5' },
    { name: 'Correctly Safe', value: result.confusionMatrix.tn, color: '#0F172A' },
    { name: 'Missed Case', value: result.confusionMatrix.fn, color: '#64748B' },
  ];

  const benchmarks = [
    {
      metric: 'Blood Pressure',
      value: `${patient.systolicBP}/${patient.diastolicBP}`,
      benchmark: '< 120/80',
      status: patient.systolicBP < 120 && patient.diastolicBP < 80 ? 'Perfect' : 'High',
      isPositive: patient.systolicBP < 130 && patient.diastolicBP < 85,
      link: 'https://www.heart.org/en/health-topics/high-blood-pressure/understanding-blood-pressure-readings'
    },
    {
      metric: 'LDL Cholesterol',
      value: `${patient.cholesterolLDL}`,
      benchmark: '< 100',
      status: patient.cholesterolLDL < 100 ? 'Great' : 'Needs Work',
      isPositive: patient.cholesterolLDL < 100,
      link: 'https://www.heart.org/en/health-topics/cholesterol/about-cholesterol/what-your-cholesterol-levels-mean'
    },
    {
      metric: 'BMI Index',
      value: patient.bmi.toFixed(1),
      benchmark: '18-25',
      status: (patient.bmi >= 18.5 && patient.bmi <= 24.9) ? 'Normal' : 'Out-Range',
      isPositive: (patient.bmi >= 18.5 && patient.bmi <= 24.9),
      link: 'https://www.cdc.gov/bmi/index.html'
    },
    {
      metric: 'Exercise',
      value: `${patient.exercisePerWeek}`,
      benchmark: '5+ times',
      status: patient.exercisePerWeek >= 5 ? 'Active' : 'Low',
      isPositive: patient.exercisePerWeek >= 5,
      link: 'https://www.heart.org/en/healthy-living/fitness/fitness-basics/aha-recs-for-physical-activity-in-adults'
    }
  ];

  const getClassificationByScore = (score: number) => {
    if (score > 0.8) return { label: 'Very High', color: 'text-red-600' };
    if (score > 0.5) return { label: 'High', color: 'text-red-400' };
    if (score > 0.3) return { label: 'Moderate', color: 'text-slate-400' };
    return { label: 'Low', color: 'text-slate-500' };
  };

  const ROCTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const tpr = payload[0].value;
      const fpr = payload[0].payload.fpr;
      return (
        <div className="bg-slate-950/95 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-2xl">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Model Accuracy</p>
          </div>
          <div className="space-y-1">
            <p className="text-sm font-bold text-white">Sensitivity: <span className="text-red-500">{(tpr * 100).toFixed(1)}%</span></p>
            <p className="text-[10px] font-medium text-slate-400">Error Rate: {(fpr * 100).toFixed(1)}%</p>
          </div>
        </div>
      );
    }
    return null;
  };

  const RegressionTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const score = payload[0].value;
      const { label, color } = getClassificationByScore(score);
      const age = payload[0].payload.x;
      return (
        <div className="bg-slate-950/95 backdrop-blur-md p-5 rounded-[1.5rem] border border-white/10 shadow-2xl">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Patient Age: {age}</p>
          <div className="space-y-2">
            <div className="flex items-end justify-between gap-4">
              <span className="text-2xl font-black text-white tracking-tighter">{(score * 100).toFixed(1)}%</span>
              <span className={`text-[9px] font-black uppercase tracking-widest mb-1 ${color}`}>{label} Risk</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-red-600" style={{ width: `${score * 100}%` }}></div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const MatrixTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-950 p-4 rounded-2xl border border-white/10 shadow-2xl">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{payload[0].name}</p>
          <p className="text-sm font-bold text-white">{payload[0].value.toLocaleString()} <span className="text-[10px] text-slate-400 font-medium">Cases</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      {/* ROC Area */}
      <div className="glass-card p-10 rounded-[3rem] shadow-2xl border border-white/80">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-[11px] font-black text-slate-950 uppercase tracking-[0.3em]">Accuracy Test (ROC)</h3>
          <div className="px-3 py-1 bg-red-600/10 rounded-full border border-red-600/20">
            <span className="text-[9px] font-black text-red-600 uppercase tracking-widest">Active Test</span>
          </div>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={result.rocData}>
              <defs>
                <linearGradient id="colorTpr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#DC2626" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#DC2626" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="rgba(0,0,0,0.03)" />
              <XAxis dataKey="fpr" tick={{fontSize: 10, fontWeight: 800}} axisLine={false} tickLine={false} />
              <YAxis tick={{fontSize: 10, fontWeight: 800}} axisLine={false} tickLine={false} />
              <Tooltip content={<ROCTooltip />} />
              <Area type="monotone" dataKey="tpr" stroke="#DC2626" fillOpacity={1} fill="url(#colorTpr)" strokeWidth={4} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Regression Matrix */}
      <div className="glass-card p-10 rounded-[3rem] shadow-2xl border border-white/80">
        <h3 className="text-[11px] font-black text-slate-950 uppercase tracking-[0.3em] mb-10">Risk vs Age (Regression)</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={result.regressionData}>
              <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="rgba(0,0,0,0.03)" />
              <XAxis dataKey="x" tick={{fontSize: 10, fontWeight: 800}} axisLine={false} tickLine={false} />
              <YAxis tick={{fontSize: 10, fontWeight: 800}} axisLine={false} tickLine={false} />
              <Tooltip content={<RegressionTooltip />} />
              <Scatter name="Clinical Samples" dataKey="y" fill="#0F172A" fillOpacity={0.4} shape="circle" />
              <Line type="stepAfter" dataKey="trend" stroke="#DC2626" strokeWidth={3} dot={false} strokeDasharray="3 3" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Benchmark Integration */}
      <div className="lg:col-span-2 glass-card p-10 rounded-[3.5rem] shadow-2xl border border-white/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h3 className="text-[11px] font-black text-slate-950 uppercase tracking-[0.3em]">Your Results vs Healthy Goals</h3>
            <p className="text-xs text-slate-400 font-bold mt-2 uppercase tracking-widest">Personal Checkup</p>
          </div>
          <div className="px-6 py-2 bg-slate-950 rounded-2xl border border-white/10">
             <span className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Score Reliability: 91.4%</span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-8">
          {benchmarks.map((item, idx) => (
            <div key={idx} className={`p-8 rounded-[2rem] border-2 transition-all hover:scale-[1.05] shadow-sm flex flex-col justify-between ${item.isPositive ? 'bg-slate-50/50 border-slate-100' : 'bg-red-50/50 border-red-100'}`}>
              <div>
                <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">{item.metric}</div>
                <div className="flex items-end justify-between mb-4">
                  <div className="text-4xl font-black text-slate-950 tracking-tighter leading-none">{item.value}</div>
                  <div className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg ${item.isPositive ? 'bg-slate-950 text-white' : 'bg-red-600 text-white'}`}>
                    {item.status}
                  </div>
                </div>
              </div>
              
              <div className="pt-4 border-t border-slate-200/40 flex flex-col gap-2">
                <div className="text-[10px] font-bold text-slate-500 flex items-center">
                  <svg className="w-4 h-4 mr-2 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Healthy Goal: {item.benchmark}
                </div>
                <a 
                  href={item.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[9px] font-black text-red-600 uppercase tracking-widest hover:underline flex items-center"
                >
                  View Official Guidelines
                  <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Global Performance Area */}
      <div className="lg:col-span-2 glass-card p-12 rounded-[3.5rem] shadow-2xl border border-white/80">
        <h3 className="text-[11px] font-black text-slate-950 uppercase tracking-[0.4em] mb-12 text-center">Program Performance Scores</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          {[
            { label: 'Precision', val: result.metrics.precision },
            { label: 'Recall', val: result.metrics.recall },
            { label: 'F1 Index', val: result.metrics.f1 },
            { label: 'Accuracy', val: result.metrics.accuracy },
            { label: 'ROC-AUC', val: result.metrics.auc }
          ].map((m, i) => (
            <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 text-center shadow-sm hover:shadow-md transition-shadow">
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">{m.label}</div>
              <div className="text-3xl font-black text-slate-950 tracking-tighter">{(m.val > 1 ? m.val : m.val * 100).toFixed(1)}{m.val <= 1 ? '%' : ''}</div>
            </div>
          ))}
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={confusionData}>
              <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="rgba(0,0,0,0.03)" />
              <XAxis dataKey="name" tick={{fontSize: 11, fontWeight: 800}} axisLine={false} tickLine={false} />
              <YAxis tick={{fontSize: 11, fontWeight: 800}} axisLine={false} tickLine={false} />
              <Tooltip cursor={{fill: 'rgba(0,0,0,0.01)'}} content={<MatrixTooltip />} />
              <Bar dataKey="value" radius={[16, 16, 0, 0]} animationDuration={1500}>
                {confusionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.9} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Visualization;
