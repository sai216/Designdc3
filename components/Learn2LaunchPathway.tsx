import React, { useState, useRef, useEffect, useMemo, memo } from 'react';
import { 
  BookOpen, Target, FileSearch, GraduationCap, Briefcase, 
  ChevronRight, Rocket, ShieldCheck, Activity, 
  Building2, X, HeartHandshake, 
  Github, Linkedin, FileUser, MessageSquare, Calendar,
  ShieldAlert, Lock, ArrowRight, Sparkles, CheckCircle2,
  Database, UserCheck, Keyboard, MousePointer2, Terminal,
  User, Hash, Clock, ChevronDown, Search, Globe, Smartphone,
  Check, AlertCircle, TrendingUp, Code, Filter, Binary, Layers,
  Zap, Trophy, Users
} from 'lucide-react';

const PHASES = [
  { id: 0, title: 'Secondary Pipeline', icon: Target, desc: 'Ages 17–18. High school senior exposure to work expectations, tools, and mindset alignment.' },
  { id: 1, title: 'Core Onboarding', icon: FileSearch, desc: 'Ages 19–22. Initiation of 1st and 2nd internship sequencing focused on skill velocity and experience.' },
  { id: 2, title: 'Execution Logic', icon: GraduationCap, desc: 'Ages 19–22. Completion of 3rd and 4th internships with portfolio-ready outputs and real execution.' },
  { id: 3, title: 'Verified Proof', icon: BookOpen, desc: 'Age 22+. Attestation of peer-outperformance and final verification of professional capability.' },
  { id: 4, title: 'JuiceNode Pool', icon: Briefcase, desc: 'Ages 23–30. Alumni placement, outstaffing, and intentional earning trajectory engineering.' },
];

type Persona = 'parent' | 'enterprise' | 'advisor' | null;
type IntakeStep = 'basics' | 'roles' | 'proof' | 'modifiers' | 'calculating' | 'outcome';

interface ApplicantData {
  name: string;
  email: string;
  requiresPay: boolean;
  refusesUnpaid: boolean;
  selectedRoles: string[];
  githubUrl: string;
  portfolioUrl: string;
  hackathons: number;
  githubVerified: boolean;
  languages: number;
  followers: number;
  engagement: number;
  basePercentile: number;
}

const ROLES = [
  { id: 'CORE_CODER', label: 'Core Coder', icon: Code, desc: 'Technical engineering & logic' },
  { id: 'BUILDER_FULL_STACK', label: 'Builder+', icon: Layers, desc: 'End-to-end product delivery' },
  { id: 'BUILDER_BLOCKCHAIN', label: 'Blockchain', icon: Binary, desc: 'Smart contracts & protocols' },
  { id: 'CULTURE_BUILDER', label: 'Culture Builder', icon: Globe, desc: 'Audience & distribution' },
  { id: 'PROJECT_LEAD', label: 'Project Lead', icon: Target, desc: 'Strategy & orchestration' },
  { id: 'DROPOUT_INNOVATOR', label: 'Innovator', icon: Zap, desc: 'Rapid execution & prototyping' }
];

const ProtocolSyncOverlay = ({ message = "Establishing_Sync..." }: { message?: string }) => (
  <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-[4px] animate-in fade-in duration-300">
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        <div className="w-20 h-20 rounded-full border-4 border-decensat/10 border-t-decensat animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-3 h-3 rounded-full bg-decensat animate-pulse shadow-[0_0_15px_#a3e635]" />
        </div>
      </div>
      <div className="text-[10px] font-black text-decensat uppercase tracking-[0.6em] animate-pulse font-mono">{message}</div>
    </div>
  </div>
);

