import React, { useState, useEffect, useCallback, useRef } from 'react';
import { 
  Zap, ArrowRight, Loader2, 
  ShieldCheck, Network, Bot, 
  Mail, Fingerprint,
  Activity, X, ExternalLink,
  ShieldAlert, CreditCard, Check, MessageSquare, Calendar, Video,
  Cpu, FileText, Database, Target
} from 'lucide-react';
import { Project, ProjectStatus, AuthStage, Quote } from '../types';

type Step = 'initiation' | 'engagement_type' | 'intent' | 'regulation' | 'discipline' | 'data_boundary' | 'outcome' | 'auth_email' | 'auth_phone' | 'summary';

const STEPS: Step[] = ['initiation', 'engagement_type', 'intent', 'regulation', 'discipline', 'data_boundary', 'outcome', 'auth_email', 'auth_phone', 'summary'];

const STEP_LABELS: Record<Step, string> = {
  initiation: 'Protocol Start',
  engagement_type: 'Deployment Bundle',
  intent: 'Project Intent',
  regulation: 'Risk Profile',
  discipline: 'Tech Stack',
  data_boundary: 'Data Topology',
  outcome: 'Deliverables',
  auth_email: 'Email Verify',
  auth_phone: 'WhatsApp Auth',
  summary: 'Final Handshake'
};

const OTPInput = ({ length = 6, onComplete }: { length?: number, onComplete: (otp: string) => void }) => {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(""));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (value: string, index: number) => {
    const cleanValue = value.replace(/[^0-9]/g, "").slice(-1);
    if (!cleanValue && value !== "") return;

    const newOtp = [...otp];
    newOtp[index] = cleanValue;
    setOtp(newOtp);

    if (cleanValue && index < length - 1) {
      inputs.current[index + 1]?.focus();
    }

    if (newOtp.every(v => v !== "")) {
      onComplete(newOtp.join(""));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="flex gap-2 sm:gap-3 justify-center">
      {otp.map((data, index) => (
        <input
          key={index}
          ref={el => inputs.current[index] = el}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{1}"
          maxLength={1}
          value={data}
          onChange={e => handleChange(e.target.value, index)}
          onKeyDown={e => handleKeyDown(e, index)}
          onFocus={e => e.target.select()}
          className="w-10 h-14 sm:w-14 sm:h-18 lg:w-16 lg:h-20 bg-black/40 border-2 border-white/10 rounded-xl lg:rounded-2xl text-center text-xl sm:text-2xl font-black text-decensat focus:border-decensat outline-none transition-all shadow-inner transform-gpu"
        />
      ))}
    </div>
  );
};

const PrivyStripeBranding = () => (
  <div className="flex items-center gap-6 mt-12 pt-8 border-t border-white/5 opacity-50">
    <div className="flex items-center gap-2">
      <div className="w-5 h-5 bg-white rounded-md flex items-center justify-center text-black font-black text-[8px] italic">P</div>
      <span className="text-[9px] font-black text-white uppercase tracking-widest">Privy.io</span>
    </div>
    <div className="w-px h-3 bg-white/20" />
    <div className="flex items-center gap-2">
      <CreditCard size={14} className="text-blue-500" />
      <span className="text-[9px] font-black text-white uppercase tracking-widest">Stripe Ecosystem</span>
    </div>
  </div>
);

