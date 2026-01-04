import React, { useState, useMemo } from 'react';
import { Bundle } from '../types';
import { Check, Clock, Users, ChevronDown, ChevronUp, Zap, Rocket, TrendingUp, ShieldCheck, Activity, Loader2, Star, Tag, ArrowRight, Code, BarChart3, Fingerprint, Network, Database, Info, Target, ShieldAlert, Cpu } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

interface BundleCardProps {
  bundle: Bundle;
  isSelected?: boolean;
  onToggleSelect?: () => void;
  onAddToCart?: () => void;
}

const BundleCard: React.FC<BundleCardProps> = ({ bundle, isSelected, onToggleSelect, onAddToCart }) => {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'scope' | 'team' | 'settlement' | 'metrics'>('scope');
  const [isInitializing, setIsInitializing] = useState(false);
  const [showReviews, setShowReviews] = useState(false);

  const sparklineData = useMemo(() => [
    { value: 10 + Math.random() * 20 }, 
    { value: 25 + Math.random() * 20 }, 
    { value: 18 + Math.random() * 20 }, 
    { value: 45 + Math.random() * 20 }, 
    { value: 38 + Math.random() * 20 }, 
    { value: 60 + Math.random() * 20 }
  ], []);

  const handleInitialize = async () => {
    if (isInitializing) return;
    setIsInitializing(true);
    await new Promise(resolve => setTimeout(resolve, 1800));
    if (onAddToCart) onAddToCart();
    setIsInitializing(false);
  };

  return (
    <div className={`bg-[#020617] border-2 rounded-[3.5rem] overflow-hidden transition-all duration-700 ease-expo group flex flex-col h-full relative transform-gpu ${isSelected ? 'border-decensat ring-[16px] ring-decensat/5 shadow-[0_0_100px_rgba(163,230,53,0.25)]' : 'border-white/5 hover:border-decensat/40 hover:-translate-y-2 hover:shadow-2xl'}`}>
      
      <button 
        onClick={onToggleSelect}
        className={`absolute top-8 left-8 z-30 w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all duration-500 ${isSelected ? 'bg-decensat border-decensat text-black scale-110 shadow-glow-md' : 'bg-black/40 backdrop-blur-md border-white/10 text-transparent hover:border-decensat hover:text-decensat'}`}
      >
        <Target size={24} strokeWidth={4} className={isSelected ? 'animate-pulse' : ''} />
      </button>

      <div className="relative h-80 lg:h-96 overflow-hidden border-b border-white/5">
        {isInitializing && (
          <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300 flex items-center justify-center">
             <div className="flex flex-col items-center gap-6">
                <div className="relative">
                   <div className="w-20 h-20 rounded-full border-4 border-decensat/20 border-t-decensat animate-spin" />
                   <div className="absolute inset-0 flex items-center justify-center text-decensat">
                      <Activity size={28} className="animate-pulse" />
                   </div>
                </div>
                <div className="text-[9px] font-black text-decensat uppercase tracking-[0.6em] animate-pulse">Establishing_Node_Handshake</div>
             </div>
          </div>
        )}

        <img 
          src={bundle.heroImage} 
          alt={bundle.name} 
          className={`w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110 ${isInitializing ? 'opacity-20 blur-md' : 'opacity-40 group-hover:opacity-60'}`}
        />
        
        <div className="absolute top-8 right-8 z-20">
          <div className="bg-slate-950/90 backdrop-blur-md text-[10px] font-black tracking-[0.3em] px-5 py-2.5 rounded-xl text-white border border-white/10 font-mono shadow-2xl flex items-center gap-3">
            <Cpu size={14} className="text-decensat" />
            NODE_{bundle.tier.toUpperCase().replace(' ', '_')}
          </div>
        </div>

        <div className="absolute bottom-10 left-12 z-20 pr-12">
          <div className="inline-flex items-center gap-4 px-4 py-2 rounded-full bg-decensat/10 text-decensat text-[10px] font-black uppercase tracking-[0.4em] mb-4 border border-decensat/20 backdrop-blur-md">
            <Zap size={14} className="animate-pulse" /> JUICE_SYNC_v4
          </div>
          <h3 className="text-4xl lg:text-5xl font-black text-white leading-none tracking-tighter mb-2 uppercase italic transition-all duration-700 group-hover:not-italic">{bundle.name}</h3>
          <p className="text-[12px] font-black text-slate-400 uppercase tracking-tight max-w-[280px] line-clamp-1">
            {bundle.shortSummary}
          </p>
        </div>
      </div>

      <div className="bg-black/60 border-b border-white/5 px-10 py-6 flex items-center justify-between gap-6 backdrop-blur-md">
         <div className="flex items-center gap-3">
            <ShieldCheck size={16} className="text-decensat" />
            <div className="flex flex-col">
               <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest">SLA_VERIFIED</span>
               <span className="text-[10px] font-black text-white font-mono">{bundle.sla}</span>
            </div>
         </div>
         <div className="w-px h-6 bg-white/10" />
         <div className="flex items-center gap-3">
            <Activity size={16} className="text-blue-500" />
            <div className="flex flex-col">
               <span className="text-[7px] font-black text-slate-500 uppercase tracking-widest">SYNC_STABILITY</span>
               <span className="text-[10px] font-black text-white font-mono">99.98%</span>
            </div>
         </div>
      </div>

      <div className="p-10 lg:p-12 flex-grow flex flex-col">
        <div className="mb-10 flex items-end justify-between border-b border-white/5 pb-8">
          <div>
            <div className="text-[9px] text-slate-500 font-black uppercase tracking-[0.4em] mb-3">Settlement Draw</div>
            <div className="flex items-baseline gap-4">
              <span className="text-6xl font-black text-white tracking-tighter font-mono">{bundle.prices[0].formatted}</span>
              <span className="text-[10px] text-slate-600 font-black uppercase tracking-widest">{bundle.prices[0].billingType === 'recurring' ? 'monthly' : 'flat'}</span>
            </div>
          </div>
          <div className="h-12 w-24 mb-1">
             <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={sparklineData}>
                   <Area type="monotone" dataKey="value" stroke="#a3e635" fill="#a3e635" fillOpacity={0.1} strokeWidth={3} />
                </AreaChart>
             </ResponsiveContainer>
          </div>
        </div>

        <div className="flex gap-8 border-b border-white/5 mb-8 text-[10px] font-black uppercase tracking-[0.3em] overflow-x-auto pb-4 no-scrollbar">
          {[
            { id: 'scope', label: 'Tech Stack' },
            { id: 'metrics', label: 'Performance' },
            { id: 'settlement', label: 'Rails' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setExpanded(true); }}
              className={`pb-3 transition-all border-b-2 -mb-[18px] ${activeTab === tab.id ? 'text-decensat border-decensat' : 'text-slate-600 border-transparent hover:text-slate-400'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={`transition-all duration-700 ease-expo overflow-hidden ${expanded ? 'max-h-[800px] opacity-100' : 'max-h-24 opacity-40'}`}>
          {activeTab === 'scope' && (
            <div className="space-y-6 animate-in fade-in duration-500">
               <p className="text-sm font-bold text-slate-400 leading-relaxed uppercase tracking-tight italic border-l-2 border-decensat/30 pl-6 mb-6">{bundle.description}</p>
               <div className="grid gap-3">
                 {bundle.deliverables.slice(0, 3).map((d, i) => (
                   <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-decensat/20 transition-all">
                     <Check size={16} className="text-decensat shrink-0" strokeWidth={4} />
                     <span className="text-[11px] font-black text-slate-200 uppercase tracking-widest">{d}</span>
                   </div>
                 ))}
               </div>
            </div>
          )}
          {activeTab === 'metrics' && (
             <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-500">
               <div className="p-6 bg-black border border-white/5 rounded-3xl flex flex-col gap-2">
                 <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Efficiency</span>
                 <span className="text-3xl font-black font-mono text-decensat">9.4/10</span>
               </div>
               <div className="p-6 bg-black border border-white/5 rounded-3xl flex flex-col gap-2">
                 <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Success Prob.</span>
                 <span className="text-3xl font-black font-mono text-white">99.2%</span>
               </div>
               <div className="col-span-2 p-6 bg-white/5 rounded-3xl border border-white/5">
                 <div className="flex items-center gap-3 mb-2">
                   <TrendingUp size={14} className="text-blue-500" />
                   <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Projected ROI_STRETCH</span>
                 </div>
                 <div className="text-xl font-black text-white uppercase tracking-tighter italic">+18.4% Efficiency Boost Target</div>
               </div>
             </div>
          )}
          {activeTab === 'settlement' && (
             <div className="space-y-4 animate-in fade-in duration-500">
                <div className="p-6 bg-black border border-white/10 rounded-[2rem] flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <Network size={20} className="text-decensat" />
                      <span className="text-[10px] font-black text-white uppercase tracking-widest">Base Rail_v4</span>
                   </div>
                   <span className="text-[10px] font-mono text-slate-500 font-black">L2_COMPLIANT</span>
                </div>
                <button className="w-full py-4 bg-white/5 border border-white/5 rounded-2xl text-[9px] font-black text-slate-500 uppercase tracking-widest hover:text-white hover:border-decensat/30 transition-all flex items-center justify-center gap-3">
                  <Code size={14} /> VIEW_MANIFEST
                </button>
             </div>
          )}
        </div>

        <div className="mt-auto pt-10 flex gap-4">
           <button 
            onClick={() => setExpanded(!expanded)}
            className="px-6 py-4 bg-white/5 hover:bg-white/10 text-slate-400 rounded-2xl text-[9px] font-black uppercase tracking-widest transition-all border border-white/10"
           >
             {expanded ? 'LESS' : 'DETAILS'}
           </button>
           <button 
            onClick={handleInitialize}
            disabled={isInitializing}
            className={`flex-1 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-4 group/btn ${isInitializing ? 'bg-slate-800 text-slate-600' : 'bg-decensat text-black hover:bg-white active:scale-95 shadow-lg'}`}
           >
             {isInitializing ? (
               <>SYNCING... <Loader2 size={16} className="animate-spin" /></>
             ) : (
               <>DEPLOY <Rocket size={16} className="group-hover/btn:-translate-y-0.5 transition-transform" /></>
             )}
           </button>
        </div>
      </div>
    </div>
  );
};

export default BundleCard;