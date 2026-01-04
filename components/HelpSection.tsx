import React, { useState, useMemo, useEffect } from 'react';
import { 
  ChevronDown, Zap, ShieldCheck, Cpu, Wallet, 
  Search, LifeBuoy, ShieldAlert, 
  ArrowRight, Lock, Fingerprint, Network, Activity, 
  UserCheck, Globe, Database, Terminal, Sparkles,
  Layers, Code2, Workflow, Binary, Info, BookOpen
} from 'lucide-react';

interface FaqItem {
  id: string;
  category: 'Protocols' | 'Architecture' | 'Infrastructure' | 'Economics' | 'Nodes';
  question: string;
  answer: string;
  icon: React.ElementType;
}

const FAQS: FaqItem[] = [
  {
    id: 'f-proto-1',
    category: 'Protocols',
    question: "443 Smart Collateral Protocol",
    answer: "The 443 SMP is our flagship de-risking mechanism. By applying deterministic build logic to complex software engineering, we ensure that every 4th node in a stack is fully collateralized through venture-partner assets, providing institutional certainty in high-volatility delivery environments.",
    icon: ShieldCheck
  },
  {
    id: 'f-proto-2',
    category: 'Protocols',
    question: "Sovereign Reputation Tracking (SRT)",
    answer: "SRT is the core immutable ledger of the Decensat ecosystem. Unlike legacy CVs, SRT records every node's performance, code quality, and delivery speed on a permanent record. This allows for automated talent routing based on proven execution history rather than subjective claims.",
    icon: Fingerprint
  },
  {
    id: 'f-proto-3',
    category: 'Protocols',
    question: "L2 Fintech Settlement Rails",
    answer: "Our settlement protocol operates on L2-native rails, bridging institutional finance with decentralized infrastructure. This ensures sub-second finality for capital draws and verified milestone payouts, removing the lag and friction found in traditional bank-wire settlement layers.",
    icon: Network
  },
  {
    id: 'f-arch-1',
    category: 'Architecture',
    question: "Multi-Talent Node Skill Synchronization",
    answer: "Our Skills Architecture utilizes a high-fidelity 'Skill Mesh' where specialized talent nodes—Design, Web3, and Fullstack—operate in a synchronized execution layer. This allows for multi-disciplinary output where code, brand, and economic logic are developed in parallel rather than series.",
    icon: Workflow
  },
  {
    id: 'f-arch-2',
    category: 'Architecture',
    question: "Principal Talent Node Mesh",
    answer: "The architecture maps specific technical capabilities to project requirements via Principal Node routing. Each build cluster is composed of verified talent possessing exact cryptographic and infrastructure skills, ensuring that high-intent signals are translated into deterministic software assets.",
    icon: Layers
  },
  {
    id: 'f-arch-3',
    category: 'Architecture',
    question: "Autonomous Skill Vector Mapping",
    answer: "Using our proprietary skill-vector engine, we map the multi-talent landscape to specific project nodes. This deterministic approach ensures that the Architecture of the build is perfectly aligned with the talent mesh's verified competency index, eliminating architectural drift.",
    icon: Binary
  },
  {
    id: 'f-infra-1',
    category: 'Infrastructure',
    question: "Institutional Web3 Fintech Deployment",
    answer: "We architect high-fidelity fintech rails and custom software environments using L2-native protocols. Our approach bridges legacy enterprise systems with decentralized settlement layers, ensuring world-class security.",
    icon: Cpu
  },
  {
    id: 'f-econ-1',
    category: 'Economics',
    question: "Deterministic Yield & Settlement Logic",
    answer: "We provide fixed-cost institutional certainty. By applying deterministic build logic to complex engineering, we ensure that every capital draw is tied to verified performance milestones and verified yields.",
    icon: Wallet
  },
  {
    id: 'f-node-1',
    category: 'Nodes',
    question: "Talent Network Verification",
    answer: "Every principal engineer undergoes a rigorous 4-phase audit. This ensures that only verified talent leads our custom development clusters, guaranteeing world-class delivery across all innovation vectors.",
    icon: UserCheck
  }
];