const ProtocolSyncOverlay = ({ message = "Establishing_Privy_Handshake..." }: { message?: string }) => (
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

const SegmentedProgress = ({ activeStepIndex }: { activeStepIndex: number }) => (
  <div className="flex gap-2 sm:gap-4 w-full mb-6 lg:mb-10">
    {STEPS.map((s, i) => {
      const isCompleted = i < activeStepIndex;
      const isActive = i === activeStepIndex;
      return (
        <div key={s} className="flex-1 group/seg flex flex-col gap-3">
          <div className="h-1.5 sm:h-2 rounded-full relative overflow-hidden bg-white/5 border border-white/5 shadow-inner transition-all duration-500">
            <div 
              className={`h-full transition-all duration-1000 ease-expo ${
                isCompleted ? 'bg-decensat/40' : isActive ? 'bg-decensat shadow-glow-md' : 'bg-transparent'
              }`}
              style={{ width: isCompleted || isActive ? '100%' : '0%' }}
            />
          </div>
          <div className={`hidden lg:flex items-center gap-2 transition-all duration-500 ${isActive ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-20'}`}>
            <span className={`text-[9px] font-black font-mono tracking-widest ${isActive ? 'text-decensat' : 'text-slate-500'}`}>
              PH_{String(i).padStart(2, '0')}
            </span>
          </div>
        </div>
      );
    })}
  </div>
);

interface VaultSidebarProps {
  activeTab: 'materials' | 'history';
  setActiveTab: (tab: 'materials' | 'history') => void;
  currentStep: Step;
  activeStepIndex: number;
  handleJumpToStep: (index: number) => void;
}

const VaultSidebar: React.FC<VaultSidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  currentStep, 
  activeStepIndex, 
  handleJumpToStep 
}) => (
  <div className="h-full flex flex-col bg-[#020617] border-l border-white/5 transition-all duration-500 overflow-hidden relative transform-gpu">
    <div className="absolute inset-0 bg-grid-f4a opacity-5 pointer-events-none" />
    
    <div className="flex bg-black/40 border-b border-white/5 relative z-20">
      <button 
        onClick={() => setActiveTab('materials')}
        className={`flex-1 py-6 text-[9px] font-black uppercase tracking-[0.4em] transition-all border-b-4 ${activeTab === 'materials' ? 'text-decensat border-decensat' : 'text-slate-600 border-transparent hover:text-slate-400'}`}
      >
        Architecture
      </button>
      <button 
        onClick={() => setActiveTab('history')}
        className={`flex-1 py-6 text-[9px] font-black uppercase tracking-[0.4em] transition-all border-b-4 ${activeTab === 'history' ? 'text-decensat border-decensat' : 'text-slate-600 border-transparent hover:text-slate-400'}`}
      >
        Snapshots
      </button>
    </div>

    <div className="p-8 flex-1 flex flex-col relative z-10 overflow-y-auto custom-scrollbar">
      {activeTab === 'materials' ? (
        <div className="flex-1 space-y-6">
          <div className="flex items-center gap-4 mb-10 pb-6 border-b border-white/5">
            <div className="w-12 h-12 rounded-xl bg-decensat/5 border border-decensat/20 flex items-center justify-center text-decensat shadow-glow-sm shrink-0">
              <Network size={20} />
            </div>
            <div className="min-w-0">
              <h3 className="text-xs font-black text-white uppercase tracking-[0.2em]">Matrix Status</h3>
              <span className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.4em] block mt-1">LOCKED_SYNC_v4</span>
            </div>
          </div>

          <div className="space-y-2 relative">
             <div className="absolute left-[20px] top-6 bottom-6 w-[1.5px] bg-white/5" />
             {STEPS.map((s, i) => {
               const isActive = s === currentStep;
               const isCompleted = i < activeStepIndex;
               return (
                 <button 
                  key={s} 
                  onClick={() => handleJumpToStep(i)}
                  disabled={i > activeStepIndex + 1}
                  className={`w-full flex items-center gap-5 p-3.5 rounded-2xl transition-all group/step relative border-2 ${
                    isActive 
                      ? 'bg-decensat/5 border-decensat/30 opacity-100 translate-x-1' 
                      : isCompleted
                        ? 'border-transparent opacity-60 hover:opacity-100'
                        : 'border-transparent opacity-20'
                  }`}
                 >
                    <div className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-all duration-500 font-mono ${
                      isActive ? 'bg-decensat border-decensat text-black shadow-glow-md scale-105' : 
                      isCompleted ? 'bg-black border-decensat text-decensat' : 
                      'bg-black border-white/5 text-slate-700'
                    }`}>
                       {isCompleted ? <Check size={18} strokeWidth={4} /> : <span className="text-[10px] font-black">{String(i).padStart(2, '0')}</span>}
                    </div>
                    <div className="text-left flex-1 min-w-0">
                       <div className={`text-[9px] font-black uppercase tracking-[0.2em] transition-colors ${isActive ? 'text-decensat' : isCompleted ? 'text-white' : 'text-slate-500'}`}>
                         {STEP_LABELS[s]}
                       </div>
                    </div>
                    {isActive && <Activity size={12} className="text-decensat animate-pulse shrink-0" />}
                 </button>
               );
             })}
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col animate-in fade-in duration-500 py-12 text-center border-2 border-dashed border-white/5 rounded-3xl">
           <span className="text-slate-700 font-black text-[9px] uppercase tracking-widest">No active snapshots</span>
        </div>
      )}
    </div>
  </div>
);

const ProjectAssessmentHub: React.FC<{ onLogin?: (email: string) => void }> = ({ onLogin }) => {
  const [currentStep, setCurrentStep] = useState<Step>('initiation');
  const [projectStatus, setProjectStatus] = useState<ProjectStatus>('initiated');
  const [intent, setIntent] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [otpStage, setOtpStage] = useState<'input' | 'verify'>('input');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activeTab, setActiveTab] = useState<'materials' | 'history'>('materials');

  const activeStepIndex = STEPS.indexOf(currentStep);

  const isBusinessEmail = useCallback((email: string) => {
    const domain = email.split('@')[1];
    if (!domain) return false;
    const personalDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com', 'protonmail.com'];
    return !personalDomains.includes(domain.toLowerCase());
  }, []);

  const handleNext = useCallback(async () => {
    // STATE MACHINE TRANSITION: Initiated -> Assessment_Complete
    if (currentStep === 'outcome') {
        setProjectStatus('assessment_complete');
    }

    if (activeStepIndex < STEPS.length - 1) {
      setIsTransitioning(true);
      await new Promise(r => setTimeout(r, 600));
      setCurrentStep(STEPS[activeStepIndex + 1]);
      setIsTransitioning(false);
    }
  }, [activeStepIndex, currentStep]);

  const handleBack = useCallback(async () => {
    if (activeStepIndex > 0) {
      setIsTransitioning(true);
      await new Promise(r => setTimeout(r, 400));
      setCurrentStep(STEPS[activeStepIndex - 1]);
      setIsTransitioning(false);
    }
  }, [activeStepIndex]);

  const handleJumpToStep = useCallback((index: number) => {
    if (index <= activeStepIndex + 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentStep(STEPS[index]);
        setIsTransitioning(false);
      }, 500);
    }
  }, [activeStepIndex]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!email.includes('@')) {
      setAuthError('Invalid signal: Email malformed.');
      return;
    }
    if (!isBusinessEmail(email)) {
      setAuthError('Institutional Access Required: Please use a business domain.');
      return;
    }
    setIsAuthLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsAuthLoading(false);
    setOtpStage('verify');
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 8) return;
    setIsAuthLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsAuthLoading(false);
    setOtpStage('verify');
  };

  const handleOtpComplete = async (code: string) => {
    setIsAuthLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setIsAuthLoading(false);
    if (currentStep === 'auth_email') {
        setOtpStage('input');
        handleNext();
    } else if (currentStep === 'auth_phone') {
        // STATE MACHINE TRANSITION: Assessment_Complete -> Quote_Generated
        setProjectStatus('quote_generated');
        if (onLogin) onLogin(email);
        handleNext();
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'initiation':
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000 h-full flex flex-col justify-center">
            <div className="mb-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-l-[8px] border-decensat pl-8 animate-in slide-in-from-left duration-700">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center shadow-xl shrink-0 group">
                   <div className="group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700 text-decensat">
                      <ShieldCheck size={32} />
                   </div>
                </div>
                <div>
                  <h3 className="text-3xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tighter uppercase leading-none mb-2">Audit <span className="text-decensat italic">Protocol</span></h3>
                  <p className="text-slate-500 dark:text-slate-600 font-bold uppercase text-[9px] tracking-[0.4em] leading-relaxed">STATE: {projectStatus.toUpperCase()}</p>
                </div>
              </div>
            </div>
            <p className="text-xl lg:text-2xl text-slate-400 font-bold uppercase tracking-tight max-w-2xl mb-12 border-l-[1px] border-white/10 pl-8 ml-2">
              High-fidelity project ingestion & talent network synchronization. Initiate the deterministic handshake to begin.
            </p>
            <button onClick={handleNext} className="w-full lg:w-fit px-12 py-7 bg-decensat text-black font-black uppercase text-[10px] tracking-[0.4em] rounded-2xl hover:bg-white transition-all shadow-glow-md flex items-center justify-center gap-6 group active:scale-95 ml-2 transform-gpu">
              INITIATE_HANDSHAKE <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        );
      case 'auth_email':
        return (
          <div className="space-y-12 animate-in slide-in-from-right-8 duration-700 h-full flex flex-col justify-center max-w-2xl">
            <div className="space-y-4">
               <h3 className="text-3xl lg:text-5xl font-black text-white uppercase tracking-tighter leading-none">Privy <span className="text-decensat">Auth</span></h3>
               <p className="text-slate-500 font-bold uppercase text-[9px] tracking-[0.4em] font-mono">EMIT_SIGNAL_OTP_v4</p>
            </div>
            
            {otpStage === 'input' ? (
                <form onSubmit={handleAuthSubmit} className="space-y-8">
                    <div className="space-y-3">
                        <div className={`relative flex items-center bg-black/40 border-2 rounded-[2.5rem] p-4 transition-all focus-within:border-decensat/40 ${authError ? 'border-rose-500/40' : 'border-white/5'}`}>
                            <div className="w-16 h-16 rounded-2xl bg-zinc-900 flex items-center justify-center text-slate-500 shrink-0 shadow-xl"><Mail size={28} /></div>
                            <input 
                            type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                            placeholder="business_email@domain.com"
                            className="flex-1 bg-transparent px-8 py-4 text-xl font-black text-white focus:outline-none placeholder:text-slate-800 uppercase tracking-tight font-mono"
                            />
                        </div>
                        {authError && (
                            <div className="flex items-center gap-2 text-rose-500 text-[10px] font-black uppercase tracking-widest px-6 animate-in slide-in-from-top-2">
                            <ShieldAlert size={14} />
                            {authError}
                            </div>
                        )}
                    </div>
                    <button type="submit" disabled={isAuthLoading || !email.includes('@')} className="w-full py-8 bg-decensat disabled:opacity-30 text-black font-black uppercase text-[11px] tracking-[0.5em] rounded-2xl shadow-glow-md flex items-center justify-center gap-6 active:scale-95 transition-all transform-gpu">
                        {isAuthLoading ? (
                        <>TRANSMITTING_LINK... <Loader2 size={24} className="animate-spin" /></>
                        ) : (
                        <>SEND_OTP_TO_MAIL <ArrowRight size={20} /></>
                        )}
                    </button>
                </form>
            ) : (
                <div className="space-y-12 animate-in zoom-in-95 duration-500">
                    <div className="text-center space-y-4">
                        <div className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">ENTER_6_DIGIT_PROTOCOL_CODE</div>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Sent to: <span className="text-decensat">{email}</span></p>
                    </div>
                    <OTPInput onComplete={handleOtpComplete} />
                    <button onClick={() => setOtpStage('input')} className="w-full py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest hover:text-white transition-colors">Resend_Signal</button>
                </div>
            )}
            <PrivyStripeBranding />
          </div>
        );
      case 'auth_phone':
        return (
            <div className="space-y-12 animate-in slide-in-from-right-8 duration-700 h-full flex flex-col justify-center max-w-2xl">
              <div className="space-y-4">
                 <h3 className="text-3xl lg:text-5xl font-black text-white uppercase tracking-tighter leading-none">WhatsApp <span className="text-decensat">Uplink</span></h3>
                 <p className="text-slate-500 font-bold uppercase text-[9px] tracking-[0.4em] font-mono">TELEMETRY_ID_VERIFY_v4</p>
              </div>
              
              {otpStage === 'input' ? (
                  <form onSubmit={handlePhoneSubmit} className="space-y-8">
                      <div className="space-y-3">
                          <div className={`relative flex items-center bg-black/40 border-2 rounded-[2.5rem] p-4 transition-all focus-within:border-decensat/40 border-white/5`}>
                              <div className="w-16 h-16 rounded-2xl bg-green-950/40 border border-green-500/20 flex items-center justify-center text-green-500 shrink-0 shadow-xl"><MessageSquare size={28} /></div>
                              <input 
                              type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)}
                              placeholder="+1 (555) 000-0000"
                              className="flex-1 bg-transparent px-8 py-4 text-xl font-mono font-black text-white focus:outline-none placeholder:text-slate-800 tracking-tight"
                              />
                          </div>
                      </div>
                      <button type="submit" disabled={isAuthLoading || phone.length < 8} className="w-full py-8 bg-decensat disabled:opacity-30 text-black font-black uppercase text-[11px] tracking-[0.5em] rounded-2xl shadow-glow-md flex items-center justify-center gap-6 active:scale-95 transition-all transform-gpu">
                          {isAuthLoading ? (
                          <>SYNCING_WHATSAPP... <Loader2 size={24} className="animate-spin" /></>
                          ) : (
                          <>CONNECT_WHATSAPP <ArrowRight size={20} /></>
                          )}
                      </button>
                  </form>
              ) : (
                  <div className="space-y-12 animate-in zoom-in-95 duration-500">
                      <div className="text-center space-y-4">
                          <div className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em]">ENTER_6_DIGIT_PHONE_CODE</div>
                          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Sent via WhatsApp to: <span className="text-decensat">{phone}</span></p>
                      </div>
                      <OTPInput onComplete={handleOtpComplete} />
                      <button onClick={() => setOtpStage('input')} className="w-full py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest hover:text-white transition-colors">Resend_Voice_Signal</button>
                  </div>
              )}
              <div className="flex items-center gap-4 text-slate-600">
                  <ShieldCheck size={16} />
                  <span className="text-[9px] font-black uppercase tracking-[0.3em]">End-to-End Encrypted Handshake</span>
              </div>
            </div>
          );
      case 'summary':
        return (
          <div className="animate-in fade-in zoom-in-95 duration-1000 h-full flex flex-col justify-center max-w-6xl mx-auto w-full px-4 sm:px-0 py-12">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                {/* Left: Audit Locked Visualization */}
                <div className="lg:col-span-5 space-y-6 flex flex-col">
                    <div className="w-16 h-16 sm:w-20 lg:w-24 lg:h-24 rounded-[2rem] bg-decensat flex items-center justify-center text-black shadow-glow-md mb-2">
                        <Check size={32} strokeWidth={4} className="lg:size-[48px]" />
                    </div>
                    <div>
                        <h3 className="text-4xl lg:text-6xl font-black text-white uppercase tracking-tighter leading-none">Audit <br/><span className="text-decensat">Locked.</span></h3>
                        <p className="text-slate-500 font-black uppercase text-[10px] tracking-[0.5em] font-mono mt-2">PROJECT_STATE: {projectStatus.toUpperCase()}</p>
                    </div>
                    
                    <div className="p-8 bg-white/5 border-2 border-white/10 rounded-[2.5rem] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-4 opacity-10"><Fingerprint size={80} /></div>
                        <div className="text-[10px] font-black text-decensat uppercase tracking-[0.4em] mb-4 flex items-center gap-3">
                            <ShieldAlert size={14} /> AUTONOMOUS_QUOTATION
                        </div>
                        <div className="text-2xl font-black text-white tracking-tighter uppercase mb-2">NOT TO EXCEED</div>
                        <div className="text-5xl lg:text-6xl font-black font-mono text-white tracking-tighter shadow-glow-sm tabular-nums">$24,500.00</div>
                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-6 leading-relaxed">Principal-overseen guaranteed ceiling for initial node cluster orchestration. Deterministic rail price locked for 14 days.</p>
                    </div>
                </div>

                {/* Center/Right: Bundle Manifest & Call Booking */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                    <div className="bg-black/60 border-2 border-white/5 rounded-[3rem] p-8 lg:p-10 flex flex-col gap-8 shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                            <Database size={200} />
                        </div>
                        <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                           <div className="w-12 h-12 rounded-xl bg-decensat/10 flex items-center justify-center text-decensat"><Cpu size={24}/></div>
                           <h4 className="text-xl font-black text-white uppercase tracking-tight">Deterministic Bundle Manifest</h4>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                           {[
                             { icon: Target, label: 'Principal Lead', val: 'Assigned Node #842', color: 'text-decensat' },
                             { icon: Zap, label: 'Architecture', val: 'L2_Native_Protocol', color: 'text-blue-400' },
                             { icon: ShieldCheck, label: 'Audit Trail', val: 'Phase_Locked', color: 'text-emerald-400' },
                             { icon: FileText, label: 'Conveyance', val: 'IP_Protocol_Transfer', color: 'text-orange-400' }
                           ].map((item, i) => (
                             <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 group hover:border-decensat/30 transition-all">
                                <item.icon size={20} className={item.color} />
                                <div>
                                   <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{item.label}</div>
                                   <div className="text-xs font-black text-white uppercase tracking-tight">{item.val}</div>
                                </div>
                             </div>
                           ))}
                        </div>
                    </div>

                    <div className="bg-white border-2 border-white rounded-[3rem] p-8 lg:p-10 flex flex-col sm:flex-row items-center justify-between shadow-glow-md relative overflow-hidden group">
                        <div className="absolute inset-0 bg-black/5 pointer-events-none" />
                        <div className="flex items-center gap-6 relative z-10 mb-6 sm:mb-0">
                            <div className="w-16 h-16 rounded-2xl bg-black flex items-center justify-center text-decensat border-2 border-black/10 shadow-2xl">
                                <Calendar size={32} />
                            </div>
                            <div className="max-w-xs">
                                <h4 className="text-xl font-black text-black uppercase tracking-tighter">72h Strategy Call</h4>
                                <p className="text-black/60 text-[9px] font-black uppercase tracking-widest leading-relaxed mt-1">
                                    High-fidelity alignment required to synchronize build vectors. Principal: dev@decensatdesign.com
                                </p>
                            </div>
                        </div>

                        <a 
                            href="https://calendar.google.com/calendar/u/0/r/eventedit?text=Decensat+Institutional+Audit+Review&details=High-Fidelity+Strategy+Sync+for+Project+Node+Orchestration&location=Google+Meet&add=dev@decensatdesign.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full sm:w-auto py-5 px-10 bg-black text-white font-black uppercase text-[10px] tracking-[0.4em] rounded-2xl hover:bg-zinc-900 transition-all shadow-xl flex items-center justify-center gap-4 active:scale-95 group transform-gpu"
                        >
                            BOOK_CALL <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>
            </div>
          </div>
        );
      case 'intent':
        return (
          <div className="space-y-10 animate-in slide-in-from-right-8 duration-700 h-full flex flex-col justify-center">
            <div className="space-y-4">
               <h3 className="text-3xl lg:text-5xl font-black text-white uppercase tracking-tighter">Project <span className="text-decensat italic">Intent</span></h3>
               <p className="text-slate-500 font-bold uppercase text-[9px] tracking-[0.4em] font-mono">SIGNAL_DEFINITION_PHASE</p>
            </div>
            <div className="relative h-[250px] sm:h-[300px]">
              <textarea 
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                placeholder="Summarize the core technical objective..."
                className="w-full h-full bg-black/40 border-2 border-white/5 rounded-[2.5rem] p-8 sm:p-10 text-white text-lg sm:text-xl font-bold placeholder:text-slate-800 focus:border-decensat/30 outline-none resize-none shadow-inner transition-all uppercase tracking-tight"
              />
            </div>
            <div className="flex gap-4">
              <button onClick={handleBack} className="px-6 sm:px-8 py-5 sm:py-6 text-[9px] sm:text-[10px] font-black uppercase text-slate-600 hover:text-white transition-colors font-mono">Back</button>
              <button onClick={handleNext} disabled={intent.length < 10} className="flex-1 py-5 sm:py-6 bg-decensat disabled:opacity-30 text-black font-black uppercase tracking-[0.3em] rounded-2xl shadow-glow-md flex items-center justify-center gap-4 active:scale-95 transition-all transform-gpu">NEXT_PHASE <ArrowRight size={18} /></button>
            </div>
          </div>
        );
      default:
        return (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-10">
             <Activity size={40} className="text-slate-800 animate-pulse" />
             <div className="space-y-2">
                <h4 className="text-2xl font-black text-slate-600 uppercase tracking-tighter">Phase_Sync_Active</h4>
                <p className="text-[9px] font-black text-slate-700 uppercase tracking-[0.4em] font-mono">Awaiting protocol bypass or manual input</p>
             </div>
             <button onClick={handleNext} className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all active:scale-95 transform-gpu font-mono">Force_Next_Node</button>
          </div>
        );
    }
  };

  return (
    <div id="project-assessment" className="min-h-[calc(100vh-112px)] bg-[#020617] flex flex-col lg:flex-row relative overflow-hidden py-12 lg:py-20">
      <div className="absolute inset-0 bg-grid-f4a opacity-10 pointer-events-none" />
      
      <div className="flex-1 flex flex-col relative z-10 min-w-0 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto w-full">
        <div className="flex flex-col shrink-0 mb-8 sm:mb-12">
          <SegmentedProgress activeStepIndex={activeStepIndex} />
        </div>

        <div className="flex-1 relative overflow-hidden">
          <div className={`h-full transition-all duration-700 ease-expo transform-gpu ${isTransitioning ? 'opacity-0 scale-[0.98] translate-y-4' : 'opacity-100 scale-100'}`}>
            {renderStepContent()}
          </div>
          {isTransitioning && <ProtocolSyncOverlay />}
        </div>
      </div>

      <div className="hidden xl:block w-[380px] shrink-0 border-l border-white/5">
        <VaultSidebar 
          activeTab={activeTab} setActiveTab={setActiveTab}
          currentStep={currentStep} activeStepIndex={activeStepIndex}
          handleJumpToStep={handleJumpToStep}
        />
      </div>
    </div>
  );
};

export default ProjectAssessmentHub;