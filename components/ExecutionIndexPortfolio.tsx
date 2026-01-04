import React, { useState, useRef, memo, useCallback } from 'react';
import {
  Database, ArrowUpRight, Activity,
  ChevronUp, ChevronDown, ChevronLeft, ChevronRight,
  ShieldCheck, FileText, Terminal
} from 'lucide-react';
import { PORTFOLIO_IMAGES } from '../assets/images/registry';

/* =========================
   TYPES
========================= */

interface BgTexture {
  default: string;
  hover: string;
}

interface ProjectNode {
  id: string;
  name: string;
  systemType: string;
  year: string;
  month: string;
  clientPartner: string;
  longDescription: string;
  bgTexture: BgTexture;
  caseStudyUrl: string;
  techStack: string[];
}

/* =========================
   DATA
========================= */

const PORTFOLIO_DATA: ProjectNode[] = [
  {
    id: 'dc-01',
    name: 'QUANTUM LEDGER',
    systemType: 'Financial Settlement Rails',
    year: '2024',
    month: 'MARCH',
    clientPartner: 'FinTech Group A',
    longDescription:
      'HARDENED, HIGH-THROUGHPUT SETTLEMENT PROTOCOL FOR INSTITUTIONAL TREASURY OPERATIONS. BUILT ON MODULAR ARCHITECTURE WITH ZERO-LATENCY GOALS.',
    bgTexture: PORTFOLIO_IMAGES.QUANTUM_LEDGER,
    caseStudyUrl: 'https://fundio.vc',
    techStack: ['L2 Protocol', 'Solidity', 'HSM']
  },
  {
    id: 'dc-02',
    name: 'VOX ORCHESTRATOR',
    systemType: 'Agentic Workflow Engine',
    year: '2024',
    month: 'FEBRUARY',
    clientPartner: 'Logistics Alpha',
    longDescription:
      'AUTONOMOUS AGENT ORCHESTRATION LAYER SYNCHRONIZING HIGH-INTENT SIGNALS WITH EXECUTION PIPELINES FOR REAL-TIME SUPPLY CHAIN LOGIC.',
    bgTexture: PORTFOLIO_IMAGES.VOX_ORCHESTRATOR,
    caseStudyUrl: 'https://decensat.com/vox',
    techStack: ['Gemini 3.0', 'n8n', 'WebSocket']
  }
];

/* =========================
   CARD
========================= */

const ProjectCard = memo(({ node }: { node: ProjectNode }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5
    });
  }, []);

  return (
    <div
      ref={cardRef}
      onClick={() => window.open(node.caseStudyUrl, '_blank')}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}
      className="
        flex-shrink-0 w-[340px] sm:w-[500px] lg:w-[580px]
        snap-center group bg-[#020617]
        border border-white/5 rounded-[3rem]
        p-8 lg:p-12 flex flex-col
        relative overflow-hidden transform-gpu
        transition-all duration-700 ease-expo
        hover:border-decensat/40 hover:shadow-2xl
        active:scale-[0.985] h-[680px]
      "
    >
      {/* === BACKGROUND IMAGES === */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {/* Default */}
        <img
          src={node.bgTexture.default}
          alt=""
          className="
            absolute inset-0 w-full h-full object-cover
            opacity-100 grayscale
            transition-all duration-700 ease-out
            group-hover:opacity-0
          "
        />

        {/* Hover */}
        <img
          src={node.bgTexture.hover}
          alt=""
          className="
            absolute inset-0 w-full h-full object-cover
            opacity-0 group-hover:opacity-30
            scale-[1.08]
            transition-all duration-700 ease-out
          "
          style={{
            transform: `translate(${mousePos.x * -15}px, ${mousePos.y * -15}px)`
          }}
        />

        {/* Overlay */}
        <div className="
          absolute inset-0
          bg-gradient-to-tr from-black/80 via-black/50 to-transparent
          opacity-0 group-hover:opacity-100
          transition-opacity duration-700
        " />
      </div>

      {/* === CONTENT === */}
      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex justify-between mb-8">
          <span className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[9px] font-mono text-slate-500 group-hover:text-decensat">
            RECORD_{node.id.toUpperCase()}
          </span>
          <span className="px-4 py-1.5 bg-decensat text-black rounded-lg text-[9px] font-black tracking-widest">
            {node.year}
          </span>
        </div>

        <h4 className="text-4xl lg:text-5xl font-black text-white uppercase italic group-hover:text-decensat transition-colors">
          {node.name}
        </h4>

        <div className="mt-2 text-[10px] uppercase tracking-[0.4em] text-slate-500 flex items-center gap-2">
          <Activity size={12} className="text-decensat animate-pulse" />
          {node.systemType}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(!isExpanded);
          }}
          className="mt-6 text-[10px] font-black text-decensat uppercase tracking-[0.3em] hover:text-white"
        >
          {isExpanded ? '[TERMINATE_VIEW]' : '[EXPAND_DETAILS]'}
          {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {isExpanded && (
          <div className="mt-6 p-6 bg-white/5 border border-white/10 rounded-2xl grid grid-cols-2 gap-6">
            <div>
              <div className="text-[9px] uppercase tracking-widest text-slate-600 mb-2">
                Tech Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {node.techStack.map(t => (
                  <span key={t} className="text-[8px] bg-black/40 px-2 py-1 rounded border border-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-right flex flex-col justify-end">
              <span className="text-[9px] uppercase text-slate-600">Partner</span>
              <span className="font-black italic">{node.clientPartner}</span>
            </div>
          </div>
        )}

        <div className="mt-auto pt-8 border-t border-white/5 relative">
          <p className="text-slate-400 uppercase italic border-l-2 border-decensat/40 pl-6 pr-24">
            {node.longDescription}
          </p>

          <a
            href={node.caseStudyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="
              absolute bottom-0 right-0
              px-3 py-1.5 bg-decensat/10 border border-decensat/20
              rounded-lg text-[9px] font-black uppercase
              hover:bg-decensat hover:text-black
            "
          >
            <FileText size={12} /> CASE_STUDY
          </a>
        </div>
      </div>

      <div className="mt-8 flex justify-between items-center text-[9px] uppercase text-slate-700">
        <span className="flex items-center gap-2">
          <ShieldCheck size={14} />
          {node.month} {node.year} CREDENTIALED
        </span>
        <ArrowUpRight size={22} />
      </div>
    </div>
  );
});

ProjectCard.displayName = 'ProjectCard';

/* =========================
   CONTAINER
========================= */

const ExecutionIndexPortfolio = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    scrollRef.current.scrollTo({
      left: dir === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth,
      behavior: 'smooth'
    });
  };

  return (
    <div className="space-y-16">
      <div className="flex justify-between">
        <h2 className="text-6xl font-black uppercase italic">
          Execution <span className="text-decensat">Index</span>
        </h2>
        <div className="flex gap-4">
          <button onClick={() => scroll('left')}><ChevronLeft size={32} /></button>
          <button onClick={() => scroll('right')}><ChevronRight size={32} /></button>
        </div>
      </div>

      <div ref={scrollRef} className="flex gap-10 overflow-x-auto snap-x snap-mandatory pb-20">
        {PORTFOLIO_DATA.map(node => (
          <ProjectCard key={node.id} node={node} />
        ))}
      </div>
    </div>
  );
};

export default ExecutionIndexPortfolio;
