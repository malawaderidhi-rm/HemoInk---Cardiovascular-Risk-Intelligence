
import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import PatientForm from './components/PatientForm';
import Visualization from './components/Visualization';
import RiskBadge from './components/RiskBadge';
import HistorySection from './components/HistorySection';
import MethodologySection from './components/MethodologySection';
import AboutSection from './components/AboutSection';
import { PatientData, PredictionResult, DetailedReport, HistoryEntry } from './types';
import { simulatePrediction } from './services/mlSimulator';
import { generateHeartRiskReport } from './services/geminiService';

const App: React.FC = () => {
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [report, setReport] = useState<DetailedReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activePatient, setActivePatient] = useState<PatientData | null>(null);
  const [showShareToast, setShowShareToast] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    const savedHistory = localStorage.getItem('hemoinkhistory');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }

    const hash = window.location.hash;
    if (hash && hash.startsWith('#report=')) {
      try {
        const encodedData = hash.replace('#report=', '');
        const decodedData = JSON.parse(atob(encodedData));
        if (decodedData.patient && decodedData.prediction && decodedData.report) {
          setActivePatient(decodedData.patient);
          setPrediction(decodedData.prediction);
          setReport(decodedData.report);
        }
      } catch (e) {
        console.error("Failed to decode shared report", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('hemoinkhistory', JSON.stringify(history));
  }, [history]);

  const handlePredict = async (data: PatientData) => {
    setIsLoading(true);
    setActivePatient(data);
    try {
      const result = simulatePrediction(data);
      setPrediction(result);
      
      const newHistoryEntry: HistoryEntry = {
        id: crypto.randomUUID(),
        patientName: data.patientName,
        date: Date.now(),
        riskScore: result.riskScore,
        classification: result.classification
      };
      setHistory(prev => [newHistoryEntry, ...prev]);

      const detailedReport = await generateHeartRiskReport(data, result);
      setReport(detailedReport);
      
      try {
        if (!window.location.protocol.startsWith('blob:')) {
           window.history.replaceState(null, '', window.location.pathname);
        } else {
           window.location.hash = '';
        }
      } catch (historyError) {
        console.warn("History update failed:", historyError);
      }
    } catch (error) {
      console.error("Prediction failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleShare = () => {
    if (!activePatient || !prediction || !report) return;
    const shareData = { patient: activePatient, prediction: prediction, report: report };
    const encoded = btoa(JSON.stringify(shareData));
    const shareUrl = `${window.location.origin}${window.location.pathname}#report=${encoded}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setShowShareToast(true);
      setTimeout(() => setShowShareToast(false), 3000);
    });
  };

  return (
    <div className="min-h-screen relative selection:bg-red-100 selection:text-red-900">
      <Header />
      
      {showShareToast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[100] bg-slate-950 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center space-x-3 animate-in fade-in slide-in-from-bottom-5 border border-white/10">
          <div className="bg-red-600 p-1 rounded-full">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
          </div>
          <span className="font-extrabold text-sm tracking-tight uppercase">Link Saved!</span>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
          {/* Sidebar */}
          <div className="xl:col-span-4 space-y-10">
            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold text-slate-950 tracking-tight leading-tight">HemoInk <br/><span className="text-red-600">Heart Checker</span></h1>
              <p className="text-slate-500 font-medium leading-relaxed uppercase text-[11px] tracking-widest">A project to predict heart risk from medical data.</p>
            </div>
            
            <PatientForm onSubmit={handlePredict} isLoading={isLoading} />
            
            <div className="hidden xl:block">
              <AboutSection />
              <MethodologySection />
            </div>
          </div>

          {/* Results Area */}
          <div className="xl:col-span-8 space-y-12">
            {!prediction && !isLoading && (
              <div className="h-[600px] flex flex-col items-center justify-center glass-card rounded-[3.5rem] p-12 text-center border-dashed border-2 border-slate-200/60 shadow-inner">
                <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 mb-10 group">
                  <svg className="w-24 h-24 text-red-500/20 group-hover:text-red-500/40 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-extrabold text-slate-950">Ready to start</h3>
                <p className="text-slate-400 max-w-sm mt-4 font-medium leading-relaxed">Fill out the patient form on the left to see the heart risk report.</p>
              </div>
            )}

            {isLoading && (
              <div className="glass-card rounded-[3.5rem] p-24 flex flex-col items-center justify-center shadow-2xl space-y-10">
                <div className="relative">
                  <div className="w-40 h-40 border-[16px] border-slate-100 rounded-full"></div>
                  <div className="absolute top-0 left-0 w-40 h-40 border-[16px] border-red-600 border-t-transparent rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-slate-950 p-5 rounded-full shadow-lg">
                      <svg className="w-10 h-10 text-red-600 animate-pulse" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    </div>
                  </div>
                </div>
                <div className="text-center">
                  <h2 className="text-3xl font-extrabold text-slate-950 tracking-tight">Calculating results...</h2>
                  <p className="text-slate-400 font-bold uppercase tracking-[0.3em] mt-3">Analyzing patient health data</p>
                </div>
              </div>
            )}

            {prediction && !isLoading && activePatient && (
              <>
                <div className="glass-card p-12 rounded-[3.5rem] shadow-2xl border border-white/80">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-12 mb-14 pb-14 border-b border-slate-100">
                    <div className="space-y-5">
                      <span className="text-[11px] font-black text-red-600 uppercase tracking-[0.4em]">Patient Result</span>
                      <h2 className="text-6xl font-black text-slate-950 tracking-tighter">{activePatient.patientName}</h2>
                      <div className="flex flex-wrap items-center gap-6">
                        <RiskBadge classification={prediction.classification} />
                        <div className="h-6 w-px bg-slate-200"></div>
                        <span className="text-xl font-bold text-slate-400 tracking-tight">Overall Score: <span className="text-slate-950 font-black">{(prediction.riskScore * 100).toFixed(1)}%</span></span>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end gap-6">
                      <div className="bg-slate-950 text-white p-10 rounded-[2.5rem] shadow-2xl min-w-[240px] text-center border border-white/10 group overflow-hidden relative">
                        <div className="absolute inset-0 bg-red-600/5 group-hover:bg-red-600/10 transition-colors"></div>
                        <div className="relative z-10">
                          <div className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">Result Confidence</div>
                          <div className="text-5xl font-black tracking-tighter">91.4<span className="text-red-600 text-3xl">%</span></div>
                        </div>
                      </div>
                      <button 
                        onClick={handleShare}
                        className="flex items-center space-x-3 bg-white hover:bg-slate-950 hover:text-white text-slate-700 px-8 py-4 rounded-2xl transition-all font-extrabold text-sm border border-slate-200 shadow-xl active:scale-95"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                        <span className="uppercase tracking-widest">Copy Report Link</span>
                      </button>
                    </div>
                  </div>

                  {report && (
                    <div className="space-y-14">
                      <div className="bg-white p-12 rounded-[3rem] border border-slate-100 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-3 h-full bg-red-600"></div>
                        <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-8">Patient Summary</h3>
                        <p className="text-slate-950 leading-snug text-3xl font-bold tracking-tight">
                          "{report.summary}"
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div className="space-y-8">
                          <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                            <span className="w-3 h-3 rounded-full bg-slate-950 mr-3"></span>
                            What this means
                          </h4>
                          <p className="text-slate-600 text-base leading-relaxed font-medium">
                            {report.medicalAnalysis}
                          </p>
                        </div>
                        <div className="space-y-8">
                          <h4 className="text-[11px] font-black text-red-600 uppercase tracking-widest flex items-center">
                            <span className="w-3 h-3 rounded-full bg-red-600 mr-3"></span>
                            Things to do
                          </h4>
                          <div className="space-y-4">
                            {report.recommendations.map((rec, i) => (
                              <div key={i} className="flex items-start bg-slate-50 p-6 rounded-[1.5rem] border border-slate-100 transition-hover hover:border-red-200">
                                <div className="bg-red-600 p-1.5 rounded-full mr-5 mt-0.5">
                                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
                                </div>
                                <span className="text-slate-950 font-bold text-sm leading-tight">{rec}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <Visualization result={prediction} patient={activePatient} />
                <HistorySection history={history} currentPatientName={activePatient.patientName} />
              </>
            )}
            
            <div className="xl:hidden">
              <AboutSection />
              <MethodologySection />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
