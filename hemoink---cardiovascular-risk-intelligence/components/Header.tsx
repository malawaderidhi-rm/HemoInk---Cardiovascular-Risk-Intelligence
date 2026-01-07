
import React from 'react';

const Header: React.FC = () => {
  const scrollToId = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-[60] bg-white/70 backdrop-blur-xl border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-red-600 to-slate-900 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="relative bg-white p-2.5 rounded-xl shadow-sm border border-slate-100">
              <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold text-slate-950 tracking-tight leading-none">HemoInk</span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">My Heart Risk Project</span>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center space-x-10">
          <a 
            href="#about" 
            onClick={(e) => scrollToId(e, 'about')}
            className="text-slate-600 hover:text-red-600 font-bold text-xs transition-all uppercase tracking-widest"
          >
            About Project
          </a>
          <a 
            href="#methodology" 
            onClick={(e) => scrollToId(e, 'methodology')}
            className="text-slate-600 hover:text-red-600 font-bold text-xs transition-all uppercase tracking-widest"
          >
            How it works
          </a>
          <div className="h-4 w-px bg-slate-200"></div>
          <button className="bg-slate-950 text-white px-6 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-800 hover:shadow-xl transition-all active:scale-95 border border-white/10">
            System Online
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
