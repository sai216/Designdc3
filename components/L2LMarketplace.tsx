
import React, { useState, useMemo } from 'react';
import { TrackType, L2LOffering, Discipline, CartItem } from '../types';
import { isOfferingAvailable } from '../services/l2lService';
import { 
  ShoppingBag, Star, Users, Clock, ShieldCheck, 
  ChevronRight, ArrowRight, Zap, Info, Loader2,
  Lock, Globe, Video, Headphones, BarChart3, Database,
  Cpu, Layout
} from 'lucide-react';
import TreasuryTracker from './TreasuryTracker';

interface JuiceNodeMarketplaceProps {
  onAddToCart: (item: CartItem) => void;
}

const PRODUCE_ITEMS: L2LOffering[] = [
  {
    id: 'l2l_1',
    name: 'Web3 Core Sprint',
    type: TrackType.Commerce,
    icon: '🍎',
    tier: 'tier_1',
    durationWeeks: 6,
    price: 15000,
    description: 'A 6-week atomic dev sprint for protocol optimization.',
    team: {
        id: 'team_a',
        name: 'Alpha Node',
        usesFullStack: true,
        projectManager: { id: 'p1', name: 'Marco R.', discipline: Discipline.FullstackDev, age: 28, phase: 5, yearsInternship: 3, yearsNonInternship: 5, commerceCompletions: 4, learningCompletions: 2, image: '', srt: 920 },
        developers: [
            { id: 'p2', name: 'Sara L.', discipline: Discipline.Web3Dev, age: 24, phase: 4, yearsInternship: 2, yearsNonInternship: 3, commerceCompletions: 1, learningCompletions: 0, image: '', srt: 880 },
            { id: 'p3', name: 'David O.', discipline: Discipline.Web3Dev, age: 26, phase: 4, yearsInternship: 2, yearsNonInternship: 3, commerceCompletions: 2, learningCompletions: 0, image: '', srt: 895 }
        ]
    }
  },
  {
    id: 'l2l_2',
    name: 'Smart Contract Mastery',
    type: TrackType.Learning,
    icon: '🍊',
    tier: 'tier_2',
    durationWeeks: 1.5, // 10 days
    price: 999,
    description: '10-day high-intensity cryptographic security course led by elite Juice Node talent.',
    instructor: { id: 'p1', name: 'Marco R.', discipline: Discipline.FullstackDev, age: 28, phase: 5, yearsInternship: 3, yearsNonInternship: 5, commerceCompletions: 4, learningCompletions: 2, image: '', srt: 920 },
    studentCensus: 42,
    avgRating: 4.9
  },
  {
    id: 'l2l_3',
    name: 'Infrastructure Cluster',
    type: TrackType.Commerce,
    icon: '🍍',
    tier: 'tier_2',
    durationWeeks: 12,
    price: 45000,
    description: '12-week complex architecture build for scaling nodes.',
    team: {
        id: 'team_b',
        name: 'Bravo Node',
        usesFullStack: true,
        projectManager: { id: 'p4', name: 'Elena B.', discipline: Discipline.Architect, age: 31, phase: 5, yearsInternship: 4, yearsNonInternship: 6, commerceCompletions: 8, learningCompletions: 5, image: '', srt: 950 },
        developers: [
            { id: 'p5', name: 'Ken J.', discipline: Discipline.Web3Dev, age: 29, phase: 4, yearsInternship: 2, yearsNonInternship: 4, commerceCompletions: 6, learningCompletions: 1, image: '', srt: 910 },
            { id: 'p6', name: 'Yuki S.', discipline: Discipline.FullstackDev, age: 25, phase: 4, yearsInternship: 3, yearsNonInternship: 3, commerceCompletions: 4, learningCompletions: 0, image: '', srt: 890 },
            { id: 'p7', name: 'Tom H.', discipline: Discipline.UiUx, age: 27, phase: 4, yearsInternship: 2, yearsNonInternship: 3, commerceCompletions: 5, learningCompletions: 2, image: '', srt: 905 }
        ]
    }
  },
  {
    id: 'l2l_4',
    name: 'Venture Orchestration Podcast',
    type: TrackType.Learning,
    icon: '🍌',
    tier: 'tier_1',
    durationWeeks: 1,
    price: 299,
    description: '1-week interactive deep-dive into high-fidelity building and reputation routing.',
    instructor: { id: 'p4', name: 'Elena B.', discipline: Discipline.Architect, age: 31, phase: 5, yearsInternship: 4, yearsNonInternship: 6, commerceCompletions: 8, learningCompletions: 5, image: '', srt: 950 },
    studentCensus: 156,
    avgRating: 5.0
  }
];

