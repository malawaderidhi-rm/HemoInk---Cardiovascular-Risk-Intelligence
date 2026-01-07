
import React from 'react';

const MethodologySection: React.FC = () => {
  return (
    <section id="methodology" className="glass-card p-12 rounded-[3.5rem] shadow-2xl border border-white/80 mt-12 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
        <div className="flex items-center space-x-6">
          <div className="bg-slate-950 p-5 rounded-[1.75rem] shadow-2xl border border-white/10">
            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96.808l-.447.558a5 5 0 01-5.224 1.28l-4.285-1.428a2 2 0 00-2.435.91l-.438.73a2 2 0 00.19 2.188l2.382 2.976a2 2 0 001.562.75h7.182a2 2 0 001.562-.75l2.382-2.976a2 2 0 00.19-2.188l-.438-.73z" />
            </svg>
          </div>
          <div>
            <h2 className="text-4xl font-black text-slate-950 tracking-tighter leading-none">How it works</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.4em] mt-2">Our Calculation Logic</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Layer 01: Data Input */}
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm transition-all hover:shadow-xl">
          <div className="flex items-center space-x-4 mb-8">
            <span className="w-12 h-12 bg-red-600 text-white rounded-2xl flex items-center justify-center font-black text-lg shadow-lg shadow-red-200">01</span>
            <h3 className="text-xl font-black text-slate-950 tracking-tight">Data Collection</h3>
          </div>
          <p className="text-slate-500 text-base leading-relaxed mb-10">
            We collect the most important medical metrics that doctors use to check for heart disease:
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Blood Pressure', val: 'Systolic/Diastolic' },
              { label: 'Cholesterol', val: 'LDL & HDL Levels' },
              { label: 'Lifestyle', val: 'Smoking & Habits' },
              { label: 'Body Mass', val: 'BMI calculation' }
            ].map((item, i) => (
              <div key={i} className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="text-[9px] font-black text-red-600 uppercase mb-1 tracking-widest">{item.label}</div>
                <div className="text-[11px] font-bold text-slate-950">{item.val}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Layer 02: Math Logic */}
        <div className="bg-slate-950 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-[80px] -mr-40 -mt-40"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-4 mb-8">
              <span className="w-12 h-12 bg-white text-slate-950 rounded-2xl flex items-center justify-center font-black text-lg">02</span>
              <h3 className="text-xl font-black text-white tracking-tight">Risk Calculation</h3>
            </div>
            <p className="text-slate-400 text-base leading-relaxed mb-10">
              Our formula checks how each factor increases the risk of heart problems over time:
            </p>
            <div className="space-y-4">
              {[
                { title: 'Score Weighting', desc: 'Each factor like smoking or high BP adds to the total.' },
                { title: 'Comparison', desc: 'We compare your stats against standard health goals.' },
                { title: 'Local Safety', desc: 'All the math happens safely right here on the app.' }
              ].map((point, i) => (
                <div key={i} className="flex items-start space-x-4 p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-600 mt-1.5 flex-shrink-0 shadow-[0_0_10px_rgba(220,38,38,0.5)]"></div>
                  <div>
                    <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">{point.title}</h4>
                    <p className="text-[10px] text-slate-400 leading-snug mt-1">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Layer 03: Results */}
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm transition-all hover:shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
             <svg className="w-24 h-24 text-red-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"/></svg>
          </div>
          <div className="relative z-10">
            <div className="flex items-center space-x-4 mb-8">
              <span className="w-12 h-12 bg-slate-100 text-slate-950 rounded-2xl flex items-center justify-center font-black text-lg border border-slate-200">03</span>
              <h3 className="text-xl font-black text-slate-950 tracking-tight">Final Analysis</h3>
            </div>
            <p className="text-slate-500 text-base leading-relaxed mb-8">
              We use <strong>AI (Gemini)</strong> to turn the raw data into a helpful report for you:
            </p>
            <div className="space-y-5">
              <div className="p-4 bg-red-50 rounded-2xl border border-red-100">
                <h4 className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-2">Smart Summaries</h4>
                <p className="text-[11px] text-slate-700 leading-relaxed">The AI reads the numbers and explains them like a real person would.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="text-[10px] font-black text-slate-950 uppercase tracking-widest mb-2">Health Tips</h4>
                <p className="text-[11px] text-slate-700 leading-relaxed">You get specific advice on what to change, like diet or exercise, based on your score.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
