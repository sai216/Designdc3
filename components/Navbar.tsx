import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Activity, Cpu, Zap, Target, Layout, LayoutGrid } from 'lucide-react';

interface NavbarProps {
  cartCount?: number;
  activeId?: string;
  onNavigate?: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ cartCount = 0, activeId, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { id: 'hero', label: 'Platform Hub', icon: Cpu },
    { id: 'portfolio', label: 'Portfolio', icon: Target },
    { id: 'creative', label: 'Capabilities', icon: Zap },
    { id: 'builder', label: '443 SMP', icon: LayoutGrid },
    { id: 'node-infrastructure', label: 'Network', icon: Activity },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#020617]/90 backdrop-blur-xl border-b border-white/5" aria-label="Primary site navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24 sm:h-28">
          {/* Logo / Home Link */}
          <button 
            className="flex items-center gap-4 cursor-pointer group outline-none focus-visible:ring-2 focus-visible:ring-decensat focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-2xl p-1" 
            aria-label="Decensat Home - Return to top"
            onClick={() => onNavigate?.('hero')}
          >
            <div className="h-12 w-12 bg-white rounded-2xl flex items-center justify-center transition-all duration-500 border-2 border-transparent group-hover:border-white group-hover:scale-110 shadow-2xl transform -rotate-6" aria-hidden="true">
              <span className="text-black font-black italic text-base">D3</span>
            </div>
            <div className="flex flex-col leading-none text-left">
              <span className="text-white font-black text-xl tracking-tighter uppercase group-hover:text-decensat transition-colors">Decensat</span>
              <span className="text-[8px] text-slate-600 font-mono uppercase tracking-[0.5em] mt-1.5 font-black">SYS_v4.5.2_PROD</span>
            </div>
          </button>
          
          {/* Desktop Navigation List */}
          <div className="hidden lg:block bg-black/40 border border-white/10 rounded-full p-1.5 shadow-2xl backdrop-blur-3xl">
            <ul className="flex items-center gap-1.5" role="list">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <li key={link.id}>
                    <button
                      onClick={() => onNavigate?.(link.id)}
                      className={`relative px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] transition-all group flex items-center gap-3 outline-none focus-visible:ring-2 focus-visible:ring-decensat ${
                        isActive ? 'text-black' : 'text-slate-400 hover:text-white'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                      aria-label={`Navigate to ${link.label} section`}
                    >
                      <div className={`absolute inset-0 rounded-full transition-all duration-500 ease-expo ${
                        isActive ? 'bg-decensat shadow-glow-md opacity-100 scale-100' : 'bg-white/0 opacity-0 scale-90 group-hover:bg-white/5 group-hover:opacity-100 group-hover:scale-100'
                      }`} aria-hidden="true" />
                      <link.icon size={14} className={`relative z-10 transition-colors duration-500 ${isActive ? 'text-black' : 'text-decensat opacity-60 group-hover:opacity-100'}`} aria-hidden="true" />
                      <span className="relative z-10">{link.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-6">
            <button 
              className="text-slate-400 hover:text-decensat transition-all relative p-3 outline-none focus-visible:ring-2 focus-visible:ring-decensat rounded-xl bg-white/5 border border-white/10 hover:border-decensat/30" 
              aria-label={`View shopping bag, ${cartCount} items currently selected`}
            >
              <ShoppingBag size={22} aria-hidden="true" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-decensat text-black text-[9px] font-black w-5 h-5 rounded-lg flex items-center justify-center border-2 border-[#020617] shadow-glow-sm">
                  <span className="sr-only">Items count:</span>
                  {cartCount}
                </span>
              )}
            </button>
            <button 
              onClick={() => onNavigate?.('project-assessment')}
              className="bg-decensat hover:bg-white text-black px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.4em] transition-all active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-decensat shadow-[0_16px_32px_-8px_rgba(163,230,53,0.3)]"
              aria-label="Synchronize node infrastructure"
            >
              Execute_Audit
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-4 rounded-2xl text-slate-400 hover:text-white bg-white/5 border border-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-decensat transition-all"
              aria-label={isOpen ? "Close main menu" : "Open main menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation-panel"
            >
              {isOpen ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation panel */}
      <div 
        id="mobile-navigation-panel"
        className={`lg:hidden bg-[#020617] border-b border-white/10 transition-all duration-700 ease-expo overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100 visible' : 'max-h-0 opacity-0 invisible'}`} 
      >
        <ul className="px-6 pt-6 pb-12 space-y-3" role="list">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => { onNavigate?.(link.id); setIsOpen(false); }}
                className={`w-full text-left px-8 py-5 rounded-[2rem] text-sm font-black uppercase tracking-[0.3em] flex items-center gap-6 outline-none transition-all ${
                  activeId === link.id ? 'bg-decensat text-black shadow-glow-md' : 'text-slate-400 hover:bg-white/5 hover:text-white border border-white/5'
                }`}
                aria-current={activeId === link.id ? 'page' : undefined}
                aria-label={`Navigate to ${link.label}`}
              >
                <link.icon size={22} aria-hidden="true" className={activeId === link.id ? 'text-black' : 'text-decensat opacity-40'} />
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-6">
             <button 
              onClick={() => { onNavigate?.('project-assessment'); setIsOpen(false); }}
              className="w-full py-6 bg-decensat text-black font-black uppercase tracking-[0.5em] text-xs rounded-[2rem] shadow-glow-md active:scale-95 transition-all"
             >
               Start_Audit_Handshake
             </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;