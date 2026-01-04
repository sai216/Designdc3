import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import AdminSidebar from './components/AdminSidebar';
import Hero from './components/Hero';
import PricingTiers from './components/PricingTiers';
import ExecutionIndexPortfolio from './components/ExecutionIndexPortfolio';
import AiSolutionsSection from './components/AiSolutionsSection';
import SuccessList from './components/SovereignZone';
import HelpSection from './components/HelpSection';
import SovereignFooter from './components/SovereignFooter';
import WhatsAppSupport from './components/WhatsAppSupport';
import ProjectAssessmentHub from './components/ProjectAssessmentHub';
import AiConcierge from './components/AiConcierge';
import UserConsole from './components/UserConsole';
import SeoTool from './components/SeoTool';
import { Menu, Radio, User as UserIcon, BookOpen, ChevronRight, Fingerprint, Zap, ShieldCheck, Target, Activity } from 'lucide-react';
import { UserProfile } from './types';
import { SERVICE_TIERS } from './constants';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [consoleOpen, setConsoleOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [systemTime, setSystemTime] = useState(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
  const mainRef = useRef<HTMLElement>(null);

  const sections = useMemo(() => [
    { id: 'hero', label: 'Home' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'creative', label: 'Capabilities' },
    { id: 'node-infrastructure', label: 'Network' },
    { id: 'project-assessment', label: 'Audit' },
    { id: 'fullstack', label: 'Ops' },
    { id: 'web3', label: 'Web3' },
    { id: 'help', label: 'Logic' }
  ], []);

  const mainNavLinks = useMemo(() => [
    { id: 'portfolio', label: 'Portfolio', icon: Target },
    { id: 'creative', label: 'Capabilities', icon: Zap },
    { id: 'node-infrastructure', label: 'Network', icon: Activity },
    { id: 'help', label: 'Logic', icon: BookOpen }
  ], []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSystemTime(new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const root = mainRef.current;
    if (!root) return;

    const observerOptions = {
      root,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      const el = document.getElementById(section.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const handleScroll = useCallback(() => {
    if (!mainRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = mainRef.current;
    setIsScrolled(scrollTop > 20);
    const scrolled = (scrollTop / (scrollHeight - clientHeight)) * 100;
    setScrollProgress(scrolled);
  }, []);

  useEffect(() => {
    const mainElement = mainRef.current;
    if (!mainElement) return;
    mainElement.addEventListener('scroll', handleScroll, { passive: true });
    return () => mainElement.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    const container = mainRef.current;
    if (target && container) {
      const headerOffset = 110; 
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + container.scrollTop - headerOffset;

      container.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setSidebarOpen(false);
  }, []);

  const handleLogin = (email: string) => {
    const domain = email.split('@')[1];
    setCurrentUser({
      email,
      businessDomain: domain,
      srt: 942,
      nodes: 12,
      tier: 'ELITE',
      authTimestamp: Date.now(),
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      authProvider: 'privy',
    });
    setConsoleOpen(true);
  };

  return (
    <div className="flex flex-col h-full w-full bg-[#020617] overflow-hidden relative selection:bg-decensat selection:text-black antialiased">
      {currentUser && consoleOpen && (
        <UserConsole user={currentUser} onClose={() => setConsoleOpen(false)} onLogout={() => setCurrentUser(null)} />
      )}

      <div 
        className={`fixed inset-0 z-[2000] transition-opacity duration-500 ease-expo ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setSidebarOpen(false)} />
        <div className={`absolute top-0 left-0 h-full w-[85vw] max-sm:max-w-[320px] max-w-sm bg-zinc-950 transition-transform duration-700 ease-expo transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} border-r border-white/5`}>
           <AdminSidebar 
             onNavigate={handleNavigate} 
             activeId={activeSection} 
             onClose={() => setSidebarOpen(false)} 
             user={currentUser}
             onOpenConsole={() => { setConsoleOpen(true); setSidebarOpen(false); }}
           />
        </div>
      </div>

      <header className={`h-20 lg:h-28 flex items-center justify-between px-6 sm:px-12 lg:px-20 z-[100] sticky top-0 transition-all duration-700 ease-expo ${
        isScrolled 
          ? 'bg-slate-950/60 backdrop-blur-3xl border-b border-white/5 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)]' 
          : 'bg-transparent border-b border-white/0'
      }`}>
        <div className="flex items-center gap-6 lg:gap-10 shrink-0">
          <button 
            onClick={() => setSidebarOpen(true)} 
            className="p-3 text-white hover:text-decensat transition-all group relative outline-none focus-visible:ring-2 focus-visible:ring-decensat rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10"
          >
            <Menu size={22} className="group-hover:scale-110 transition-transform duration-500" />
          </button>
          
          <button 
            className="flex items-center gap-4 cursor-pointer group outline-none focus-visible:ring-2 focus-visible:ring-decensat rounded-2xl p-1" 
            onClick={() => handleNavigate('hero')}
          >
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-black italic text-base shadow-xl transition-all duration-300 border-2 border-transparent group-hover:border-white group-hover:scale-110">
              D3
            </div>
            <div className="hidden lg:flex flex-col text-left">
              <span className="text-white font-black text-lg uppercase tracking-tighter leading-none group-hover:text-decensat transition-colors">Decensat</span>
              <span className="text-[8px] text-slate-500 font-bold uppercase tracking-[0.4em] mt-1.5 font-mono">SYS_v4.5.2_PROD</span>
            </div>
          </button>
        </div>
        
        <nav className="hidden xl:flex bg-black/40 border border-white/10 rounded-full backdrop-blur-2xl p-1.5 shadow-2xl">
          <ul className="flex items-center gap-1.5" role="list">
            {mainNavLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <button 
                    onClick={() => handleNavigate(link.id)} 
                    className={`text-[10px] font-black uppercase tracking-widest transition-all relative px-7 py-3 rounded-full flex items-center gap-3 outline-none group focus-visible:ring-2 focus-visible:ring-decensat ${
                      isActive ? 'text-black' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className={`absolute inset-0 rounded-full transition-all duration-500 ease-expo ${
                      isActive 
                        ? 'bg-decensat opacity-100 scale-100 shadow-[0_0_20px_rgba(163,230,53,0.3)]' 
                        : 'bg-white/0 opacity-0 scale-90 group-hover:bg-white/5 group-hover:opacity-100 group-hover:scale-100'
                    }`} />
                    
                    <link.icon size={14} className={`relative z-10 transition-colors duration-500 ${isActive ? 'text-black' : 'text-slate-400 dark:text-slate-500 group-hover:text-decensat'}`} />
                    <span className="relative z-10">{link.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-6 lg:gap-12 shrink-0">
          <div className="hidden md:flex items-center gap-10 pr-10 border-r border-white/10">
            <div className="flex flex-col items-end">
               <div className="flex items-center gap-2.5">
                 <Radio size={12} className="text-decensat animate-pulse" />
                 <span className="text-[11px] text-white font-mono font-black tracking-[0.2em]">{systemTime}</span>
               </div>
               <span className="text-[7px] text-slate-700 font-bold tracking-[0.5em] uppercase mt-1">UPLINK_STABLE</span>
            </div>
            
            {currentUser && (
               <button 
                className="flex items-center gap-4 group outline-none focus-visible:text-decensat" 
                onClick={() => setConsoleOpen(true)}
               >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-decensat/40 transition-all">
                    <Fingerprint size={16} className="text-decensat opacity-50 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-[9px] font-black text-white uppercase tracking-[0.2em]">SRT_{currentUser.srt}</span>
                  </div>
               </button>
            )}
          </div>

          <button 
            onClick={() => currentUser ? setConsoleOpen(true) : handleNavigate('project-assessment')} 
            className={`group h-13 lg:h-15 px-8 lg:px-14 rounded-2xl text-[10px] font-black text-black bg-decensat hover:bg-white transition-all flex items-center justify-center gap-5 uppercase tracking-[0.4em] active:scale-95 shadow-[0_16px_40px_-8px_rgba(163,230,53,0.5)] border border-black/10 transform-gpu relative overflow-hidden ${!currentUser ? 'animate-pulse-subtle' : ''}`}
          >
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-shimmer pointer-events-none" />
             {currentUser ? <UserIcon size={18} /> : <ShieldCheck size={18} className="group-hover:animate-pulse" />}
             <span className="truncate max-w-[120px]">{currentUser ? currentUser.email.split('@')[0] : 'Start Audit'}</span>
             {!currentUser && <ChevronRight size={14} className="group-hover:translate-x-1.5 transition-transform" />}
          </button>
        </div>

        <div className="absolute bottom-0 left-0 h-[1.5px] bg-white/5 w-full">
          <div className="h-full bg-decensat shadow-[0_0_15px_rgba(163,230,53,0.8)] transition-all duration-300 ease-out" style={{ width: `${scrollProgress}%` }} />
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes pulse-subtle {
            0%, 100% { transform: scale(1); box-shadow: 0 16px 40px -8px rgba(163,230,53,0.4); }
            50% { transform: scale(1.02); box-shadow: 0 24px 48px -4px rgba(163,230,53,0.6); }
          }
          .animate-pulse-subtle {
            animation: pulse-subtle 3s ease-in-out infinite;
          }
        `}} />
      </header>

      <main ref={mainRef} className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar bg-[#020617] scroll-smooth shadow-inner will-change-scroll" tabIndex={-1}>
        <section id="hero" className="contain-layout">
          <Hero />
        </section>
        
        <div className="max-w-[1920px] mx-auto px-4 sm:px-8 lg:px-16 xl:px-24">
          
          <section id="portfolio" className="scroll-mt-32 py-12 lg:py-24 contain-layout">
            <ExecutionIndexPortfolio />
          </section>

          <section id="creative" className="scroll-mt-32 contain-layout pt-12">
             <PricingTiers 
               title="Design, Branding & Content" 
               subtitle="Specialized Creative Hubs" 
               data={SERVICE_TIERS.BRANDING || []} 
               icon={<Zap size={44} />} 
               color="bg-decensat" 
               darkTheme 
               accentBorder="border-decensat" 
             />
          </section>

          <section id="node-infrastructure" className="scroll-mt-32 py-12 lg:py-24 contain-layout">
            <SuccessList />
          </section>

          <section id="project-assessment" className="scroll-mt-32 py-12 lg:py-24 contain-layout">
            <ProjectAssessmentHub onLogin={handleLogin} />
          </section>
          
          <section id="fullstack" className="scroll-mt-32 contain-layout">
             <PricingTiers 
               title="Full Stack Ops" 
               subtitle="Infrastructure Systems" 
               data={SERVICE_TIERS.FULLSTACK || []} 
               icon={<Activity size={44} />} 
               color="bg-blue-600" 
               darkTheme 
               accentBorder="border-blue-600" 
             />
          </section>
          
          <section id="ai-optimization" className="scroll-mt-32 py-12 lg:py-24 contain-layout">
            <AiSolutionsSection />
          </section>

          <section id="web3" className="scroll-mt-32 contain-layout">
             <PricingTiers 
               title="Web3 Treasury" 
               subtitle="Protocol & Settlement Tech" 
               data={SERVICE_TIERS.WEB3 || []} 
               icon={<ShieldCheck size={44} />} 
               color="bg-slate-900" 
               darkTheme 
               accentBorder="border-slate-800" 
               />
          </section>
          
          <section id="help" className="scroll-mt-32 py-12 lg:py-24 contain-layout">
            <HelpSection />
          </section>
        </div>
        
        <SovereignFooter />
      </main>

      <WhatsAppSupport />
      <AiConcierge activeSection={activeSection} />
      <SeoTool />
    </div>
  );
};

export default App;