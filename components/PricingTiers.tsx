
import React, { useState, useRef } from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck, RefreshCcw, Cpu, Zap, Activity, ChevronUp, ChevronDown } from 'lucide-react';

interface PricingCardProps {
  tier: any;
  color: string;
}

const PricingCard: React.FC<PricingCardProps> = ({ tier, color }) => {
  const [activeTab, setActiveTab] = useState<'protocol' | 'intel'>('protocol');

  const intelVectors = [
    { label: "Performance Lead", desc: "1x Senior Node" },
    { label: "Velocity Cluster", desc: "2x Eng Nodes" }
  ];

  if (!tier) return null;

  return (
    <div className={`group bg-zinc-950 border-[2px] border-white/5 rounded-[2.5rem] p-6 lg:p-10 flex flex-col transition-all duration-500 hover:border-decensat hover:shadow-[0_32px_64px_-16px_rgba(163,230,53,0.2)] min-h-[520px] lg:min-h-[620px] relative overflow-hidden transform-gpu h-full`}>
      <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:scale-125 transition-transform duration-1000 pointer-events-none">
        <Cpu size={180} className="text-white" />
      </div>

      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className={`${color} text-white border border-white/10 px-4 py-1.5 rounded-lg text-center font-black text-[8px] uppercase tracking-[0.3em] shadow-sm group-hover:scale-105 transition-transform`}>
          {tier.tier}
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-black tracking-tighter text-white font-mono">${tier.price?.toLocaleString()}</span>
          <span className="text-slate-500 text-[8px] font-black uppercase tracking-widest opacity-50">Base</span>
        </div>
      </div>
      
      <h3 className="text-2xl font-black text-white mb-3 tracking-tighter leading-tight group-hover:text-decensat transition-colors uppercase relative z-10">{tier.name}</h3>
      <p className="text-slate-400 text-sm font-bold leading-relaxed mb-6 min-h-[40px] line-clamp-2 relative z-10">{tier.summary}</p>
      
      <div className="flex gap-6 mb-8 border-b border-white/5 shrink-0 relative z-10">
        <button 
          onClick={() => setActiveTab('protocol')}
          className={`pb-3 text-[9px] font-black uppercase tracking-[0.2em] transition-all border-b-2 -mb-[1px] ${activeTab === 'protocol' ? 'text-white border-white' : 'text-slate-500 border-transparent hover:text-slate-400'}`}
        >
          Protocol
        </button>
        <button 
          onClick={() => setActiveTab('intel')}
          className={`pb-3 text-[9px] font-black uppercase tracking-[0.2em] transition-all border-b-2 -mb-[1px] ${activeTab === 'intel' ? 'text-decensat border-decensat' : 'text-slate-500 border-transparent hover:text-slate-400'}`}
        >
          Intelligence
        </button>
      </div>

      <div className="flex-1 overflow-hidden relative z-10">
        {activeTab === 'protocol' ? (
          <div className="space-y-4 animate-in fade-in duration-300">
            {tier.features?.slice(0, 5).map((f: string, i: number) => (
              <div key={i} className="flex items-center gap-3 text-white group/item">
                <CheckCircle2 size={16} className="text-decensat shrink-0 group-hover/item:scale-110 transition-transform" strokeWidth={3} />
                <span className="text-[11px] font-extrabold tracking-tight uppercase leading-tight text-slate-300">{f}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="p-4 bg-black/60 rounded-2xl border border-white/5">
              <div className="space-y-2">
                {intelVectors.map((alt, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-zinc-900/50 border border-white/10 rounded-xl hover:border-decensat transition-all group/alt">
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{alt.label}</span>
                    <RefreshCcw size={12} className="text-slate-400 group-hover/alt:rotate-180 transition-transform duration-700" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-auto space-y-4 pt-8 relative z-10">
        <div className="bg-slate-900/40 rounded-xl p-3 border border-white/5 flex items-center justify-between group/audit transition-all">
          <div className="flex items-center gap-3">
             <ShieldCheck size={18} className="text-decensat group-hover:animate-pulse" />
             <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-500">443_SECURE_LOCKED</span>
          </div>
          <Zap size={12} className="text-slate-700" />
        </div>

        <button className="w-full py-5 bg-decensat text-black rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] hover:bg-white transition-all duration-500 flex items-center justify-center gap-3 shadow-xl active:scale-95 group">
          INITIALIZE_DRAW <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
        </button>
      </div>
    </div>
  );
};

interface PricingTiersProps {
  title: string;
  subtitle: string;
  data: any[];
  icon: React.ReactNode;
  color: string;
  accentBorder: string;
}

const PricingTiers: React.FC<PricingTiersProps> = ({ 
  title, 
  subtitle, 
  data = [], 
  icon, 
  color, 
  accentBorder 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const showArrows = data.length > 3;

  const scroll = (direction: 'up' | 'down') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        top: direction === 'up' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-12 lg:py-24 px-6 lg:px-12 bg-[#020617] text-white transition-colors duration-500 min-h-fit flex flex-col justify-center relative">
      <div className="max-w-7xl mx-auto w-full relative">
        <div className={`mb-12 flex flex-col md:flex-row md:items-center justify-between gap-10 border-l-[8px] ${accentBorder} pl-8 animate-in slide-in-from-left duration-700`}>
          <div className="flex items-center gap-8">
            <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-xl shrink-0 group">
               <div className="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700 text-decensat">
                  {icon}
               </div>
            </div>
            <div>
              <h3 className="text-3xl lg:text-5xl font-black text-white tracking-tighter uppercase leading-none mb-2">{title}</h3>
              <p className="text-slate-500 font-bold uppercase text-[9px] tracking-[0.4em] leading-relaxed">{subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
             <div className="hidden md:flex items-center gap-4 text-[9px] font-mono font-black text-slate-500 uppercase tracking-widest opacity-40">
                <Activity size={14} /> CLUSTER_SYNC_STABLE
             </div>
             
             {showArrows && (
                <div className="flex gap-3">
                   <button 
                      onClick={() => scroll('up')}
                      className="p-3 bg-white/5 border border-white/10 text-slate-500 hover:text-decensat hover:border-decensat rounded-xl transition-all shadow-xl active:scale-90"
                      aria-label="Scroll Up"
                   >
                      <ChevronUp size={24} strokeWidth={3} />
                   </button>
                   <button 
                      onClick={() => scroll('down')}
                      className="p-3 bg-white/5 border border-white/10 text-slate-500 hover:text-decensat hover:border-decensat rounded-xl transition-all shadow-xl active:scale-90"
                      aria-label="Scroll Down"
                   >
                      <ChevronDown size={24} strokeWidth={3} />
                   </button>
                </div>
             )}
          </div>
        </div>

        <div 
          ref={scrollRef}
          className={`grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-10 transition-all duration-500 ${showArrows ? 'max-h-[850px] overflow-y-auto no-scrollbar scroll-smooth pr-2' : ''}`}
        >
          {data && data.length > 0 ? (
            data.map(tier => (
              <PricingCard key={tier.id} tier={tier} color={color} />
            ))
          ) : (
            <div className="col-span-full py-24 text-center border-2 border-dashed border-white/5 rounded-[3rem] bg-zinc-900/20">
               <span className="text-slate-700 font-black uppercase text-xs tracking-[0.4em]">Awaiting cluster synchronization...</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PricingTiers;
