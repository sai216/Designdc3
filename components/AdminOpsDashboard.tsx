import React, { useState, useMemo } from 'react';
import { 
  LayoutGrid, Briefcase, FileText, ShieldCheck, 
  Terminal, Activity, User, ChevronRight, Filter, 
  Search, Bell, MoreVertical, ExternalLink, AlertCircle,
  TrendingUp, Clock, Lock, ArrowLeft, RefreshCw,
  Database, ShieldAlert, CheckCircle2, History,
  Server, HardDrive, Network, X, MessageSquare,
  Bot, Globe, Zap, Mail, Smartphone, Target,
  Scale, Layers, DollarSign, Check
} from 'lucide-react';
import { UserProfile, Project, Quote, AuditLog, OutreachEvent, BdrLead } from '../types';

interface AdminOpsDashboardProps {
  user: UserProfile;
  onExit: () => void;
}

type AdminView = 'dashboard' | 'projects' | 'quotes' | 'outreach' | 'audit' | 'health';

// Hardened Mock Data reflecting the v1.1 Spec + BDR Engine
const MOCK_PROJECTS: Project[] = [
  { 
    id: 'p-a12f', 
    userId: 'u-1', 
    projectType: 'development', 
    scope: { 
      'Frontend': 'Next.js 14 / Tailwind', 
      'Smart_Contracts': 'Foundry / Solidity', 
      'Infrastructure': 'AWS Nitro Enclaves' 
    }, 
    urgency: 'standard', 
    status: 'initiated', 
    createdAt: '2024-01-14T10:00:00Z' 
  },
  { 
    id: 'p-b93c', 
    userId: 'u-2', 
    projectType: 'design', 
    scope: { 
      'Brand_System': 'Institutional Modern', 
      'Design_Ops': 'Figma Library v4', 
      'UX_Research': 'Technical Persona Mapping' 
    }, 
    urgency: 'expedited', 
    status: 'quote_generated', 
    complexityScore: 7, 
    createdAt: '2024-01-15T11:20:00Z' 
  },
  { 
    id: 'p-c44a', 
    userId: 'u-3', 
    projectType: 'consulting', 
    scope: { 
      'Architecture_Audit': 'SOC-2 Compliance Path', 
      'Economic_Logic': 'Tokenomics v2.1', 
      'Scaling_Strategy': 'Multi-Region Node Mesh' 
    }, 
    urgency: 'critical', 
    status: 'closed', 
    complexityScore: 9, 
    createdAt: '2024-01-10T09:45:00Z' 
  },
];

const MOCK_BDR_LEADS: BdrLead[] = [
  { id: 'ld-881', companyName: 'Cyberdyne Systems', companyDomain: 'cyberdyne.io', contactRole: 'CTO', contactEmail: 'm.bennet@cyberdyne.io', targetingScore: 0.94, techSophistication: 'critical', recommendedTrack: 'Technical SDR', buyingSignals: ['L2 Expansion', 'Hiring Rust'], outreachAttempted: true, outreachChannel: 'email', handoffTriggered: true, handoffReason: 'Technical pricing inquiry detected', lastReplyAt: '2024-01-18T14:20:00Z' },
  { id: 'ld-442', companyName: 'Nebula Labs', companyDomain: 'nebula.tech', contactRole: 'VP Engineering', contactEmail: 't.chen@nebula.tech', targetingScore: 0.82, techSophistication: 'high', recommendedTrack: 'Technical SDR', buyingSignals: ['Seed Series B'], outreachAttempted: true, outreachChannel: 'email', handoffTriggered: false },
  { id: 'ld-219', companyName: 'EcoFlow', companyDomain: 'ecoflow.com', contactRole: 'Dir Product', contactEmail: 's.white@ecoflow.com', targetingScore: 0.65, techSophistication: 'medium', recommendedTrack: 'Creative SDR', buyingSignals: ['Brand Refresh'], outreachAttempted: false, outreachChannel: null, handoffTriggered: false }
];

const MOCK_QUOTES: Quote[] = [
  { id: 'q-91a1', projectId: 'p-b93c', totalPrice: 48000, timelineWeeks: 12, notToExceed: true, status: 'accepted', createdAt: '2024-01-16T14:30:00Z' },
  { id: 'q-77d2', projectId: 'p-a12f', totalPrice: 21500, timelineWeeks: 8, notToExceed: true, status: 'sent', createdAt: '2024-01-12T10:15:00Z' },
];

