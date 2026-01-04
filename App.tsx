import React, { useState, useRef, useEffect, useCallback, useMemo, memo } from 'react';
import AdminSidebar from './components/AdminSidebar';
import Hero from './components/Hero';
import PricingTiers from './components/PricingTiers';
import ExecutionIndexPortfolio from './components/ExecutionIndexPortfolio';
import AiSolutionsSection from './components/AiSolutionsSection';
import SuccessList from './components/SuccessList';
import HelpSection from './components/HelpSection';
import SovereignFooter from './components/SovereignFooter';
import ProjectAssessmentHub from './components/ProjectAssessmentHub';
import UserConsole from './components/UserConsole';
import AdminOpsDashboard from './components/AdminOpsDashboard';
// Missing import for Learn2LaunchPathway component
import Learn2LaunchPathway from './components/Learn2LaunchPathway';
import { Menu, Radio, User as UserIcon, BookOpen, ChevronRight, Fingerprint, Zap, ShieldCheck, Target, Activity } from 'lucide-react';
import { UserProfile, AuthStage } from './core/types';
import { SERVICE_TIERS } from './core/constants';

const ScrollProgressBar = memo(({ containerRef }: { containerRef: React.RefObject<HTMLElement> }) => {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const scrolled = (scrollTop / (scrollHeight - clientHeight)) * 100;
      setProgress(scrolled);
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [containerRef]);
  return (
    <div className="fixed top-0 left-0 w-full h-[3px] z-[9999] bg-white/5 pointer-events-none">
      <div className="h-full bg-decensat shadow-[0_0_20px_#a3e635] transition-all duration-150 ease-out will-change-[width]" style={{ width: `${progress}%` }} />
    </div>
  );
});

