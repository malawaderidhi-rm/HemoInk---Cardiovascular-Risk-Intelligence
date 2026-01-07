
import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="glass-card p-12 rounded-[3.5rem] shadow-2xl border border-white/80 mt-12 scroll-mt-24 overflow-hidden relative">
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/5 rounded-full blur-[100px] -mr-40 -mt-40"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-slate-900/5 rounded-full blur-[100px] -ml-40 -mb-40"></div>

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="md:w-1/2 space-y-8">
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-950 text-white text-[10px] font-black uppercase tracking-[0.3em]">
              Student Research Project
            </div>
            
            <h2 className="text-5xl font-black text-slate-950 tracking-tighter leading-[0.9]">
              Decoding Heart Risk with <span className="text-red-600">Big Data.</span>
            </h2>
            
            <p className="text-slate-600 text-lg font-medium leading-relaxed">
              HemoInk is a project designed to transform cold medical metrics into actionable life-saving intelligence. By analyzing massive datasets of cardiovascular profiles, this app predicts risks with high precision using advanced statistical modeling.
            </p>

            <div className="space-y-4">
              <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Project Stats</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-5 rounded-3xl bg-white border border-slate-100 shadow-sm">
                  <div className="text-2xl font-black text-slate-950">100k+</div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Patient Profiles Analyzed</div>
                </div>
                <div className="p-5 rounded-3xl bg-white border border-slate-100 shadow-sm">
                  <div className="text-2xl font-black text-red-600">Matlab</div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Logic Backend</div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 space-y-6">
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em] mb-4">Core Tech Features</h3>
            
            <div className="space-y-4">
              <div className="group p-6 rounded-[2rem] bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-start gap-5">
                  <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a2 2 0 00-1.96.808l-.447.558a5 5 0 01-5.224 1.28l-4.285-1.428a2 2 0 00-2.435.91l-.438.73a2 2 0 00.19 2.188l2.382 2.976a2 2 0 001.562.75h7.182a2 2 0 001.562-.75l2.382-2.976a2 2 0 00.19-2.188l-.438-.73z" /></svg>
                  </div>
                  <div>
                    <h5 className="font-black text-slate-950 text-sm uppercase tracking-widest mb-1">Matlab & Python Synthesis</h5>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">The risk calculation engine is built on algorithms originally prototyped in Python (Scikit-Learn) and Matlab for deep signal analysis.</p>
                  </div>
                </div>
              </div>

              <div className="group p-6 rounded-[2rem] bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-start gap-5">
                  <div className="w-10 h-10 bg-slate-950 rounded-xl flex items-center justify-center text-white flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                  </div>
                  <div>
                    <h5 className="font-black text-slate-950 text-sm uppercase tracking-widest mb-1">ROC & Confusion Matrix</h5>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">Real-time visualization of model performance metrics including Precision, Recall, and Area Under the Curve (AUC).</p>
                  </div>
                </div>
              </div>

              <div className="group p-6 rounded-[2rem] bg-slate-50 border border-slate-100 transition-all hover:bg-white hover:shadow-xl hover:-translate-y-1">
                <div className="flex items-start gap-5">
                  <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-slate-950 flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </div>
                  <div>
                    <h5 className="font-black text-slate-950 text-sm uppercase tracking-widest mb-1">AI-Narrative Engine</h5>
                    <p className="text-xs text-slate-500 font-medium leading-relaxed">Integrated with Gemini 3 Pro to translate complex clinical benchmarks into empathetic, student-led health summaries.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
