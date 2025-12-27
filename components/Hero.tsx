
import React from 'react';
import { useApp } from '../App';

const Hero: React.FC = () => {
  const { settings } = useApp();
  
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 relative pt-20">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      
      <div className="max-w-4xl w-full text-center space-y-8 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4 animate-in fade-in slide-in-from-bottom-2">
          <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></span>
          Available for new projects
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white">
          {settings.heroTitle}
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-medium">
          {settings.heroSubtitle}
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-6">
          <button className="btn-primary px-10 py-5 rounded-full font-bold text-lg shadow-[0_0_40px_rgba(255,255,255,0.1)]">
            Explore Work
          </button>
          <button className="px-10 py-5 rounded-full border border-white/10 bg-white/5 font-bold text-lg hover:bg-white/10 transition-all">
            Get a Quote
          </button>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20">
        <div className="w-px h-16 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