const CATEGORIES = [
  { id: 'Protocols', label: 'ALL PROTOCOLS', icon: LifeBuoy },
  { id: 'Architecture', label: 'SKILLS ARCHITECTURE', icon: Layers },
  { id: 'Infrastructure', label: 'Fintech Rails', icon: Cpu },
  { id: 'Economics', label: 'Settlement Logic', icon: Wallet },
  { id: 'Nodes', label: 'Principal Nodes', icon: UserCheck },
];

const KNOWLEDGE_NODES = [
  { id: 'kn-1', label: 'Node Integrity', content: 'Protocol-verified performance monitoring ensures sub-second output alignment.' },
  { id: 'kn-2', label: 'Capital De-risking', content: 'Automated 443 collateral triggers activate upon milestone divergence.' },
  { id: 'kn-3', label: 'Mesh Routing', content: 'Talent allocation is governed by dynamic SRT reputation vectors.' },
  { id: 'kn-4', label: 'Compliance Lock', content: 'Institutional SOC-2 standards are enforced at the node execution layer.' }
];

const HelpSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const [activeKnowledgeNode, setActiveKnowledgeNode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'Protocols' | 'Architecture' | 'Infrastructure' | 'Economics' | 'Nodes'>('Protocols');
  const [isFiltering, setIsFiltering] = useState(false);

  const filteredFaqs = useMemo(() => {
    return FAQS.filter(faq => {
      const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = faq.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  useEffect(() => {
    if (filteredFaqs.length > 0) {
      setIsFiltering(true);
      const timer = setTimeout(() => {
        setOpenId(filteredFaqs[0].id);
        setIsFiltering(false);
      }, 350);
      return () => clearTimeout(timer);
    } else {
      setOpenId(null);
    }
  }, [activeCategory, filteredFaqs.length]);

  return (
    <section id="help" className="bg-[#020617] border-y-[8px] border-white/5 py-12 lg:py-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden transition-all duration-700 scroll-mt-24 sm:scroll-mt-32">
      <div className="absolute inset-0 bg-grid-f4a opacity-5 pointer-events-none" />
      
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-decensat/5 rounded-full blur-[150px] -mr-64 -mt-64 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px] -ml-64 -mb-64 pointer-events-none" />

      <div className="max-w-[1920px] mx-auto relative z-10">
        
        <div className="mb-12 flex flex-col gap-8 border-l-[12px] border-decensat pl-8 sm:pl-12 animate-in slide-in-from-left duration-700">
          <div className="inline-flex items-center gap-4 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-slate-500 text-[10px] font-black uppercase tracking-[0.5em] shadow-2xl w-fit">
            <ShieldAlert size={14} className="text-decensat animate-pulse" />
            <span>KNOWLEDGE_REPOSITORY_v4.5.2</span>
          </div>
          
          <div className="max-w-5xl">
            <h2 className="text-3xl sm:text-5xl lg:text-7xl font-black text-white mb-4 tracking-tighter uppercase leading-none">
              Institutional <span className="text-decensat italic">Logic</span>
            </h2>
            <p className="text-lg sm:text-xl lg:text-3xl text-slate-400 font-bold uppercase tracking-tight leading-tight max-w-3xl">
              Differentiated explanatory content mapping the 443 protocol logic and multi-talent skill vectors.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 items-start mt-12 sm:mt-20">
          
          {/* LEFT: Controls Panel (Filter Vectors) */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-32">
            <div className="relative group">
              <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-700 group-focus-within:text-decensat transition-colors" size={24} />
              <input 
                type="text" 
                placeholder="Search Knowledge Nodes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-black border-4 border-white/5 rounded-[2.5rem] pl-20 pr-8 py-6 sm:py-8 text-lg sm:text-xl font-black text-white focus:bg-zinc-900/50 focus:border-decensat/50 outline-none transition-all shadow-[inset_0_2px_10px_rgba(0,0,0,1)] font-mono uppercase placeholder:text-slate-800"
              />
            </div>

            <div className="bg-black/60 backdrop-blur-xl border-4 border-white/5 rounded-[3.5rem] p-6 sm:p-10 space-y-6 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none"><Terminal size={140} /></div>
               
               <div className="text-[11px] font-black text-slate-600 uppercase tracking-[0.6em] mb-4 sm:mb-8 flex items-center gap-4">
                  <Terminal size={16} className="text-decensat" /> FILTER_VECTORS
               </div>
               
               <div className="grid gap-3 sm:gap-4">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id as any)}
                    className={`w-full flex items-center justify-between p-5 sm:p-6 rounded-[1.8rem] text-[10px] sm:text-[11px] font-black transition-all border-2 group/cat relative overflow-hidden ${
                      activeCategory === cat.id 
                        ? 'bg-decensat border-decensat text-black shadow-glow-md translate-x-2' 
                        : 'bg-white/5 border-white/5 text-slate-500 hover:border-decensat/40 hover:text-white hover:translate-x-1'
                    }`}
                  >
                    {activeCategory === cat.id && (
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer" />
                    )}
                    <div className="flex items-center gap-4 sm:gap-5 uppercase tracking-[0.3em] relative z-10">
                      <cat.icon size={20} className={`transition-transform duration-500 group-hover/cat:scale-110 ${activeCategory === cat.id ? 'text-black' : 'text-decensat'}`} />
                      {cat.label}
                    </div>
                    {activeCategory === cat.id && <div className="w-2 h-2 rounded-full bg-black animate-pulse shadow-xl relative z-10" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-8 sm:p-10 bg-decensat/5 border-2 border-decensat/20 rounded-[3rem] shadow-glow-sm group hover:bg-decensat/10 transition-colors duration-700 hidden sm:block">
               <div className="flex items-center gap-5 mb-6">
                  <div className="p-3 bg-decensat/10 rounded-xl border border-decensat/20">
                    <Fingerprint size={24} className="text-decensat group-hover:scale-110 transition-transform" />
                  </div>
                  <span className="text-[11px] font-black text-white uppercase tracking-[0.4em]">Operational_Assurance</span>
               </div>
               <p className="text-sm font-bold text-slate-500 uppercase leading-relaxed italic border-l-2 border-decensat/30 pl-6">
                 "ALL SYSTEM PROTOCOLS ARE SUBJECT TO CONTINUOUS SRT AUDIT FOR WORLD-CLASS COMPLIANCE."
               </p>
            </div>
          </div>

          {/* RIGHT: Explanatory Content (System Output) */}
          <div className={`lg:col-span-8 space-y-8 transition-all duration-500 ${isFiltering ? 'opacity-30 blur-sm translate-y-4' : 'opacity-100 blur-0 translate-y-0'}`}>
            {filteredFaqs.length > 0 ? (
              <div className="grid gap-6 sm:gap-8">
                {filteredFaqs.map((faq) => (
                  <div 
                    key={faq.id}
                    className={`group bg-black border-[3px] rounded-[3rem] sm:rounded-[3.5rem] transition-all duration-700 overflow-hidden transform-gpu ${
                      openId === faq.id 
                        ? 'border-decensat shadow-[0_32px_64px_-16px_rgba(163,230,53,0.3)] scale-[1.01] sm:scale-[1.02]' 
                        : 'border-white/5 hover:border-decensat/30 hover:-translate-y-1 hover:bg-zinc-900/30 shadow-2xl'
                    }`}
                  >
                    <button 
                      onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                      className="w-full flex items-center justify-between p-8 sm:p-10 lg:p-14 text-left relative"
                    >
                      {openId === faq.id && (
                        <div className="absolute top-0 left-0 w-full h-1 bg-decensat shadow-glow-sm" />
                      )}
                      
                      <div className="flex items-center gap-6 sm:gap-8 lg:gap-12 relative z-10">
                        <div className={`w-14 h-14 sm:w-20 sm:h-20 rounded-[1.8rem] sm:rounded-[2.2rem] flex items-center justify-center transition-all duration-700 shrink-0 border-2 ${
                          openId === faq.id 
                            ? 'bg-decensat border-decensat text-black shadow-glow-md rotate-12 scale-110' 
                            : 'bg-white/5 text-slate-600 border-white/5 group-hover:bg-white/10 group-hover:text-decensat group-hover:rotate-6'
                        }`}>
                          <faq.icon size={28} className="sm:size-[36px]" strokeWidth={2.5} />
                        </div>
                        <div className="flex flex-col gap-2 sm:gap-3">
                          <div className="flex items-center gap-4">
                            <span className="text-[8px] sm:text-[10px] font-black text-slate-500 uppercase tracking-[0.6em] font-mono">
                              LOGIC_PHASE_{faq.category.toUpperCase()}
                            </span>
                            {openId === faq.id && (
                              <div className="flex items-center gap-2 px-2 py-0.5 sm:px-3 sm:py-1 bg-decensat/10 border border-decensat/20 rounded-md">
                                <Sparkles size={8} className="text-decensat animate-pulse sm:size-[10px]" />
                                <span className="text-[7px] sm:text-[8px] font-black text-decensat uppercase tracking-widest">ACTIVE_SIGNAL</span>
                              </div>
                            )}
                          </div>
                          <h4 className={`text-xl sm:text-2xl lg:text-4xl font-black tracking-tighter leading-tight transition-all duration-500 uppercase ${
                            openId === faq.id ? 'text-white' : 'text-slate-600 group-hover:text-slate-300'
                          }`}>
                            {faq.question}
                          </h4>
                        </div>
                      </div>
                      
                      <div className={`p-2 sm:p-4 rounded-xl sm:rounded-2xl transition-all duration-700 shrink-0 border-2 ${
                        openId === faq.id 
                          ? 'bg-decensat border-decensat text-black rotate-180 shadow-glow-md' 
                          : 'bg-white/5 border-white/10 text-slate-800'
                      }`}>
                        <ChevronDown size={24} className="sm:size-[32px]" strokeWidth={4} />
                      </div>
                    </button>
                    
                    <div 
                      className={`transition-all duration-700 ease-expo ${
                        openId === faq.id ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-8 sm:px-10 lg:px-14 pb-10 sm:pb-14 lg:pb-20">
                        <div className="h-px bg-white/10 w-full mb-8 sm:mb-12" />
                        <div className="relative pl-8 sm:pl-12 lg:pl-16">
                           <div className="absolute left-0 top-0 bottom-0 w-1 sm:w-2 lg:w-3 bg-decensat/20 rounded-full" />
                           <div className="absolute left-0 top-0 h-16 w-1 sm:w-2 lg:w-3 bg-decensat shadow-glow-sm rounded-full animate-pulse" />
                           
                           <p className="text-xl sm:text-2xl lg:text-4xl text-slate-300 leading-relaxed font-bold uppercase tracking-tight italic">
                             {faq.answer}
                           </p>
                        </div>
                        
                        <div className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-center gap-8 lg:gap-12">
                           <button className="w-full sm:w-auto flex items-center justify-center gap-5 px-8 sm:px-10 py-4 sm:py-5 bg-white/5 border border-white/10 rounded-2xl text-[9px] sm:text-[10px] font-black text-decensat uppercase tracking-[0.4em] hover:bg-decensat hover:text-black transition-all group/link active:scale-95 shadow-xl">
                             Explore Repository <ArrowRight size={20} className="group-hover/link:translate-x-2 transition-transform" />
                           </button>
                           <div className="hidden sm:block h-px flex-1 bg-white/5" />
                           <span className="text-[9px] sm:text-[10px] font-mono text-slate-800 font-black uppercase tracking-[0.8em] shrink-0">
                             INSTITUTIONAL_SIG_v4.5.2
                           </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* ADDITIONAL KNOWLEDGE MENU BAR - BOTTOM RIGHT */}
                <div className="mt-16 pt-12 border-t border-white/5 relative group/knowledge-bar">
                   <div className="flex flex-col sm:flex-row items-center justify-between gap-10">
                      <div className="flex flex-col gap-2">
                        <div className="text-[8px] font-black text-slate-700 uppercase tracking-[0.5em] flex items-center gap-2">
                           <Database size={12} className="text-decensat" /> REPOSITORY_SECONDARY_NAV
                        </div>
                        <h5 className="text-sm font-black text-slate-500 uppercase tracking-widest">Supplemental Awareness Nodes</h5>
                      </div>
                      
                      <div className="flex flex-wrap justify-center sm:justify-end gap-3 max-w-xl">
                        {KNOWLEDGE_NODES.map((node) => (
                          <button 
                            key={node.id}
                            onMouseEnter={() => setActiveKnowledgeNode(node.id)}
                            onMouseLeave={() => setActiveKnowledgeNode(null)}
                            className={`px-5 py-2.5 bg-black border-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all duration-500 flex items-center gap-2.5 ${
                              activeKnowledgeNode === node.id 
                                ? 'border-decensat text-decensat shadow-glow-sm -translate-y-1' 
                                : 'border-white/5 text-slate-600 hover:text-slate-400 hover:border-white/10'
                            }`}
                          >
                            <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${activeKnowledgeNode === node.id ? 'bg-decensat animate-pulse' : 'bg-slate-800'}`} />
                            {node.label}
                          </button>
                        ))}
                      </div>
                   </div>

                   {/* Dynamic Content Panel for the Knowledge Bar */}
                   <div className={`mt-6 overflow-hidden transition-all duration-700 ease-expo ${activeKnowledgeNode ? 'max-h-24 opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`}>
                      <div className="p-6 bg-decensat/5 border border-decensat/20 rounded-2xl flex items-center gap-6">
                        <Info size={16} className="text-decensat shrink-0" />
                        <p className="text-[10px] sm:text-xs font-bold text-slate-300 uppercase tracking-widest leading-relaxed">
                          {KNOWLEDGE_NODES.find(n => n.id === activeKnowledgeNode)?.content}
                        </p>
                        <div className="ml-auto flex items-center gap-2 px-3 py-1 bg-black/40 rounded-lg border border-white/5">
                           <Sparkles size={10} className="text-decensat" />
                           <span className="text-[8px] font-black text-slate-500 uppercase tracking-tighter">Live_Sync</span>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            ) : (
              <div className="py-24 sm:py-48 text-center bg-black border-8 border-dashed border-white/5 rounded-[3.5rem] sm:rounded-[5rem] animate-in fade-in zoom-in-95 duration-700">
                <div className="w-24 h-24 sm:w-32 sm:h-32 bg-white/5 rounded-[3rem] sm:rounded-[4rem] flex items-center justify-center mx-auto mb-10 sm:mb-12 text-slate-800 shadow-2xl border border-white/5">
                  <Search size={48} className="sm:size-[64px]" strokeWidth={1} />
                </div>
                <h3 className="text-3xl sm:text-5xl font-black text-slate-700 uppercase tracking-tighter mb-4 sm:mb-6 px-4">No Matching Vectors</h3>
                <p className="text-slate-800 font-bold uppercase tracking-[0.4em] text-[10px] sm:text-xs leading-relaxed max-w-md mx-auto font-mono px-6">
                  SYSTEM_QUERY_RETURNED_ZERO_ALIGNED_NODES. ADJUST_VECTOR_SCAN.
                </p>
                <button 
                  onClick={() => { setActiveCategory('Protocols'); setSearchQuery(''); }}
                  className="mt-10 sm:mt-12 px-8 sm:px-10 py-4 sm:py-5 bg-white/5 border border-white/10 text-white rounded-2xl font-black text-[9px] sm:text-[10px] uppercase tracking-[0.4em] hover:bg-white hover:text-black transition-all"
                >
                  Reset_Scan_Parameters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HelpSection;