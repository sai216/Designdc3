import React from 'react';
import { 
  X, 
  Cpu, 
  BookOpen, 
  User, 
  ShieldCheck, 
  Terminal, 
  Zap,
  ArrowRight,
  Target,
  Globe,
  Activity,
  Rocket,
  Settings
} from 'lucide-react';
import { UserProfile } from '../types';

interface AdminSidebarProps {
  onNavigate: (id: string) => void;
  activeId: string;
  onClose: () => void;
  user: UserProfile | null;
  onOpenConsole: () => void;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ 
  onNavigate, 
  activeId, 
  onClose, 
  user, 
  onOpenConsole 
}) => {
  const menuItems = [
    { id: 'hero', label: 'Platform Hub', icon: Cpu },
    { id: 'node-infrastructure', label: 'Architecture', icon: Globe },
    { id: 'portfolio', label: 'Portfolio', icon: Target },
    { id: 'project-assessment', label: 'Start Audit', icon: ShieldCheck },
    { id: 'capabilities', label: 'Capabilities', icon: Zap },
    { id: 'ai-optimization', label: 'AI Automation', icon: Activity },
    { id: 'learn-to-launch', label: 'Learn2Launch Talent Pathways', icon: Rocket },
    { id: 'help', label: 'Institutional Logic', icon: BookOpen },
    { id: 'console-link', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex flex-col h-full bg-[#020617] text-white p-8 lg:p-12 font-mono relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-f4a opacity-5 pointer-events-none" />
      
      <div className="flex items-center justify-between mb-16 relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-decensat rounded-2xl flex items-center justify-center text-black font-black italic shadow-glow-sm transform -rotate-6">
            D3
          </div>
          <div className="flex flex-col">
            <span className="text-base font-black tracking-tighter text-white uppercase leading-none">OS_TERMINAL</span>
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-[0.4em] mt-1.5">v4.5.2_PROD</span>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-3 text-slate-500 hover:text-white transition-all bg-white/5 rounded-xl border border-white/10 hover:border-decensat/30 active:scale-90"
          aria-label="Close sidebar"
        >
          <X size={24} />
        </button>
      </div>

      <nav className="flex-1 space-y-3 relative z-10">
        <div className="text-[10px] font-black text-slate-700 uppercase tracking-[0.5em] mb-6 pl-6">Optimized_Routing</div>
        {menuItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'console-link') {
                  onOpenConsole();
                } else {
                  onNavigate(item.id);
                }
              }}
              className={`w-full flex items-center gap-5 px-8 py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] transition-all group relative overflow-hidden ${
                isActive 
                  ? 'bg-decensat text-black shadow-glow-md translate-x-2' 
                  : 'text-slate-500 hover:text-white hover:bg-white/5 hover:translate-x-1'
              }`}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-shimmer" />
              )}
              <item.icon size={20} className={isActive ? 'text-black' : 'text-decensat opacity-40 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110'} />
              <span className="relative z-10">{item.label}</span>
              {isActive && (
                <div className="ml-auto w-2 h-2 rounded-full bg-black animate-pulse shadow-[0_0_12px_rgba(0,0,0,0.8)] relative z-10" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-10 border-t border-white/5 relative z-10">
        {user ? (
          <button 
            onClick={onOpenConsole}
            className="w-full flex items-center gap-5 p-6 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-decensat transition-all group relative overflow-hidden shadow-2xl"
          >
            <div className="absolute inset-0 bg-decensat/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="w-14 h-14 rounded-2xl bg-decensat/10 flex items-center justify-center text-decensat border border-decensat/30 shrink-0 relative z-10 shadow-glow-sm">
              <User size={24} />
            </div>
            <div className="text-left min-w-0 relative z-10 flex-1">
              <div className="text-[12px] text-white font-black uppercase truncate tracking-tight">{user.email.split('@')[0]}</div>
              <div className="text-[9px] text-decensat font-mono font-black uppercase tracking-widest mt-1">SRT_{user.srt} // VERIFIED</div>
            </div>
            <ArrowRight size={20} className="text-slate-700 group-hover:text-decensat group-hover:translate-x-1 transition-all relative z-10" />
          </button>
        ) : (
          <button 
            onClick={() => onNavigate('project-assessment')}
            className="w-full py-8 bg-decensat text-black font-black uppercase text-[11px] tracking-[0.5em] rounded-[2rem] hover:bg-white transition-all shadow-[0_24px_48px_-12px_rgba(163,230,53,0.4)] flex items-center justify-center gap-5 active:scale-95 group"
          >
            <ShieldCheck size={24} className="group-hover:animate-pulse" />
            START_AUDIT
          </button>
        )}

        <div className="mt-10 flex items-center justify-center gap-4 text-slate-800">
          <Terminal size={14} />
          <span className="text-[9px] font-mono uppercase tracking-[0.5em] font-black">
            STITCH: ACTIVE_v1
          </span>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;