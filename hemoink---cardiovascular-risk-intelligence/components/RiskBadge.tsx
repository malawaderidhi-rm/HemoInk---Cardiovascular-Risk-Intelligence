
import React from 'react';

interface RiskBadgeProps {
  classification: string;
}

const RiskBadge: React.FC<RiskBadgeProps> = ({ classification }) => {
  const getStyles = () => {
    switch (classification) {
      case 'Very High': return 'bg-red-600 text-white shadow-lg shadow-red-200';
      case 'High': return 'bg-red-400 text-white';
      case 'Moderate': return 'bg-slate-950 text-white border border-white/10';
      case 'Low': return 'bg-slate-100 text-slate-950 border border-slate-200';
      default: return 'bg-slate-500 text-white';
    }
  };

  return (
    <span className={`px-6 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.25em] ${getStyles()} transition-all`}>
      {classification} Risk Matrix
    </span>
  );
};

export default RiskBadge;