const StickyHeader = memo(({ containerRef, onMenuClick, onLogoClick, onAuditClick, onConsoleClick, currentUser, activeSection, navLinks }: any) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [systemTime, setSystemTime] = useState('');
  useEffect(() => {
    const updateTime = () => setSystemTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
    updateTime();
    const timer = setInterval(updateTime, 60000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleScroll = () => setIsScrolled(el.scrollTop > 40);
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [containerRef]);
  return (
    <header className={`h-20 lg:h-28 flex items-center justify-between px-6 sm:px-12 lg:px-20 z-[100] sticky top-0 transition-all duration-700 ease-expo ${isScrolled ? 'bg-slate-950/85 backdrop-blur-3xl border-b border-white/5' : 'bg-transparent'}`}>
      <div className="flex items-center gap-6 shrink-0">
        <button onClick={onMenuClick} className="p-3 text-white hover:text-decensat transition-all rounded-2xl bg-white/5 border border-white/10 active:scale-95"><Menu size={22} /></button>
        <button onClick={onLogoClick} className="flex items-center gap-4 group cursor-pointer transform-gpu active:scale-95">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-black italic shadow-xl">D3</div>
          <div className="hidden lg:flex flex-col text-left leading-none">
            <span className="text-white font-black text-lg uppercase tracking-tighter group-hover:text-decensat transition-colors">Decensat</span>
            <span className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.4em] font-mono mt-1">SYS_v4.5.2</span>
          </div>
        </button>
      </div>
      <nav className="hidden xl:flex bg-black/40 border border-white/10 rounded-full backdrop-blur-2xl p-1.5">
        <ul className="flex items-center gap-1">
          {navLinks.map((link: any) => (
            <li key={link.id}>
              <button onClick={() => link.onNavigate(link.id)} className={`text-[10px] font-black uppercase tracking-widest relative px-7 py-3.5 rounded-full flex items-center gap-3 overflow-hidden ${activeSection === link.id ? 'text-black' : 'text-slate-400 hover:text-white'}`}>
                {activeSection === link.id && <div className="absolute inset-0 bg-decensat rounded-full shadow-[0_0_20px_rgba(163,230,53,0.5)]" />}
                <link.icon size={14} className="relative z-10" />
                <span className="relative z-10">{link.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex items-center gap-6 lg:gap-12 shrink-0">
        <div className="hidden md:flex items-center gap-10 pr-10 border-r border-white/10">
          <div className="flex flex-col items-end">
             <div className="flex items-center gap-2.5">
               <Radio size={12} className="text-decensat animate-pulse" />
               <span className="text-[11px] text-white font-mono font-black tracking-[0.2em]">{systemTime}</span>
             </div>
          </div>
          {currentUser && (
             <button onClick={onConsoleClick} className="flex items-center gap-4 group active:scale-95">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center"><Fingerprint size={16} className="text-decensat" /></div>
                <span className="text-[9px] font-black text-white uppercase tracking-[0.2em]">SRT_{currentUser.srt}</span>
             </button>
          )}
        </div>
        <button onClick={currentUser ? onConsoleClick : onAuditClick} className="group h-13 lg:h-15 px-8 lg:px-14 rounded-2xl text-[10px] font-black text-black bg-decensat hover:bg-white transition-all flex items-center justify-center gap-5 uppercase tracking-[0.4em] shadow-[0_16px_40px_-8px_rgba(163,230,53,0.6)] active:scale-95 transform-gpu">
           {currentUser ? <UserIcon size={18} /> : <ShieldCheck size={18} />}
           <span className="truncate max-w-[120px] uppercase font-black">{currentUser ? currentUser.email.split('@')[0] : 'Start Audit'}</span>
           {!currentUser && <ChevronRight size={14} />}
        </button>
      </div>
    </header>
  );
});

const SectionWrapper = memo(({ id, children }: { id: string, children: React.ReactNode }) => (<section id={id} className="contain-layout snap-start scroll-mt-32">{children}</section>));

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [adminOpsOpen, setAdminOpsOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [activeSection, setActiveSection] = useState('hero');
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => { document.documentElement.classList.add('dark'); }, []);
  const sections = useMemo(() => [
    { id: 'hero', label: 'Home' }, { id: 'node-infrastructure', label: 'Architecture' }, { id: 'portfolio', label: 'Portfolio' },
    { id: 'project-assessment', label: 'Start Audit' }, { id: 'creative', label: 'Capabilities' }, { id: 'ai-optimization', label: 'Automation' },
    { id: 'learn-to-launch', label: 'Growth' }, { id: 'help', label: 'Logic' }
  ], []);
  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    const container = mainRef.current;
    if (target && container) {
      const headerOffset = 110; 
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + container.scrollTop - headerOffset;
      container.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    setSidebarOpen(false);
  }, []);
  const navLinks = useMemo(() => sections.filter(s => ['node-infrastructure', 'portfolio', 'creative', 'help'].includes(s.id)).map(s => ({
    ...s, icon: s.id === 'portfolio' ? Target : s.id === 'creative' ? Zap : s.id === 'node-infrastructure' ? Activity : BookOpen, onNavigate: handleNavigate
  })), [handleNavigate, sections]);
  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting && entry.intersectionRatio >= 0.4) setActiveSection(entry.target.id); });
    }, { root, threshold: [0.4], rootMargin: '-80px 0px -50% 0px' });
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [sections]);
  const handleLogin = (email: string) => {
    const domain = email.split('@')[1];
    const isAdmin = domain === 'decensat.com' || domain === 'decensatdesign.com';
    setCurrentUser({
      userId: crypto.randomUUID(), email, businessDomain: domain, srt: 942, nodes: 12, tier: 'ELITE', authStage: AuthStage.Qualified,
      roles: isAdmin ? ['admin', 'ops'] : ['user'], authTimestamp: Date.now(), avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`, authProvider: 'privy',
    });
    setConsoleOpen(true);
  };
  return (
    <div className="flex flex-col h-full w-full bg-[#020617] text-slate-200 overflow-hidden relative selection:bg-decensat selection:text-black antialiased font-sans transform-gpu">
      <ScrollProgressBar containerRef={mainRef} />
      {currentUser && adminOpsOpen && <AdminOpsDashboard user={currentUser} onExit={() => setAdminOpsOpen(false)} />}
      {currentUser && consoleOpen && <UserConsole user={currentUser} onClose={() => setConsoleOpen(false)} onLogout={() => setCurrentUser(null)} onOpenAdmin={() => { setAdminOpsOpen(true); setConsoleOpen(false); }} />}
      <div className={`fixed inset-0 z-[2000] transition-opacity duration-500 ease-expo ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/95 backdrop-blur-md" onClick={() => setSidebarOpen(false)} />
        <div className={`absolute top-0 left-0 h-full w-[85vw] max-sm:max-w-[320px] max-w-sm bg-zinc-950 transition-transform duration-700 ease-expo transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} border-r border-white/5`}>
           <AdminSidebar onNavigate={handleNavigate} activeId={activeSection} onClose={() => setSidebarOpen(false)} user={currentUser} onOpenConsole={() => { setConsoleOpen(true); setSidebarOpen(false); }} />
        </div>
      </div>
      <StickyHeader containerRef={mainRef} onMenuClick={() => setSidebarOpen(true)} onLogoClick={() => handleNavigate('hero')} onAuditClick={() => handleNavigate('project-assessment')} onConsoleClick={() => setConsoleOpen(true)} currentUser={currentUser} activeSection={activeSection} navLinks={navLinks} />
      <main ref={mainRef} className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar bg-[#020617] scroll-smooth shadow-inner will-change-scroll" tabIndex={-1}>
        <SectionWrapper id="hero"><Hero /></SectionWrapper>
        <SectionWrapper id="node-infrastructure"><SuccessList /></SectionWrapper>
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-16 xl:px-24">
          <SectionWrapper id="portfolio"><ExecutionIndexPortfolio /></SectionWrapper>
          <SectionWrapper id="project-assessment"><ProjectAssessmentHub onLogin={handleLogin} /></SectionWrapper>
          <div id="capabilities">
            <SectionWrapper id="creative"><PricingTiers title="Creative & Brand" subtitle="Specialized Creative Hubs" data={SERVICE_TIERS.BRANDING} icon={<Zap size={32} />} color="bg-decensat" accentBorder="border-decensat" /></SectionWrapper>
            <SectionWrapper id="fullstack"><PricingTiers title="Full Stack Ops" subtitle="Infrastructure & Platform Systems" data={SERVICE_TIERS.FULLSTACK} icon={<Activity size={32} />} color="bg-blue-600" accentBorder="border-blue-600" /></SectionWrapper>
            <SectionWrapper id="web3"><PricingTiers title="Web3 Treasury" subtitle="Protocol & Settlement Tech" data={SERVICE_TIERS.WEB3} icon={<ShieldCheck size={32} />} color="bg-slate-900" accentBorder="border-slate-800" /></SectionWrapper>
          </div>
          <SectionWrapper id="ai-optimization"><AiSolutionsSection /></SectionWrapper>
          <SectionWrapper id="learn-to-launch"><Learn2LaunchPathway /></SectionWrapper>
          <SectionWrapper id="help"><HelpSection /></SectionWrapper>
        </div>
        <SovereignFooter />
      </main>
      {/* WhatsAppSupport, AiConcierge, and SeoTool removed per institutional decommissioning requirements */}
    </div>
  );
};
export default App;
