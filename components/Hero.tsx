import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { UI_TEXTURES } from '../assets/images/registry';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[85vh] lg:min-h-screen flex flex-col justify-center overflow-hidden bg-slate-50 dark:bg-black py-24 lg:py-32 transition-colors duration-500 transform-gpu">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] dark:opacity-[0.15]" />
        <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.08] mix-blend-overlay lg:mix-blend-normal">
          <img src={UI_TEXTURES.TECH_GRID_BG} alt="Network grid." className="w-full h-full object-cover grayscale" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-decensat/5 rounded-full blur-[180px] animate-pulse" />
        <div className="absolute bottom-[-20%] left-0 w-full h-[70vh] opacity-[0.1] dark:opacity-[0.12] transform-gpu"
          style={{
            backgroundImage: 'linear-gradient(to right, #a3e635 1px, transparent 1px), linear-gradient(to bottom, #a3e635 1px, transparent 1px)',
            backgroundSize: '100px 100px', transform: 'perspective(1500px) rotateX(75deg) scale(3)', transformOrigin: 'bottom'
          }}
        />
      </div>

      <div className="mx-auto max-w-[1920px] px-6 sm:px-12 lg:px-24 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-4 px-6 py-2.5 rounded-full bg-slate-200/50 dark:bg-white/5 border border-slate-300 dark:border-white/10 backdrop-blur-3xl mb-12 shadow-2xl animate-in fade-in duration-1000">
            <div className="relative">
              <div className="w-2.5 h-2.5 rounded-full bg-decensat animate-ping absolute inset-0" />
              <div className="w-2.5 h-2.5 rounded-full bg-decensat relative shadow-glow-sm" />
            </div>
            <span className="text-[10px] sm:text-[11px] font-black text-slate-900 dark:text-white uppercase tracking-[0.5em] font-mono">System_Protocol: Synchronized</span>
          </div>
          <div className="max-w-7xl mb-16 lg:mb-24 animate-in fade-in slide-in-from-bottom-6 duration-1000">
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black tracking-tighter text-slate-900 dark:text-white leading-[0.85] uppercase break-words">
              From MVP to <br className="hidden md:block" />
              <span className="text-decensat relative inline-block group">Enterprise
                <span className="absolute -bottom-3 left-0 w-full h-1.5 bg-decensat scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left ease-expo shadow-glow-sm" />
              </span>
              <span className="italic font-extralight text-slate-400 dark:text-slate-600 ml-4 hidden xs:inline">Scale</span>
            </h1>
            <div className="mt-10 lg:mt-16 flex flex-col items-center gap-10">
              <p className="text-xl md:text-2xl lg:text-4xl leading-tight text-slate-700 dark:text-slate-300 font-bold tracking-tight max-w-5xl px-4 uppercase">
                Decensat unifies product design, engineering, and launch strategy into a <span className="text-slate-900 dark:text-white border-b-[6px] border-decensat shadow-glow-sm">single execution system.</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Hero;