const IntakeModal = ({ onClose }: { onClose: () => void }) => {
  const [currentStep, setCurrentStep] = useState<IntakeStep>('basics');
  const [isSyncing, setIsSyncing] = useState(false);
  const [outcome, setOutcome] = useState<'ACCEPT' | 'REDIRECT' | 'DECLINE' | null>(null);
  const [form, setForm] = useState<ApplicantData>({
    name: '',
    email: '',
    requiresPay: false,
    refusesUnpaid: false,
    selectedRoles: [],
    githubUrl: '',
    portfolioUrl: '',
    hackathons: 0,
    githubVerified: false,
    languages: 1,
    followers: 0,
    engagement: 0,
    basePercentile: 70
  });

  const calculateIntakeResult = () => {
    let score = form.basePercentile;
    if (form.languages === 2) score += score * 0.025;
    if (form.languages >= 3) score += score * 0.055;
    if (form.hackathons >= 1) score += score * 0.05;
    if (form.hackathons >= 3) score += score * 0.12;
    if (form.githubVerified) score += score * 0.10;
    
    if (form.selectedRoles.includes('CULTURE_BUILDER')) {
      if (form.followers >= 75000 && form.engagement >= 5) return 'ACCEPT';
      if (form.followers >= 5000 && form.engagement >= 5) return 'REDIRECT';
      return 'DECLINE';
    }

    if (score >= 85) return 'ACCEPT';
    if (score >= 65) return 'REDIRECT';
    return 'DECLINE';
  };

  const handleStepTransition = async (next: IntakeStep) => {
    if (currentStep === 'basics' && (form.requiresPay || form.refusesUnpaid)) {
      setOutcome('DECLINE');
      setCurrentStep('outcome');
      return;
    }

    setIsSyncing(true);
    await new Promise(r => setTimeout(r, 800));
    
    if (next === 'calculating') {
      const result = calculateIntakeResult();
      setOutcome(result);
      setTimeout(() => {
        setCurrentStep('outcome');
        setIsSyncing(false);
      }, 1500);
      return;
    }

    setCurrentStep(next);
    setIsSyncing(false);
  };

  return (
    <div className="fixed inset-0 z-[3000] flex items-start sm:items-center justify-center p-0 sm:p-4 overflow-hidden">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-700" onClick={onClose} />
      
      <div className="bg-zinc-950 w-full max-w-6xl h-full sm:h-auto sm:max-h-[90dvh] sm:rounded-[4rem] relative z-10 shadow-[0_80px_160px_-40px_rgba(0,0,0,1)] border-[6px] border-white/5 flex flex-col lg:flex-row overflow-hidden animate-in zoom-in-95 duration-700">
        <div className="lg:w-[35%] bg-black p-8 lg:p-16 border-r border-white/5 flex flex-col justify-between relative overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-grid-f4a opacity-5 pointer-events-none" />
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8 lg:mb-12">
               <div className="w-12 h-12 rounded-2xl bg-decensat flex items-center justify-center text-black shadow-glow-sm transform -rotate-6"><Rocket size={24} /></div>
               <div>
                  <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] font-mono">INTAKE_ENGINE_v3.0</div>
                  <span className="text-white font-black text-xl uppercase tracking-tighter">L2L_Audit</span>
               </div>
            </div>
            <div className="space-y-6 lg:space-y-8">
              {['basics', 'roles', 'proof', 'modifiers', 'outcome'].map((s, i) => {
                const stepIdx = ['basics', 'roles', 'proof', 'modifiers', 'calculating', 'outcome'].indexOf(currentStep);
                const isActive = currentStep === s;
                const isDone = stepIdx > i;
                return (
                  <div key={s} className={`flex items-center gap-6 transition-all duration-500 ${isActive ? 'translate-x-2' : ''}`}>
                    <div className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center font-mono text-[10px] font-black transition-all ${isDone ? 'bg-decensat border-decensat text-black' : isActive ? 'bg-decensat/10 border-decensat text-decensat shadow-glow-sm' : 'border-white/10 text-slate-700'}`}>
                      {isDone ? '✓' : `0${i+1}`}
                    </div>
                    <span className={`text-[11px] font-black uppercase tracking-[0.2em] ${isActive ? 'text-white' : isDone ? 'text-slate-400' : 'text-slate-700'}`}>
                      {s.replace('_', ' ')}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="relative z-10 pt-8 border-t border-white/5 hidden lg:block">
             <div className="flex items-center gap-3 text-slate-700">
                <ShieldCheck size={16} />
                <span className="text-[9px] font-black uppercase tracking-[0.5em] font-mono">Verification Nodes Active</span>
             </div>
          </div>
        </div>

        <div className="flex-1 p-6 sm:p-14 lg:p-20 flex flex-col justify-start sm:justify-center relative bg-zinc-950 overflow-y-auto custom-scrollbar">
          {isSyncing && <ProtocolSyncOverlay message="Broadcasting_Signal_Vectors..." />}
          {currentStep === 'basics' && (
            <div className="space-y-8 lg:space-y-10 animate-in slide-in-from-right-8 duration-700">
              <div className="space-y-4">
                <h3 className="text-3xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-none italic">Venture <span className="text-decensat not-italic">Readiness</span></h3>
                <p className="text-sm sm:text-base text-slate-400 font-bold uppercase tracking-tight max-w-md">Establishing initial alignment with the L2L execution logic.</p>
              </div>
              <div className="space-y-6 lg:space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-4">Legal Name</label>
                    <input 
                      type="text" 
                      value={form.name}
                      onChange={(e) => setForm({...form, name: e.target.value})}
                      placeholder="NAME_SURNAME"
                      className="w-full bg-black border-4 border-white/5 rounded-2xl p-5 text-lg font-black text-white focus:border-decensat/40 outline-none transition-all font-mono"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-4">Sync Email</label>
                    <input 
                      type="email" 
                      value={form.email}
                      onChange={(e) => setForm({...form, email: e.target.value})}
                      placeholder="PROTOCOL_ADDRESS"
                      className="w-full bg-black border-4 border-white/5 rounded-2xl p-5 text-lg font-black text-white focus:border-decensat/40 outline-none transition-all font-mono"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-4">Institutional Protocol Pre-Check</label>
                  <div className="grid gap-4">
                    <button onClick={() => setForm({...form, requiresPay: !form.requiresPay})} className={`p-4 sm:p-6 rounded-3xl border-2 flex items-center justify-between transition-all ${form.requiresPay ? 'bg-rose-500/10 border-rose-500/40 text-rose-400' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'}`}>
                      <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-left">Requires guaranteed immediate salary</span>
                      <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center ${form.requiresPay ? 'bg-rose-500 border-rose-500' : 'border-white/10'}`}>
                        {form.requiresPay && <X size={14} className="text-white" strokeWidth={4} />}
                      </div>
                    </button>
                    <button onClick={() => setForm({...form, refusesUnpaid: !form.refusesUnpaid})} className={`p-4 sm:p-6 rounded-3xl border-2 flex items-center justify-between transition-all ${form.refusesUnpaid ? 'bg-rose-500/10 border-rose-500/40 text-rose-400' : 'bg-white/5 border-white/10 text-slate-400 hover:border-white/20'}`}>
                      <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-left">Refuses unpaid/stipend-based experience</span>
                      <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center ${form.refusesUnpaid ? 'bg-rose-500 border-rose-500' : 'border-white/10'}`}>
                        {form.refusesUnpaid && <X size={14} className="text-white" strokeWidth={4} />}
                      </div>
                    </button>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => handleStepTransition('roles')}
                disabled={!form.name || !form.email}
                className="w-full py-6 lg:py-7 bg-decensat text-black font-black uppercase text-[11px] tracking-[0.4em] rounded-[2rem] shadow-glow-md flex items-center justify-center gap-4 active:scale-95 transition-all transform-gpu disabled:opacity-20 mt-4"
              >
                INITIALIZE_ROLE_SYNC <ArrowRight size={20} strokeWidth={3} />
              </button>
            </div>
          )}

          {currentStep === 'roles' && (
            <div className="space-y-8 lg:space-y-10 animate-in slide-in-from-right-8 duration-700">
              <div className="space-y-4">
                <h3 className="text-3xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-none">Identity <span className="text-decensat">Vector</span></h3>
                <p className="text-sm sm:text-base text-slate-400 font-bold uppercase tracking-tight">Select your primary execution role(s).</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ROLES.map((role) => (
                  <button key={role.id} onClick={() => {
                    const nextRoles = form.selectedRoles.includes(role.id) ? form.selectedRoles.filter(r => r !== role.id) : [...form.selectedRoles, role.id];
                    setForm({...form, selectedRoles: nextRoles});
                  }} className={`p-4 sm:p-6 rounded-[2rem] border-4 transition-all text-left flex items-start gap-4 sm:gap-5 relative overflow-hidden group ${form.selectedRoles.includes(role.id) ? 'bg-decensat border-decensat text-black shadow-glow-sm translate-y-[-4px]' : 'bg-white/5 border-white/5 text-slate-400 hover:border-decensat/40'}`}>
                    <div className={`p-2 sm:p-3 rounded-xl border-2 shrink-0 ${form.selectedRoles.includes(role.id) ? 'bg-black/10 border-black/20' : 'bg-black/40 border-white/10'}`}><role.icon size={20} /></div>
                    <div>
                      <div className="font-black text-xs sm:text-sm uppercase tracking-tight mb-1">{role.label}</div>
                      <div className={`text-[8px] sm:text-[9px] font-bold uppercase tracking-widest opacity-60 ${form.selectedRoles.includes(role.id) ? 'text-black' : 'text-slate-500'}`}>{role.desc}</div>
                    </div>
                    {form.selectedRoles.includes(role.id) && <Check size={16} className="absolute top-4 right-4" strokeWidth={4} />}
                  </button>
                ))}
              </div>
              <div className="flex gap-4">
                 <button onClick={() => setCurrentStep('basics')} className="px-6 sm:px-10 py-5 sm:py-7 text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 hover:text-white transition-colors">BACK</button>
                 <button onClick={() => handleStepTransition('proof')} disabled={form.selectedRoles.length === 0} className="flex-1 py-5 sm:py-7 bg-decensat text-black font-black uppercase text-xs tracking-[0.4em] rounded-[2rem] shadow-glow-md flex items-center justify-center gap-4 active:scale-95 transition-all disabled:opacity-20">SYNC_EVIDENCE <ArrowRight size={20} strokeWidth={3} /></button>
              </div>
            </div>
          )}

          {currentStep === 'proof' && (
            <div className="space-y-8 lg:space-y-10 animate-in slide-in-from-right-8 duration-700">
              <div className="space-y-4">
                <h3 className="text-3xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-none">Execution <span className="text-decensat">Proof</span></h3>
                <p className="text-sm sm:text-base text-slate-400 font-bold uppercase tracking-tight">Signal verification requires deterministic proof of work.</p>
              </div>
              <div className="space-y-6">
                {form.selectedRoles.some(r => ['CORE_CODER', 'BUILDER_FULL_STACK', 'BUILDER_BLOCKCHAIN'].includes(r)) && (
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-4 flex items-center gap-2"><Github size={12}/> GitHub Repository / Smart Contract Repo</label>
                    <input type="url" value={form.githubUrl} onChange={(e) => setForm({...form, githubUrl: e.target.value})} placeholder="https://github.com/..." className="w-full bg-black border-4 border-white/5 rounded-2xl p-5 text-sm font-bold text-white focus:border-decensat/40 outline-none transition-all font-mono" />
                  </div>
                )}
                {form.selectedRoles.some(r => ['DROPOUT_INNOVATOR', 'PROJECT_LEAD'].includes(r)) && (
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-4 flex items-center gap-2"><Briefcase size={12}/> Portfolio / Project Manifest URL</label>
                    <input type="url" value={form.portfolioUrl} onChange={(e) => setForm({...form, portfolioUrl: e.target.value})} placeholder="https://portfolio.io/..." className="w-full bg-black border-4 border-white/5 rounded-2xl p-5 text-sm font-bold text-white focus:border-decensat/40 outline-none transition-all font-mono" />
                  </div>
                )}
                {form.selectedRoles.includes('CULTURE_BUILDER') && (
                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-4">Follower Count</label>
                        <input type="number" value={form.followers || ''} onChange={(e) => setForm({...form, followers: Number(e.target.value)})} placeholder="e.g. 5000" className="w-full bg-black border-4 border-white/5 rounded-2xl p-5 text-lg font-black text-white focus:border-decensat/40 outline-none transition-all font-mono" />
                     </div>
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-slate-600 uppercase tracking-widest ml-4">Avg Engagement (%)</label>
                        <input type="number" value={form.engagement || ''} onChange={(e) => setForm({...form, engagement: Number(e.target.value)})} placeholder="e.g. 5" className="w-full bg-black border-4 border-white/5 rounded-2xl p-5 text-lg font-black text-white focus:border-decensat/40 outline-none transition-all font-mono" />
                     </div>
                  </div>
                )}
              </div>
              <div className="flex gap-4">
                <button onClick={() => setCurrentStep('roles')} className="px-6 sm:px-10 py-5 sm:py-7 text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 hover:text-white transition-colors">BACK</button>
                <button onClick={() => handleStepTransition('modifiers')} className="flex-1 py-5 sm:py-7 bg-decensat text-black font-black uppercase text-xs tracking-[0.4em] rounded-[2rem] shadow-glow-md flex items-center justify-center gap-4 active:scale-95 transition-all">APPLY_MODIFIERS <ArrowRight size={20} strokeWidth={3} /></button>
              </div>
            </div>
          )}

          {currentStep === 'modifiers' && (
             <div className="space-y-8 lg:space-y-10 animate-in slide-in-from-right-8 duration-700">
                <div className="space-y-4">
                  <h3 className="text-3xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-none italic">Signal <span className="text-decensat not-italic">Amplifiers</span></h3>
                  <p className="text-sm sm:text-base text-slate-400 font-bold uppercase tracking-tight">Applying modifiers to your reputation percentile.</p>
                </div>
                <div className="grid gap-4 lg:gap-6">
                  <div className="p-6 lg:p-8 bg-white/5 border-2 border-white/10 rounded-[2.5rem] flex flex-col sm:flex-row items-center justify-between gap-4 group">
                    <div className="flex items-center gap-4 sm:gap-6 w-full">
                       <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-black flex items-center justify-center text-blue-400 border border-white/10 shadow-xl group-hover:scale-110 transition-transform"><Globe size={24} /></div>
                       <div>
                          <div className="text-[9px] sm:text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Language Fluency</div>
                          <div className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">Native Protocols Spoken</div>
                       </div>
                    </div>
                    <select value={form.languages} onChange={(e) => setForm({...form, languages: Number(e.target.value)})} className="w-full sm:w-auto bg-black border-2 border-white/10 rounded-xl px-6 py-3 font-mono font-black text-decensat outline-none focus:border-decensat">
                      <option value={1}>1 Language</option>
                      <option value={2}>2 Languages (+2.5%)</option>
                      <option value={3}>3+ Languages (+5.5%)</option>
                    </select>
                  </div>
                  <div className="p-6 lg:p-8 bg-white/5 border-2 border-white/10 rounded-[2.5rem] flex flex-col sm:flex-row items-center justify-between gap-4 group">
                    <div className="flex items-center gap-4 sm:gap-6 w-full">
                       <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-black flex items-center justify-center text-amber-500 border border-white/10 shadow-xl group-hover:scale-110 transition-transform"><Trophy size={24} /></div>
                       <div>
                          <div className="text-[9px] sm:text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Hackathon Participation</div>
                          <div className="text-lg sm:text-xl font-black text-white uppercase tracking-tight">Verified Technical Events</div>
                       </div>
                    </div>
                    <select value={form.hackathons} onChange={(e) => setForm({...form, hackathons: Number(e.target.value)})} className="w-full sm:w-auto bg-black border-2 border-white/10 rounded-xl px-6 py-3 font-mono font-black text-decensat outline-none focus:border-decensat">
                      <option value={0}>None</option>
                      <option value={1}>1-2 Events (+5%)</option>
                      <option value={3}>3+ Events (+12%)</option>
                    </select>
                  </div>
                  <button onClick={() => setForm({...form, githubVerified: !form.githubVerified})} className={`p-6 lg:p-8 rounded-[2.5rem] border-2 flex items-center justify-between transition-all group ${form.githubVerified ? 'bg-decensat border-decensat text-black' : 'bg-white/5 border-white/10 text-slate-400 hover:border-decensat/30'}`}>
                    <div className="flex items-center gap-4 sm:gap-6">
                       <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center border shadow-xl group-hover:scale-110 transition-transform ${form.githubVerified ? 'bg-black text-decensat border-black/20' : 'bg-black text-slate-600 border-white/10'}`}><Github size={24} /></div>
                       <div className="text-left">
                          <div className={`text-[9px] sm:text-[10px] font-black uppercase tracking-widest mb-1 ${form.githubVerified ? 'text-black/60' : 'text-slate-500'}`}>Automated Signal</div>
                          <div className="text-lg sm:text-xl font-black uppercase tracking-tight">Verified GitHub Contribution Log (+10%)</div>
                       </div>
                    </div>
                    {form.githubVerified && <CheckCircle2 size={24} strokeWidth={3} />}
                  </button>
                </div>
                <div className="flex gap-4 mt-6">
                  <button onClick={() => setCurrentStep('proof')} className="px-6 sm:px-10 py-5 sm:py-7 text-[10px] font-black uppercase tracking-[0.4em] text-slate-600 hover:text-white transition-colors">BACK</button>
                  <button onClick={() => handleStepTransition('calculating')} className="flex-1 py-5 sm:py-7 bg-decensat text-black font-black uppercase text-xs tracking-[0.4em] rounded-[2rem] shadow-glow-md flex items-center justify-center gap-4 active:scale-95 transition-all">FINALIZE_SIGNAL <ArrowRight size={20} strokeWidth={3} /></button>
                </div>
               </div>
            )}

            {currentStep === 'outcome' && (
              <div className="text-center py-12 animate-in zoom-in-95 duration-1000 space-y-12 h-full flex flex-col justify-center">
                 {outcome === 'ACCEPT' && (
                   <>
                     <div className="w-24 h-24 sm:w-32 sm:h-32 bg-decensat rounded-[3rem] flex items-center justify-center text-black mx-auto shadow-glow-md border-[6px] border-white/10 relative">
                       <UserCheck size={64} strokeWidth={3} />
                       <div className="absolute -top-2 -right-2 w-8 h-8 bg-black rounded-full flex items-center justify-center border-2 border-white/10">
                         <Sparkles size={16} className="text-decensat" />
                       </div>
                     </div>
                     <div className="space-y-6">
                       <h3 className="text-4xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-none italic">SIGNAL <br/> <span className="text-decensat not-italic">ACCEPTED.</span></h3>
                       <p className="text-base sm:text-xl text-slate-400 font-bold max-w-xl mx-auto uppercase tracking-tight">Qualified for L2LaunchPad. Verified Node ID Active.</p>
                     </div>
                   </>
                 )}
                 {outcome === 'REDIRECT' && (
                   <>
                     <div className="w-24 h-24 sm:w-32 sm:h-32 bg-blue-600 rounded-[3rem] flex items-center justify-center text-white mx-auto shadow-[0_0_60px_rgba(37,99,235,0.4)] border-[6px] border-white/10">
                       <Users size={64} strokeWidth={3} />
                     </div>
                     <div className="space-y-6">
                       <h3 className="text-4xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-none italic">SIGNAL <br/> <span className="text-blue-500 not-italic">REDIRECT.</span></h3>
                       <p className="text-base sm:text-xl text-slate-400 font-bold max-w-xl mx-auto uppercase tracking-tight">Reputation cluster mismatch. Routing to Guided Team-Matching Pool.</p>
                     </div>
                   </>
                 )}
                 {outcome === 'DECLINE' && (
                   <>
                     <div className="w-24 h-24 sm:w-32 sm:h-32 bg-rose-600 rounded-[3rem] flex items-center justify-center text-white mx-auto shadow-[0_0_60px_rgba(225,29,72,0.4)] border-[6px] border-white/10">
                       <ShieldAlert size={64} strokeWidth={3} />
                     </div>
                     <div className="space-y-6">
                       <h3 className="text-4xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-none italic">SIGNAL <br/> <span className="text-rose-600 not-italic">DECLINED.</span></h3>
                       <p className="text-base sm:text-xl text-slate-400 font-bold max-w-xl mx-auto uppercase tracking-tight">Protocol misalignment. Ineligibility recorded due to Current Applicant Mis-Alignment.</p>
                     </div>
                   </>
                 )}
                 <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <button onClick={onClose} className="w-full sm:w-auto px-12 py-6 bg-white text-black font-black uppercase text-xs tracking-[0.4em] rounded-2xl hover:bg-decensat transition-all shadow-xl active:scale-95">
                      {outcome === 'DECLINE' ? 'EXIT_PROTOCOL' : 'COMPLETE_HANDSHAKE'}
                    </button>
                    {(outcome === 'ACCEPT' || outcome === 'REDIRECT') && (
                      <button className="w-full sm:w-auto px-12 py-6 bg-white/5 border-2 border-white/10 text-white font-black uppercase text-xs tracking-[0.4em] rounded-2xl hover:bg-white/10 transition-all flex items-center gap-4">
                        VIEW_TEAM_POOL <ArrowRight size={16} />
                      </button>
                    )}
                 </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

const KnowledgeCapsule = memo(({ persona, onClose }: { persona: Persona, onClose: () => void }) => {
  if (!persona) return null;

  const content = {
    parent: {
      title: "Parent Intelligence Node",
      subtitle: "ENGINEERING_EARNINGS_TRAJECTORY",
      icon: HeartHandshake,
      color: "text-rose-400",
      sections: [
        { label: "MISSION", text: "We do not promise jobs. We engineer readiness, capability, and leverage early, so earnings compound later." },
        { label: "ROI_LOGIC", text: "By age 23, your child should be meaningfully ahead of peers in readiness and earning potential." },
        { label: "SAFETY", text: "Structured participation, supervised internships, and zero financial risk exposure." }
      ]
    },
    enterprise: {
      title: "Enterprise Partner Node",
      subtitle: "RISK_MITIGATION_PROTOCOL",
      icon: Building2,
      color: "text-blue-400",
      sections: [
        { label: "VALUE_PROP", text: "Reduced hiring risk through verified early talent with real execution history." },
        { label: "EXPOSURE", text: "Ethical, structured exposure to emerging technologies including AI automation." },
        { label: "ALIGNMENT", text: "Establishing a verified reputation ledger for long-term talent strategy." }
      ]
    },
    advisor: {
      title: "University Advisor Node",
      subtitle: "CREDENTIAL_ALIGNMENT_SYNC",
      icon: GraduationCap,
      color: "text-decensat",
      sections: [
        { label: "OBJECTIVE", text: "Equip students with verifiable professional experience to accelerate earnings." },
        { label: "DIFFERENTIATION", text: "Two-year readiness advantage over peers relying only on academic records." },
        { label: "LIMITATIONS", text: "Focused on execution and capability, not academic credentials alone." }
      ]
    }
  }[persona];

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-xl animate-in fade-in duration-500" onClick={onClose} />
      <div className="w-full max-w-2xl bg-zinc-950 border-4 border-white/5 rounded-[3rem] p-10 lg:p-14 relative z-10 shadow-[0_64px_128px_-32px_rgba(0,0,0,1)] animate-in zoom-in-95 duration-500 overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-[0.02] pointer-events-none transform rotate-12"><content.icon size={240} /></div>
        <div className="flex justify-between items-start mb-12 relative z-10">
          <div className="flex items-center gap-6">
            <div className={`w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${content.color} shadow-2xl`}><content.icon size={32} /></div>
            <div>
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] mb-1 font-mono">{content.subtitle}</div>
              <h4 className="text-2xl font-black text-white uppercase tracking-tighter">{content.title}</h4>
            </div>
          </div>
          <button onClick={onClose} className="p-3 text-slate-500 hover:text-white transition-all bg-white/5 rounded-xl border border-white/10"><X size={20} /></button>
        </div>
        <div className="space-y-8 relative z-10">
          {content.sections.map((s, i) => (
            <div key={i} className="space-y-2">
              <div className="text-[9px] font-black text-slate-600 uppercase tracking-[0.5em]">{s.label}</div>
              <p className="text-base font-bold text-slate-300 leading-relaxed uppercase tracking-tight italic border-l-2 border-white/10 pl-6">{s.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex items-center justify-between opacity-40">
           <div className="text-[8px] font-black text-slate-500 uppercase tracking-[0.6em] font-mono">REPOSITORY_ACCESS: v1.0.4_HARDENED</div>
           <ShieldCheck size={16} className={content.color} />
        </div>
      </div>
    </div>
  );
});

const Learn2LaunchPathway: React.FC = () => {
  const [activePersona, setActivePersona] = useState<Persona>(null);
  const [showIntake, setShowIntake] = useState(false);

  return (
    <section id="learn-to-launch" className="py-12 lg:py-24 bg-transparent relative overflow-hidden transition-all duration-700">
      {activePersona && <KnowledgeCapsule persona={activePersona} onClose={() => setActivePersona(null)} />}
      {showIntake && <IntakeModal onClose={() => setShowIntake(false)} />}
      
      <div className="absolute inset-0 bg-grid-f4a opacity-5 pointer-events-none" />
      
      <div className="max-w-[1920px] mx-auto relative z-10 px-4 lg:px-8">
        <div className="mb-16 flex flex-col gap-8 border-l-[8px] border-decensat pl-8 animate-in slide-in-from-left duration-700">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-12">
            <div className="inline-flex items-center gap-4 px-6 py-2.5 rounded-full bg-white/5 border border-white/10 text-slate-500 text-[9px] font-black uppercase tracking-[0.4em] shadow-2xl w-fit">
              <Rocket size={14} className="text-decensat animate-pulse" />
              <span>LEARN_2_LAUNCH_v3.0</span>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="text-[8px] font-black text-slate-700 uppercase tracking-widest mr-2 font-mono">STAKEHOLDER_NODES:</span>
              <button onClick={() => setActivePersona('parent')} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-500 hover:text-rose-400 hover:border-rose-400/30 transition-all group" title="Parent Knowledge Base"><HeartHandshake size={14} /></button>
              <button onClick={() => setActivePersona('enterprise')} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-500 hover:text-blue-400 hover:border-blue-400/30 transition-all" title="Enterprise Knowledge Base"><Building2 size={14} /></button>
              <button onClick={() => setActivePersona('advisor')} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-500 hover:text-decensat hover:border-decensat/30 transition-all" title="University Knowledge Base"><GraduationCap size={14} /></button>
            </div>
          </div>
          
          <div className="max-w-4xl">
            <h2 className="text-3xl lg:text-5xl font-black text-white mb-2 tracking-tighter uppercase leading-none">Credentialed <span className="text-decensat italic">On-Ramp</span></h2>
            <p className="text-lg lg:text-2xl text-slate-400 font-bold uppercase tracking-tight leading-relaxed">WHERE PRE-CAREER LEARNERS ESTABLISH REPUTATION, SYSTEMATICALLY, ENGINEERING L2L EARNINGS PATHWAYS</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative mt-12">
          {PHASES.map((phase) => (
            <div key={phase.id} className="relative z-10 bg-black border-2 border-white/5 p-8 lg:p-10 rounded-[2.5rem] group hover:border-decensat/40 transition-all duration-500 flex flex-col items-center text-center shadow-xl transform-gpu hover:-translate-y-2">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border-2 border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-12 group-hover:bg-decensat transition-all duration-500 shadow-2xl">
                <phase.icon size={28} className="text-decensat group-hover:text-black transition-colors" />
              </div>
              <div className="text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-3 font-mono">PHASE_0{phase.id}</div>
              <h3 className="text-white font-black text-lg sm:text-xl mb-4 uppercase tracking-tight">{phase.title}</h3>
              <p className="text-[11px] sm:text-xs text-slate-500 font-bold leading-relaxed uppercase tracking-tight">{phase.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 lg:mt-20 p-8 lg:p-16 rounded-[3.5rem] bg-zinc-950 border-4 border-white/5 text-white flex flex-col md:flex-row items-center justify-between gap-12 shadow-[0_64px_128px_-32px_rgba(0,0,0,1)] relative overflow-hidden group transform-gpu">
           <div className="absolute top-0 right-0 p-12 opacity-[0.02] group-hover:scale-110 transition-transform duration-[2000ms] pointer-events-none"><ShieldCheck size={280} /></div>
           <div className="flex items-center gap-6 lg:gap-10 relative z-10 max-w-2xl">
              <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-[2rem] bg-decensat flex items-center justify-center text-black shadow-[0_0_40px_rgba(163,230,53,0.3)] shrink-0 group-hover:rotate-6 transition-transform"><Activity size={32} strokeWidth={3} /></div>
              <div>
                 <h4 className="text-2xl lg:text-3xl font-black mb-3 tracking-tighter uppercase leading-tight">READY FOR PHASE TRANSITION?</h4>
                 <p className="text-slate-500 text-sm sm:text-base lg:text-lg font-bold uppercase tracking-tight">COMPLETION OF PHASE 4 ACTIVATES YOUR PERMANENT NODE ID WITHIN THE ASSURATIVE REPUTATION TALENT LAYER.</p>
              </div>
           </div>
           <button onClick={() => setShowIntake(true)} className="w-full md:w-auto px-10 lg:px-12 py-5 lg:py-6 rounded-2xl font-black text-[11px] uppercase tracking-[0.4em] transition-all shadow-2xl relative z-10 active:scale-95 flex items-center justify-center gap-4 bg-decensat text-black hover:bg-white">Execute Intake Engine <ChevronRight size={18} strokeWidth={3} /></button>
        </div>
      </div>
    </section>
  );
};

export default Learn2LaunchPathway;