
import React, { useState, useRef, useEffect } from 'react';
import { AI_OPTIMIZATION_NODES } from '../constants';
import { AiSolution } from '../types';
import { 
  MessageSquare, Zap, Globe, ArrowRight, Brain, Phone, 
  Cpu, Calendar, Settings, Search, Hammer, Rocket, 
  ChevronUp, ChevronDown, ShieldCheck, CheckCircle2,
  Activity, Terminal
} from 'lucide-react';

const IconMap = {
  MessageSquare,
  Zap,
  Globe,
  Brain,
  Phone,
};

const AiNodeCard: React.FC<{ item: AiSolution }> = ({ item }) => {
  const Icon = IconMap[item.iconName as keyof typeof IconMap] || Zap;
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };
  
  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full bg-zinc-950 border-[3px] border-white/5 rounded-[3.5rem] p-10 lg:p-12 flex flex-col transition-all duration-700 hover:border-decensat/40 hover:shadow-[0_40px_80px_-20px_rgba(163,230,53,0.15)] group min-h-[600px] transform-gpu relative overflow-hidden h-full"
    >
      <div 
        className="absolute top-0 right-0 p-12 transition-all duration-1000 ease-out pointer-events-none transform-gpu opacity-[0.03] group-hover:opacity-10 group-hover:text-decensat"
        style={{
          transform: `translate(${mousePos.x * -120}px, ${mousePos.y * -120}px) scale(1.2) rotate(${mousePos.x * 15}deg)`,
        }}
      >
        <Icon size={240} strokeWidth={1} />
      </div>

      <div className="bg-decensat/10 border border-decensat/20 text-decensat px-6 py-2 rounded-xl text-center font-black text-[9px] uppercase tracking-[0.3em] mb-10 w-fit shadow-sm group-hover:bg-decensat group-hover:text-black transition-all duration-500 relative z-10">
        {item.headline}
      </div>
      
      <div className="flex items-center gap-6 mb-8 relative z-10">
        <div className="w-20 h-20 bg-white/5 rounded-[2.2rem] flex items-center justify-center text-decensat border-2 border-white/10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-xl">
          <Icon size={36} strokeWidth={2.5} />
        </div>
        <h3 className="text-3xl font-black text-white tracking-tighter leading-none group-hover:text-decensat transition-colors uppercase">
          {item.title}
        </h3>
      </div>

      <p className="text-slate-400 text-lg font-bold leading-relaxed mb-10 min-h-[80px] relative z-10 line-clamp-3">
        {item.subHeadline}
      </p>

      <div className="flex-grow space-y-4 mb-10 relative z-10">
        <div className="flex items-center gap-4 text-white">
          <CheckCircle2 size={18} className="text-decensat shrink-0" strokeWidth={3} />
          <span className="text-sm font-black tracking-tight">{item.solution}</span>
        </div>
        {item.problem.map((p, i) => (
          <div key={i} className="flex items-center gap-4 text-slate-500 opacity-60 group-hover:opacity-100 transition-opacity">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-decensat transition-colors shrink-0" />
            <span className="text-[12px] font-bold tracking-tight uppercase">{p}</span>
          </div>
        ))}
      </div>

      <div className="pt-8 border-t border-white/5 mt-auto flex items-center justify-between relative z-10">
        <div className="flex gap-2">
          {item.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-[8px] font-black text-slate-600 uppercase tracking-widest bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 group-hover:border-decensat/20 transition-all">
              #{tag}
            </span>
          ))}
        </div>
        <button className="px-6 py-3.5 bg-white/5 border border-white/10 text-white rounded-xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-decensat hover:text-black transition-all flex items-center gap-3 active:scale-95 shadow-xl">
          DEPLOY <ArrowRight size={14} strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};

const AiSolutionsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const showArrows = AI_OPTIMIZATION_NODES.length > 3;

  const scroll = (direction: 'up' | 'down') => {
    if (scrollRef.current) {
      const { scrollTop, clientHeight } = scrollRef.current;
      const scrollAmount = clientHeight * 0.7;
      scrollRef.current.scrollTo({
        top: direction === 'up' ? scrollTop - scrollAmount : scrollTop + scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="ai-optimization" className="py-12 lg:py-24 px-6 lg:px-12 bg-[#020617] border-t border-white/5 relative">
      <div className="max-w-[1920px] mx-auto w-full">
        
        {/* Standardized Header with North & South Controls */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-10 border-l-[8px] border-decensat pl-8 animate-in slide-in-from-left duration-700">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-xl shrink-0 group">
                 <div className="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700 text-decensat">
                    <Brain size={32} />
                 </div>
              </div>
              <div className="px-4 py-1.5 rounded-full bg-slate-900 text-decensat font-mono text-[9px] font-black uppercase tracking-[0.4em] shadow-2xl flex items-center gap-2">
                 <Activity size={12} className="animate-pulse" /> CLUSTER_SYNC_ACTIVE
              </div>
            </div>
            <h2 className="text-4xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-none mb-4">
              AI Automation <span className="text-decensat italic">Bundles</span>
            </h2>
            <p className="text-lg lg:text-2xl text-slate-400 font-bold uppercase tracking-tight leading-relaxed max-w-2xl">
              Deterministic agentic workflows and cognitive vector synchronization. Scalable automation nodes for institutional growth.
            </p>
          </div>
          
          {/* North & South Directional Arrows (Horizontal style buttons, but icon reflects direction) */}
          {showArrows && (
            <div className="flex gap-4 shrink-0 pb-2">
               <button 
                  onClick={() => scroll('up')} 
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-500 hover:text-decensat hover:border-decensat transition-all active:scale-90 shadow-xl group"
                  aria-label="Scroll Up"
               >
                  <ChevronUp size={28} strokeWidth={3} className="group-hover:-translate-y-1 transition-transform" />
               </button>
               <button 
                  onClick={() => scroll('down')} 
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 text-slate-500 hover:text-decensat hover:border-decensat transition-all active:scale-90 shadow-xl group"
                  aria-label="Scroll Down"
               >
                  <ChevronDown size={28} strokeWidth={3} className="group-hover:translate-y-1 transition-transform" />
               </button>
            </div>
          )}
        </div>

        {/* Vertical Scroll Container */}
        <div 
          ref={scrollRef}
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 transition-all duration-500 ${showArrows ? 'max-h-[850px] overflow-y-auto no-scrollbar scroll-smooth' : ''}`}
        >
          {AI_OPTIMIZATION_NODES.map((item) => (
            <div key={item.id} className="h-full">
              <AiNodeCard item={item} />
            </div>
          ))}
          
          {/* Custom Add-Node Call to Action at the end of the vertical grid */}
          <div className="w-full bg-black/40 border-4 border-dashed border-white/5 rounded-[3.5rem] p-12 flex flex-col items-center justify-center text-center group min-h-[600px] hover:border-decensat/20 transition-all duration-500">
            <div className="w-20 h-20 bg-white/5 rounded-[2.2rem] flex items-center justify-center text-slate-700 mb-8 shadow-xl group-hover:scale-110 group-hover:rotate-12 transition-transform duration-500">
              <Settings size={40} strokeWidth={1.5} />
            </div>
            <h4 className="text-2xl font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Request Custom Node</h4>
            <p className="text-base font-bold text-slate-600 max-w-[280px] mb-10 leading-relaxed uppercase tracking-tighter italic">Configure specialized agentic vectors during audit sequence.</p>
            <button className="px-10 py-5 bg-white/5 border-2 border-white/10 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] text-slate-500 hover:border-decensat hover:text-decensat transition-all shadow-xl active:scale-95">Execute Request</button>
          </div>
        </div>

        {/* Footer Telemetry */}
        <div className="mt-16 flex items-center justify-center gap-6 opacity-30">
           <div className="flex items-center gap-2 text-[9px] font-black text-slate-500 uppercase tracking-[0.5em] font-mono">
              <Terminal size={12} /> END_OF_BUNDLE_REPOSITORY
           </div>
        </div>
      </div>
    </section>
  );
};

export default AiSolutionsSection;