const JuiceNodeMarketplace: React.FC<JuiceNodeMarketplaceProps> = ({ onAddToCart }) => {
  const [filter, setFilter] = useState<'all' | 'Services' | 'Knowledge'>('all');
  const [isSyncing, setIsSyncing] = useState(false);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return PRODUCE_ITEMS;
    const type = filter === 'Services' ? TrackType.Commerce : TrackType.Learning;
    return PRODUCE_ITEMS.filter(item => item.type === type);
  }, [filter]);

  const handleAdd = async (item: L2LOffering) => {
    const check = isOfferingAvailable(item);
    if (!check.available) {
        alert(`PROTOCOL REJECTION: ${check.reason}`);
        return;
    }
    
    setIsSyncing(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    onAddToCart({
        id: item.id,
        name: item.name,
        price: item.price,
        category: 'Juice Node Asset',
        icon: item.icon
    });
    setIsSyncing(false);
  };

  return (
    <section id="juice-node-marketplace" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-10 bg-slate-50 border-y-2 border-slate-200 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-juice-100/20 rounded-full blur-[160px] -mr-64 -mt-64 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-slate-950 text-white text-[10px] font-black uppercase tracking-[0.3em] mb-8 shadow-2xl">
              <Cpu size={14} className="text-juice-400" />
              <span>DETERMINISTIC REPUTATION NETWORK</span>
            </div>
            <h2 className="text-5xl sm:text-7xl font-black text-slate-950 tracking-tighter leading-[0.9] mb-8">
              Juice Node <span className="text-juice-600">Marketplace</span>
            </h2>
            <p className="text-lg sm:text-2xl text-slate-900 font-black leading-tight border-l-8 border-juice-500 pl-8">
              The premier marketplace for elite technical talent nodes and verified knowledge assets. Precision routing for institutional demand.
            </p>
          </div>
          
          <div className="flex bg-white p-2 rounded-2xl border-2 border-slate-200 shadow-lg">
            {(['all', 'Services', 'Knowledge'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-8 py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  filter === t ? 'bg-slate-950 text-white shadow-xl' : 'text-slate-500 hover:text-slate-950'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item) => {
            const check = isOfferingAvailable(item);
            return (
              <div 
                key={item.id} 
                className={`group bg-white border-2 rounded-[3rem] p-10 flex flex-col transition-all duration-500 relative overflow-hidden ${
                  !check.available ? 'opacity-60 grayscale' : 'hover:border-juice-600 hover:-translate-y-3 hover:shadow-2xl shadow-slate-200/50'
                }`}
              >
                {/* Produce Emoji Glyph */}
                <div className="text-7xl sm:text-8xl mb-8 group-hover:scale-110 transition-transform duration-700 drop-shadow-2xl">
                  {item.icon}
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-4">
                     <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-lg border ${
                       item.type === TrackType.Commerce ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-juice-50 border-juice-200 text-juice-700'
                     }`}>
                       NODE TYPE :: {item.tier.toUpperCase()}
                     </span>
                     {item.avgRating && (
                       <div className="flex items-center gap-1 text-yellow-700 font-black text-xs">
                         <Star size={12} fill="currentColor" /> {item.avgRating}
                       </div>
                     )}
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-950 mb-3 tracking-tight">{item.name}</h3>
                  <p className="text-sm text-slate-700 font-bold leading-relaxed mb-8 line-clamp-2">{item.description}</p>
                  
                  <div className="space-y-4 mb-10 pt-6 border-t border-slate-100">
                    <div className="flex items-center gap-3 text-slate-500">
                      <Clock size={16} />
                      <span className="text-[10px] font-black uppercase tracking-widest">{item.durationWeeks} Weeks Velocity</span>
                    </div>
                    {item.team && (
                      <div className="flex items-center gap-3 text-slate-500">
                        <Users size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">{item.team.developers.length + 1} Node Cluster</span>
                      </div>
                    )}
                    {item.instructor && (
                       <div className="flex items-center gap-3 text-slate-500">
                        <Video size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Lead: {item.instructor.name} (Juice Node Expert)</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-auto">
                   <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-4xl font-black text-slate-950 font-mono tracking-tighter">${item.price.toLocaleString()}</span>
                      <span className="text-[10px] font-black text-slate-400 uppercase">Settlement</span>
                   </div>
                   
                   <button 
                    onClick={() => handleAdd(item)}
                    disabled={!check.available || isSyncing}
                    className={`w-full py-5 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95 ${
                      !check.available 
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
                        : 'bg-slate-950 text-white hover:bg-juice-600 shadow-juice-600/20'
                    }`}
                   >
                     {isSyncing ? <Loader2 size={16} className="animate-spin" /> : <ShoppingBag size={18} />}
                     DEPLOY ASSET
                   </button>
                </div>

                {/* Eligibility Tooltip Overlay */}
                {!check.available && (
                   <div className="absolute inset-0 bg-white/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-8 text-center">
                      <div>
                        <Lock size={32} className="mx-auto mb-4 text-slate-400" />
                        <h4 className="text-slate-950 font-black uppercase text-[10px] tracking-widest mb-2">Protocol Lock</h4>
                        <p className="text-xs text-slate-600 font-bold leading-relaxed">Node verification required. Status: Phase 4 Clearance Needed.</p>
                      </div>
                   </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-24 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4">
                <TreasuryTracker />
            </div>
            <div className="lg:col-span-8 bg-slate-950 p-12 rounded-[4rem] text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                    <Database size={400} />
                </div>
                <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                    <div className="w-24 h-24 rounded-[2rem] bg-juice-600 flex items-center justify-center text-white shadow-2xl shadow-juice-600/40 shrink-0">
                        <BarChart3 size={48} />
                    </div>
                    <div>
                        <h3 className="text-3xl font-black mb-4 tracking-tight">Shared Treasury Participation</h3>
                        <p className="text-slate-400 text-lg font-bold leading-relaxed mb-8">
                            Every lead Juice Node co-earns from team build revenue shares. Income draw is adjusted every 120 days based on performance signals and student census ratings.
                        </p>
                        <div className="flex flex-wrap gap-6">
                            <div className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl">
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Performance Weight</div>
                                <div className="text-2xl font-black font-mono">1.14x</div>
                            </div>
                            <div className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl">
                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Draw Reserve</div>
                                <div className="text-2xl font-black font-mono">18.4%</div>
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

export default JuiceNodeMarketplace;