const MOCK_AUDIT: AuditLog[] = [
  { id: 'log-1', actorRole: 'admin', action: 'PATCH /projects/b93c', entityType: 'project', entityId: 'b93c', ipAddress: '10.0.4.12', userAgent: 'Chrome/120', createdAt: '2024-01-18T10:42:00Z' },
  { id: 'log-bdr-1', actorRole: 'ops', action: 'GEMINI_BDR_TARGETING_BATCH_COMPLETE', entityType: 'outreach', ipAddress: '172.16.0.1', userAgent: 'n8n-worker-01', createdAt: '2024-01-18T10:30:00Z' },
  { id: 'log-bdr-2', actorRole: 'ops', action: 'N8N_WEBHOOK_HANDOFF_TRIGGERED: ld-881', entityType: 'outreach', entityId: 'ld-881', ipAddress: '172.16.0.1', userAgent: 'n8n-worker-02', createdAt: '2024-01-18T14:22:00Z' },
];

const AdminOpsDashboard: React.FC<AdminOpsDashboardProps> = ({ user, onExit }) => {
  const [activeView, setActiveView] = useState<AdminView>('dashboard');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid, roles: ['admin', 'ops', 'finance'] },
    { id: 'projects', label: 'Projects', icon: Briefcase, roles: ['admin', 'ops'] },
    { id: 'outreach', label: 'BDR Engine', icon: ShieldCheck, roles: ['admin', 'ops'] },
    { id: 'quotes', label: 'Quotes', icon: FileText, roles: ['admin', 'finance'] },
    { id: 'audit', label: 'Audit Logs', icon: Terminal, roles: ['admin'] },
    { id: 'health', label: 'System Health', icon: Activity, roles: ['admin'] },
  ].filter(item => item.roles.some(r => user.roles.includes(r as any)));

  const projectQuotes = useMemo(() => {
    if (!selectedProject) return [];
    return MOCK_QUOTES.filter(q => q.projectId === selectedProject.id);
  }, [selectedProject]);

  return (
    <div className="fixed inset-0 z-[5000] bg-[#020617] flex flex-col font-sans text-slate-200">
      {/* GLOBAL LAYOUT: TOP BAR */}
      <header className="h-16 border-b border-white/5 px-8 flex items-center justify-between bg-black shrink-0 relative z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-4">
             <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center text-black font-black italic shadow-xl">D3</div>
             <span className="text-white font-black text-sm uppercase tracking-[0.2em]">DC3 Admin Ops</span>
          </div>
          <div className="h-4 w-px bg-white/10" />
          <button onClick={onExit} className="flex items-center gap-2 text-[10px] font-black text-slate-500 hover:text-white transition-all uppercase tracking-widest group">
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Exit to Terminal
          </button>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 shadow-inner">
            <div className="w-1.5 h-1.5 rounded-full bg-decensat animate-pulse" />
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Role: {user.roles.join(' / ').toUpperCase()}</span>
          </div>
          <div className="flex items-center gap-4 border-l border-white/10 pl-8">
            <div className="flex flex-col items-end">
              <span className="text-[11px] font-bold text-white uppercase">{user.email.split('@')[0]}</span>
              <span className="text-[8px] font-black text-slate-600 uppercase tracking-widest">Session_Active</span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
              <img src={user.avatarUrl} alt="" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* GLOBAL LAYOUT: SIDEBAR */}
        <aside className="w-72 border-r border-white/5 bg-black flex flex-col p-8 shrink-0">
          <nav className="space-y-2 flex-1">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id as AdminView)}
                className={`w-full flex items-center gap-5 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-[0.2em] transition-all border-2 ${
                  activeView === item.id 
                    ? 'bg-white/5 text-decensat border-white/5 shadow-glow-sm' 
                    : 'text-slate-500 border-transparent hover:text-white hover:bg-white/5'
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            ))}
          </nav>
          
          <div className="mt-auto pt-8 border-t border-white/5 space-y-6">
             <div className="p-6 bg-zinc-900/50 rounded-3xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 opacity-10"><ShieldCheck size={40} /></div>
                <div className="flex items-center gap-3 mb-3">
                   <ShieldCheck size={16} className="text-blue-500" />
                   <span className="text-[10px] font-black text-white uppercase tracking-widest">SOC-2 Audit Hub</span>
                </div>
                <p className="text-[9px] text-slate-500 uppercase leading-relaxed font-mono">ENFORCEMENT: ACTIVE_v1.1</p>
             </div>
          </div>
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 overflow-y-auto p-12 bg-[#020617] relative custom-scrollbar">
          
          {/* DASHBOARD OVERVIEW */}
          {activeView === 'dashboard' && (
            <div className="space-y-12 animate-in fade-in duration-700">
               <div className="flex items-center justify-between border-b border-white/5 pb-8">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Dashboard <span className="text-decensat not-italic">Overview</span></h2>
                  <div className="text-[10px] font-mono text-slate-600 font-black uppercase tracking-widest">LAST_SYNC: {new Date().toLocaleTimeString()}</div>
               </div>
               
               <div className="grid grid-cols-3 gap-8">
                  {[
                    { label: 'Pipeline Leads', value: 124, icon: User, color: 'text-decensat' },
                    { label: 'Autonomous Replies', value: 38, icon: MessageSquare, color: 'text-blue-500' },
                    { label: 'Buying Signals', value: 12, icon: Zap, color: 'text-amber-500' }
                  ].map((stat, i) => (
                    <div key={i} className="p-10 bg-black border border-white/5 rounded-[3rem] flex items-center justify-between shadow-2xl group hover:border-white/10 transition-all">
                       <div>
                          <div className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4">{stat.label}</div>
                          <div className="text-6xl font-black text-white font-mono tracking-tighter group-hover:scale-105 transition-transform">{stat.value}</div>
                       </div>
                       <stat.icon size={48} className={`${stat.color} opacity-20 group-hover:opacity-40 transition-opacity`} />
                    </div>
                  ))}
               </div>

               <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
                  <div className="p-10 bg-black border border-white/5 rounded-[3.5rem] shadow-2xl">
                     <div className="flex items-center justify-between mb-10">
                        <h3 className="text-sm font-black text-white uppercase tracking-[0.3em]">Gemini 3 BDR Orchestration</h3>
                        <Network size={20} className="text-slate-700" />
                     </div>
                     <div className="space-y-6">
                        {[
                          { label: 'Targeting Agent', status: 'Processing Batch', color: 'bg-decensat' },
                          { label: 'Outreach Agent', status: 'Rate Limited (Cooldown)', color: 'bg-amber-500' },
                          { label: 'Conversational SDR', status: 'Stateful Sync Active', color: 'bg-decensat' },
                          { label: 'Handoff Gatekeeper', status: 'Awaiting Human Entry (1)', color: 'bg-blue-600' }
                        ].map((s, i) => (
                          <div key={i} className="flex items-center justify-between p-5 bg-white/5 rounded-[1.8rem] border border-white/5 hover:bg-white/10 transition-all">
                             <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{s.label}</span>
                             <div className="flex items-center gap-3">
                                <div className={`w-2 h-2 rounded-full ${s.color} shadow-glow-sm animate-pulse`} />
                                <span className="text-[10px] font-black text-white uppercase tracking-widest">{s.status}</span>
                             </div>
                          </div>
                        ))}
                     </div>
                  </div>

                  <div className="p-10 bg-black border border-white/5 rounded-[3.5rem] shadow-2xl flex flex-col justify-center text-center space-y-6 relative overflow-hidden">
                     <div className="absolute inset-0 bg-decensat/5 pointer-events-none" />
                     <TrendingUp size={48} className="mx-auto text-decensat opacity-20" />
                     <h3 className="text-xl font-black text-white uppercase tracking-tighter">Account Fit Velocity</h3>
                     <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.2em] leading-relaxed">
                        Gemini 3 technical inference is currently prioritizing "Critical" tech sophistication profiles.
                     </p>
                     <div className="text-4xl font-black text-white font-mono">+14.2% CR Improvement</div>
                  </div>
               </div>
            </div>
          )}

          {/* OUTREACH / BDR ENGINE VIEW */}
          {activeView === 'outreach' && (
            <div className="space-y-10 animate-in slide-in-from-left-6 duration-700">
               <div className="flex items-center justify-between border-b border-white/5 pb-8">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">BDR <span className="text-decensat not-italic">Engine</span></h2>
                  <div className="flex gap-4">
                     <div className="bg-slate-900 border border-white/5 px-4 py-2 rounded-xl text-[10px] font-black text-slate-500 uppercase tracking-widest flex items-center gap-3">
                        <Bot size={14} className="text-decensat" /> n8n_Isolated_Mode
                     </div>
                     <button className="flex items-center gap-2 px-4 py-2 bg-decensat text-black rounded-xl text-[10px] font-black uppercase tracking-widest">
                        <RefreshCw size={14} /> Sync_Gemini_Cache
                     </button>
                  </div>
               </div>

               <div className="bg-black border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl border-t-decensat border-t-4">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="border-b border-white/5 bg-white/5">
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Account_Signal</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Sophistication</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Agent_Fit</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Status</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] text-right">Handoff</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-white/5">
                        {MOCK_BDR_LEADS.map(l => (
                          <tr key={l.id} className={`hover:bg-white/5 transition-colors group ${l.handoffTriggered ? 'bg-blue-500/5' : ''}`}>
                             <td className="px-10 py-8">
                                <div className="text-[11px] font-black text-white uppercase truncate">{l.companyName}</div>
                                <div className="text-[9px] text-slate-500 font-mono mt-1">{l.companyDomain}</div>
                             </td>
                             <td className="px-10 py-8">
                                <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest border ${
                                  l.techSophistication === 'critical' ? 'bg-rose-500/10 text-rose-500 border-rose-500/20' :
                                  l.techSophistication === 'high' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                                  'bg-slate-500/10 text-slate-500 border-slate-500/20'
                                }`}>
                                   {l.techSophistication}
                                </span>
                             </td>
                             <td className="px-10 py-8">
                                <div className="text-[14px] font-black text-white font-mono">{(l.targetingScore * 100).toFixed(0)}%</div>
                                <div className="text-[8px] font-bold text-slate-600 uppercase mt-1">{l.recommendedTrack}</div>
                             </td>
                             <td className="px-10 py-8">
                                {l.outreachAttempted ? (
                                   <div className="flex items-center gap-2 text-[9px] font-black text-slate-400 uppercase">
                                      <CheckCircle2 size={12} className="text-decensat" /> Transmitted_{l.outreachChannel}
                                   </div>
                                ) : (
                                   <div className="flex items-center gap-2 text-[9px] font-black text-slate-600 uppercase">
                                      <Clock size={12} /> Awaiting_Batch
                                   </div>
                                )}
                             </td>
                             <td className="px-10 py-8 text-right">
                                {l.handoffTriggered ? (
                                   <button className="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-[9px] font-black uppercase tracking-widest animate-pulse">
                                      ENTER_CONVERSATION
                                   </button>
                                ) : (
                                   <span className="text-[9px] font-black text-slate-800 uppercase italic tracking-widest">Automated_Flow</span>
                                )}
                             </td>
                          </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          )}

          {activeView === 'projects' && (
            <div className="space-y-10 animate-in slide-in-from-bottom-6 duration-700">
               <div className="flex items-center justify-between border-b border-white/5 pb-8">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Ops <span className="text-decensat not-italic">Projects</span></h2>
                  <div className="flex gap-4">
                     <div className="relative group">
                        <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-decensat" />
                        <input type="text" placeholder="Scan ID..." className="bg-black border border-white/10 rounded-xl pl-10 pr-4 py-2 text-[10px] font-mono text-white focus:outline-none focus:border-decensat transition-all" />
                     </div>
                  </div>
               </div>
               <div className="bg-black border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl border-t-decensat border-t-4">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="border-b border-white/5 bg-white/5">
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Project_ID</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Discipline</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Status</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Valuation</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] text-right">Actions</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-white/5">
                        {MOCK_PROJECTS.map(p => (
                          <tr key={p.id} className="hover:bg-white/5 transition-colors group">
                             <td className="px-10 py-8 font-mono text-[12px] text-slate-300">#{p.id.split('-')[1]}</td>
                             <td className="px-10 py-8 text-[11px] font-black text-white uppercase tracking-tight italic">{p.projectType}</td>
                             <td className="px-10 py-8">
                                <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border shadow-sm ${
                                  p.status === 'closed' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-decensat/10 text-decensat border-decensat/20'
                                }`}>
                                   {p.status.replace('_', ' ')}
                                </span>
                             </td>
                             <td className="px-10 py-8 text-[12px] font-mono text-slate-400">
                                $32,000.00
                             </td>
                             <td className="px-10 py-8 text-right">
                                <button onClick={() => setSelectedProject(p)} className="px-6 py-2.5 bg-white/5 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-500 hover:bg-decensat hover:text-black transition-all">View_Detail</button>
                             </td>
                          </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          )}

          {activeView === 'quotes' && (
            <div className="space-y-10 animate-in slide-in-from-right-6 duration-700">
               <div className="flex items-center justify-between border-b border-white/5 pb-8">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Revenue <span className="text-blue-500 not-italic">Lock</span></h2>
                  <div className="bg-blue-500/10 border border-blue-500/20 px-4 py-2 rounded-xl text-[10px] font-black text-blue-400 uppercase tracking-widest flex items-center gap-3">
                    <Lock size={14} /> Finance_Read_Mode
                  </div>
               </div>
               <div className="bg-black border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl border-t-blue-500 border-t-4">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="border-b border-white/5 bg-white/5">
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Quote_ID</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Project_Ref</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Total_Settlement</th>
                           <th className="px-10 py-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] text-right">Status</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-white/5">
                        {MOCK_QUOTES.map(q => (
                          <tr key={q.id} className="hover:bg-white/5 transition-colors">
                             <td className="px-10 py-8 font-mono text-[12px] text-slate-300">#{q.id.split('-')[1]}</td>
                             <td className="px-10 py-8 font-mono text-[12px] text-slate-500">#{q.projectId.split('-')[1]}</td>
                             <td className="px-10 py-8 text-[14px] font-black text-white font-mono">${q.totalPrice.toLocaleString()}</td>
                             <td className="px-10 py-8 text-right">
                                <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border shadow-sm ${
                                  q.status === 'accepted' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                }`}>
                                   {q.status}
                                </span>
                             </td>
                          </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          )}

          {activeView === 'audit' && (
            <div className="space-y-10 animate-in slide-in-from-bottom-6 duration-700">
               <div className="flex items-center justify-between border-b border-white/5 pb-8">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Hardened <span className="text-slate-500 not-italic">Audit</span></h2>
                  <div className="bg-zinc-900 border border-white/10 px-4 py-2 rounded-xl text-[10px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-3">
                    <History size={14} /> Immutable_Ledger_v4
                  </div>
               </div>
               <div className="bg-black border border-white/5 rounded-[3rem] overflow-hidden shadow-2xl font-mono border-t-slate-700 border-t-4">
                  <table className="w-full text-left">
                     <thead>
                        <tr className="border-b border-white/5 bg-white/5 text-slate-600">
                           <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.4em]">Timestamp_UTC</th>
                           <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.4em]">Actor</th>
                           <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.4em]">Execution_Signal</th>
                           <th className="px-10 py-6 text-[10px] font-black uppercase tracking-[0.4em] text-right">Entity_ID</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-white/5">
                        {MOCK_AUDIT.map(a => (
                          <tr key={a.id} className="hover:bg-white/5 transition-colors">
                             <td className="px-10 py-8 text-[11px] text-slate-400">{new Date(a.createdAt).toLocaleString()}</td>
                             <td className="px-10 py-8">
                                <span className="px-3 py-1 bg-white/5 rounded-lg text-[9px] font-black text-slate-500 uppercase border border-white/5">Role: {a.actorRole}</span>
                             </td>
                             <td className="px-10 py-8 text-[11px] font-black text-white uppercase tracking-tight">{a.action}</td>
                             <td className="px-10 py-8 text-right text-[11px] text-slate-700 uppercase font-bold">{a.entityType}[{a.entityId || 'SYS'}]</td>
                          </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
          )}

          {activeView === 'health' && (
             <div className="max-w-4xl space-y-12 animate-in zoom-in-95 duration-700">
                <div className="border-b border-white/5 pb-8">
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter italic">Enterprise <span className="text-decensat not-italic">Trust</span></h2>
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] mt-3">SYSTEM_DIAGNOSTIC_TELEMETRY</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   {[
                     { label: 'Core API Gateway', val: 'Operational', icon: Server, desc: '99.98% Latency Reliability' },
                     { label: 'n8n Communication Hub', val: 'Webhooks Healthy', icon: RefreshCw, desc: 'Asynchronous event synchronization' },
                     { label: 'Gemini 3 SDR Engine', val: 'Active', icon: Bot, desc: 'Institutional conversational inference' },
                     { label: 'Auth Middleware', val: 'Enforcing_v1.1', icon: ShieldCheck, desc: 'RBAC + AuthStage deterministic' }
                   ].map((diag, i) => (
                      <div key={i} className="p-8 bg-black border border-white/5 rounded-[2.8rem] flex flex-col gap-6 shadow-2xl group hover:border-decensat/30 transition-all">
                         <div className="flex items-center justify-between">
                            <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-decensat border border-white/5 group-hover:scale-110 transition-transform">
                               <diag.icon size={24} />
                            </div>
                            <div className="flex items-center gap-3">
                               <div className="w-2 h-2 rounded-full bg-decensat shadow-glow-sm animate-pulse" />
                               <span className="text-[10px] font-black text-white uppercase tracking-widest">{diag.val}</span>
                            </div>
                         </div>
                         <div>
                            <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{diag.label}</div>
                            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-tight">{diag.desc}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}
        </main>
      </div>

      {/* DETAIL DRAWER: OPS CORE */}
      {selectedProject && (
        <div className="fixed inset-0 z-[6000] flex justify-end">
           <div className="absolute inset-0 bg-black/80 backdrop-blur-md animate-in fade-in duration-500" onClick={() => setSelectedProject(null)} />
           <div className="w-full max-w-2xl bg-zinc-950 border-l border-white/10 relative z-10 p-12 lg:p-16 shadow-2xl animate-in slide-in-from-right duration-700 ease-expo overflow-y-auto custom-scrollbar">
              <button onClick={() => setSelectedProject(null)} className="absolute top-10 right-10 p-3 text-slate-500 hover:text-white bg-white/5 rounded-xl transition-all active:scale-90">
                 <X size={24} />
              </button>
              
              <div className="h-full flex flex-col">
                 <div className="space-y-6 mb-12">
                    <div className="flex items-center gap-4">
                       <div className="px-4 py-1.5 bg-decensat/10 border border-decensat/20 rounded-lg text-[10px] font-black text-decensat uppercase tracking-widest">Project_Intelligence</div>
                       <div className="text-[10px] font-mono text-slate-600 uppercase font-black tracking-widest">STATUS: {selectedProject.status.toUpperCase()}</div>
                    </div>
                    <h3 className="text-5xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-none italic">NODE_<span className="not-italic">{selectedProject.id.split('-')[1].toUpperCase()}</span></h3>
                 </div>

                 <div className="flex-1 space-y-12">
                    {/* Urgency & Base Metadata */}
                    <div className="grid grid-cols-2 gap-6">
                       <div className="p-6 bg-white/5 border border-white/5 rounded-[2rem] flex flex-col gap-3">
                          <Clock size={20} className="text-amber-500" />
                          <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Urgency Tier</div>
                          <div className={`text-xl font-black uppercase tracking-tighter ${selectedProject.urgency === 'critical' ? 'text-rose-500' : 'text-white'}`}>
                            {selectedProject.urgency}
                          </div>
                       </div>
                       <div className="p-6 bg-white/5 border border-white/5 rounded-[2rem] flex flex-col gap-3">
                          <Activity size={20} className="text-decensat" />
                          <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Complexity Score</div>
                          <div className="text-xl font-black text-white font-mono">{selectedProject.complexityScore || 'TBD'}/10</div>
                       </div>
                    </div>

                    {/* Technical Scope Manifest */}
                    <div className="space-y-6">
                       <div className="flex items-center gap-4">
                          <Layers size={18} className="text-slate-600" />
                          <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Technical Scope Manifest</h4>
                       </div>
                       <div className="grid gap-3">
                          {Object.entries(selectedProject.scope).map(([key, val]) => (
                            <div key={key} className="flex justify-between items-center p-5 bg-black border border-white/5 rounded-2xl group hover:border-decensat/20 transition-all">
                               <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{key.replace(/_/g, ' ')}</span>
                               <span className="text-xs font-bold text-white uppercase tracking-tight">{val}</span>
                            </div>
                          ))}
                          {Object.keys(selectedProject.scope).length === 0 && (
                            <div className="p-10 text-center border-2 border-dashed border-white/5 rounded-2xl text-slate-700 font-black uppercase text-[10px] tracking-widest">Awaiting Scope Definition</div>
                          )}
                       </div>
                    </div>

                    {/* Desired Outcomes (Simulated) */}
                    <div className="space-y-6">
                       <div className="flex items-center gap-4">
                          <Target size={18} className="text-slate-600" />
                          <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Institutional Outcomes</h4>
                       </div>
                       <ul className="space-y-4">
                          {['Sub-second latency finality', 'SOC-2 Compliance Pathing', 'Scale-ready node infrastructure'].map((outcome, i) => (
                             <li key={i} className="flex gap-4 items-start p-5 bg-white/5 border border-white/5 rounded-2xl">
                                <div className="w-5 h-5 rounded-full bg-decensat/10 flex items-center justify-center text-decensat shrink-0 border border-decensat/20 mt-1">
                                   <Check size={12} strokeWidth={4} />
                                </div>
                                <span className="text-sm font-bold text-slate-300 uppercase tracking-tight leading-relaxed">{outcome}</span>
                             </li>
                          ))}
                       </ul>
                    </div>

                    {/* Associated Financial Quotes */}
                    <div className="space-y-6">
                       <div className="flex items-center gap-4">
                          <DollarSign size={18} className="text-slate-600" />
                          <h4 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Financial Signals (Quotes)</h4>
                       </div>
                       <div className="grid gap-4">
                          {projectQuotes.map(quote => (
                            <div key={quote.id} className="p-8 bg-decensat/5 border-2 border-decensat/20 rounded-[2.5rem] flex items-center justify-between relative overflow-hidden group">
                               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform"><Scale size={48} /></div>
                               <div className="relative z-10">
                                  <div className="text-[9px] font-mono text-slate-500 uppercase font-black mb-1">QUOTE_ID: {quote.id.toUpperCase()}</div>
                                  <div className="text-3xl font-black text-white font-mono tracking-tighter">${quote.totalPrice.toLocaleString()}</div>
                                  <div className="text-[9px] font-black text-decensat uppercase tracking-widest mt-2 flex items-center gap-2">
                                     <Clock size={12} /> {quote.timelineWeeks} Week Build Velocity
                                  </div>
                               </div>
                               <div className="text-right relative z-10">
                                  <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                                    quote.status === 'accepted' ? 'bg-emerald-500 text-black border-emerald-500 shadow-glow-sm' : 'bg-black text-slate-500 border-white/10'
                                  }`}>
                                     {quote.status}
                                  </span>
                               </div>
                            </div>
                          ))}
                          {projectQuotes.length === 0 && (
                            <div className="p-10 text-center border-2 border-dashed border-blue-500/20 bg-blue-500/5 rounded-[2.5rem] text-blue-500/50 font-black uppercase text-[10px] tracking-widest">No Active Quotes</div>
                          )}
                       </div>
                    </div>

                    <div className="p-10 bg-black rounded-[3rem] border border-white/5 shadow-inner space-y-6">
                       <div className="space-y-4">
                          <label className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">Internal Ops Log</label>
                          <div className="p-6 bg-white/[0.02] rounded-2xl text-[12px] text-slate-300 font-bold border border-white/5 leading-relaxed uppercase tracking-tight italic">
                             Automated audit sequence complete. Verified tech sophistication: MEDIUM. Awaiting principal signature for {selectedProject.id}.
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="space-y-4 pt-12 border-t border-white/5 shrink-0">
                    <div className="grid grid-cols-2 gap-4">
                      <button className="py-6 bg-white/5 border border-white/10 text-white rounded-[1.8rem] font-black text-[12px] uppercase tracking-[0.3em] hover:bg-white/10 transition-all flex items-center justify-center gap-4 group">
                         RECORD_NOTE <MessageSquare size={16} />
                      </button>
                      <button className="py-6 bg-decensat text-black rounded-[1.8rem] font-black text-[12px] uppercase tracking-[0.3em] hover:bg-white transition-all flex items-center justify-center gap-4 group shadow-glow-sm">
                         SYNC_CLIENT <ExternalLink size={16} />
                      </button>
                    </div>
                    <button className="w-full py-6 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-[1.8rem] font-black text-[12px] uppercase tracking-[0.3em] hover:bg-rose-500/20 transition-all flex items-center justify-center gap-4 group">
                       TERMINATE_PROTOCOL <AlertCircle size={16} className="animate-pulse" />
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminOpsDashboard;