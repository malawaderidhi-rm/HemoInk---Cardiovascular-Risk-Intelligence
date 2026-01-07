
import React from 'react';
import { PatientData, Gender } from '../types';

interface PatientFormProps {
  onSubmit: (data: PatientData) => void;
  isLoading: boolean;
}

const PatientForm: React.FC<PatientFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = React.useState<PatientData>({
    patientName: 'Clinical Specimen',
    age: 45,
    gender: Gender.MALE,
    systolicBP: 120,
    diastolicBP: 80,
    cholesterolTotal: 190,
    cholesterolHDL: 50,
    cholesterolLDL: 110,
    bmi: 24.5,
    isSmoker: false,
    hasDiabetes: false,
    restingHeartRate: 72,
    exercisePerWeek: 3
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: type === 'number' ? parseFloat(value as string) : val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClasses = "w-full bg-white border border-slate-200/80 rounded-[1.25rem] focus:ring-4 focus:ring-red-600/5 focus:border-red-600 transition-all p-4 text-slate-950 font-bold outline-none shadow-sm placeholder-slate-300 text-sm";
  const labelClasses = "block text-[11px] font-black text-slate-400 mb-2 uppercase tracking-[0.2em]";

  return (
    <form onSubmit={handleSubmit} className="glass-card p-10 rounded-[3rem] shadow-2xl space-y-10 border border-white/60">
      <div className="space-y-8">
        {/* Profile */}
        <div className="relative group">
          <label className={labelClasses}>Full Name</label>
          <div className="relative">
            <input 
              type="text" 
              name="patientName" 
              placeholder="Patient Identity"
              value={formData.patientName} 
              onChange={handleChange}
              className={inputClasses}
              required
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-red-600/30">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className={labelClasses}>Current Age</label>
            <input 
              type="number" name="age" value={formData.age} onChange={handleChange}
              className={inputClasses}
              required
            />
          </div>
          <div>
            <label className={labelClasses}>Gender</label>
            <select 
              name="gender" value={formData.gender} onChange={handleChange}
              className={inputClasses}
            >
              <option value={Gender.MALE}>Male</option>
              <option value={Gender.FEMALE}>Female</option>
              <option value={Gender.OTHER}>Other</option>
            </select>
          </div>
        </div>

        {/* Vitals */}
        <div className="pt-8 border-t border-slate-100 grid grid-cols-2 gap-6">
          <div className="col-span-2">
            <span className="text-[10px] font-black text-red-600 uppercase tracking-[0.4em] block mb-2">Medical Stats</span>
          </div>
          <div>
            <label className={labelClasses}>Blood Pressure (High)</label>
            <input type="number" name="systolicBP" value={formData.systolicBP} onChange={handleChange} className={inputClasses} />
          </div>
          <div>
            <label className={labelClasses}>Blood Pressure (Low)</label>
            <input type="number" name="diastolicBP" value={formData.diastolicBP} onChange={handleChange} className={inputClasses} />
          </div>
          <div>
            <label className={labelClasses}>LDL Cholesterol</label>
            <input type="number" name="cholesterolLDL" value={formData.cholesterolLDL} onChange={handleChange} className={inputClasses} />
          </div>
          <div>
            <label className={labelClasses}>BMI Index</label>
            <input type="number" step="0.1" name="bmi" value={formData.bmi} onChange={handleChange} className={inputClasses} />
          </div>
        </div>

        {/* Risk Multipliers */}
        <div className="grid grid-cols-1 gap-4 pt-4">
          <label className="flex items-center group cursor-pointer p-5 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] hover:bg-slate-50 transition-all">
            <div className="relative flex items-center">
              <input 
                type="checkbox" name="isSmoker" checked={formData.isSmoker} onChange={handleChange}
                className="w-6 h-6 appearance-none border-2 border-slate-300 rounded-[0.75rem] checked:bg-red-600 checked:border-red-600 transition-all cursor-pointer"
              />
              {formData.isSmoker && <svg className="w-4 h-4 text-white absolute left-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>}
            </div>
            <span className="ml-5 text-sm font-bold text-slate-800 tracking-tight uppercase">Regular Smoker?</span>
          </label>
          <label className="flex items-center group cursor-pointer p-5 bg-slate-50/50 border border-slate-100 rounded-[1.5rem] hover:bg-slate-50 transition-all">
            <div className="relative flex items-center">
              <input 
                type="checkbox" name="hasDiabetes" checked={formData.hasDiabetes} onChange={handleChange}
                className="w-6 h-6 appearance-none border-2 border-slate-300 rounded-[0.75rem] checked:bg-slate-950 checked:border-slate-950 transition-all cursor-pointer"
              />
              {formData.hasDiabetes && <svg className="w-4 h-4 text-white absolute left-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>}
            </div>
            <span className="ml-5 text-sm font-bold text-slate-800 tracking-tight uppercase">Diabetes Patient?</span>
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-5 rounded-[1.5rem] text-white font-black text-sm uppercase tracking-[0.3em] shadow-2xl transition-all relative overflow-hidden group ${
          isLoading ? 'bg-slate-300' : 'bg-slate-950 hover:shadow-red-600/10'
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <span className="relative flex items-center justify-center space-x-3">
          {isLoading ? (
            <>
              <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Calculating...</span>
            </>
          ) : 'Check Heart Risk'}
        </span>
      </button>
    </form>
  );
};

export default PatientForm;
