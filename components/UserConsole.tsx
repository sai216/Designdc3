import React, { useState } from 'react';
import { 
  X, ShieldCheck, Wallet, CreditCard, Receipt, FileText, 
  History, Settings, Zap, ArrowRight, Lock, 
  RefreshCw, Coins, Landmark, Calendar, Database,
  TrendingUp, BarChart3, Bell, User, LayoutGrid, Menu, Cpu, Fingerprint, Activity, Terminal
} from 'lucide-react';
import { UserProfile, Agreement, AuditLog, AuthStage } from '../types';

interface UserConsoleProps {
  user: UserProfile;
  onClose: () => void;
  onLogout: () => void;
  onOpenAdmin?: () => void;
}

const MOCK_AGREEMENTS: Agreement[] = [
  { id: 'AG-102', type: 'MANAGED_SERVICE_120D', status: 'ACTIVE', nextTriggerDate: 'Oct 24, 2024', value: '$12,500/mo', rail: 'USDC' },
  { id: 'AG-443', type: 'SMART_COLLATERAL_443', status: 'ACTIVE', nextTriggerDate: 'N/A', value: '$85,000 Lock', rail: 'USDC' },
  { id: 'AG-009', type: 'BILLING_SUBSCRIPTION', status: 'ACTIVE', nextTriggerDate: 'Next Mon', value: '$2,400/wk', rail: 'STRIPE' }
];

const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 'log-001', actorRole: 'ops', action: 'PROJECT_ASSESSMENT_VERIFIED', entityType: 'project', entityId: 'p-882', ipAddress: '192.168.1.1', userAgent: 'Chrome/128.0', createdAt: '2024-09-20T10:00:00Z' },
  { id: 'log-002', actorRole: 'finance', action: 'SETTLEMENT_RAIL_AUTHORIZED', entityType: 'agreement', entityId: 'AG-443', ipAddress: '192.168.1.1', userAgent: 'Chrome/128.0', createdAt: '2024-09-20T11:15:00Z' },
  { id: 'log-003', actorRole: 'user', action: 'QUOTE_ACCEPTED', entityType: 'quote', entityId: 'q-992', ipAddress: '192.168.1.1', userAgent: 'Chrome/128.0', createdAt: '2024-09-20T14:30:00Z' }
];

const UserConsole: React.FC<UserConsoleProps> = ({ user, onClose, onLogout, onOpenAdmin }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'agreements' | 'audit' | 'nodes'>('overview');

  const navItems = [
    { id: 'overview', label: 'Console', icon: LayoutGrid },
    { id: 'agreements', label: 'Escrow', icon: FileText },
    { id: 'audit', label: 'Audit Log', icon: Terminal },
    { id: 'nodes', label: 'Nodes', icon: Cpu }
  ];

  const hasAdminPrivileges = user.roles.includes('admin') || user.roles.includes('ops') || user.roles.includes('finance');

  return (
    <div className="fixed inset-0 z-[3000] flex items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-500" onClick={onClose} />
      
      <div className="bg-zinc-950 sm:border-[4px] lg:border-[6px] border-white/5 sm:rounded-[3rem] lg:rounded-[4rem] w-full max-w-6xl h-full sm:h-[85vh] relative z-10 flex flex-col shadow-[0_80px_160px_-40px_rgba(0,0,0,1)] overflow-hidden animate-in zoom-in-95 duration-500">
        
        <div className="flex h-full flex-col sm:flex-row">
          {/* Console Navigation Sidebar */}
          <div className="hidden sm:flex w-64 lg:w-72 flex-col bg-black border-r border-white/5 p-8 lg:p-10 shrink-0">
             <div className="flex items-center gap-4 mb-10 lg:mb-14">
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl bg-decensat flex items-center justify-center text-black shadow-glow-sm shrink-0">
                   <User className="w-5 h-5 lg:w-6 lg:h-6" />
                </div>
                <div className="min-w-0">
                   <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest font-mono">Roles: {user.roles.join(', ')}</div>
                   <div className="text-white font-black truncate text-sm uppercase tracking-tight">{user.email.split('@')[0]}</div>
                </div>
             </div>

             <nav className="space-y-3 lg:space-y-4 flex-1">
                {navItems.map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl lg:rounded-2xl text-[10px] lg:text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === item.id ? 'bg-decensat text-black shadow-lg' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
                  >
                    <item.icon size={18} />
                    {item.label}
                  </button>
                ))}

                {hasAdminPrivileges && onOpenAdmin && (
                  <button
                    onClick={onOpenAdmin}
                    className="w-full flex items-center gap-4 px-5 py-4 rounded-xl lg:rounded-2xl text-[10px] lg:text-[11px] font-black uppercase tracking-widest text-decensat bg-decensat/5 border border-decensat/20 hover:bg-decensat/10 transition-all mt-4"
                  >
                    <ShieldCheck size={18} />
                    Switch to Admin Ops
                  </button>
                )}
             </nav>

             <button onClick={onLogout} className="mt-auto flex items-center gap-4 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest text-rose-500 hover:bg-rose-500/10 transition-all font-mono">
                <Lock size={18} />
                Disconnect Node
             </button>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-zinc-950">
             <div className="p-6 sm:p-8 lg:p-12 border-b border-white/5 flex items-center justify-between bg-black/40 backdrop-blur-md">
                <div className="flex items-center gap-4 sm:gap-6">
                   <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white uppercase tracking-tighter">
                     Node Console <span className="text-decensat italic sm:not-italic">v4.5</span>
                   </h2>
                   <div className="hidden xs:flex items-center gap-3 px-3 py-1 lg:px-4 lg:py-1.5 rounded-full bg-white/5 border border-white/10">
                      <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-decensat animate-pulse" />
                      <span className="text-[8px] lg:text-[9px] font-mono text-slate-500 uppercase tracking-widest font-black">AUTH_STAGE: {user.authStage}</span>
                   </div>
                </div>
                <button onClick={onClose} className="p-3 bg-white/5 text-slate-500 hover:text-white rounded-xl transition-all active:scale-90">
                   <X className="w-5 h-5 lg:w-6 lg:h-6" />
                </button>
             </div>

             <div className="flex-1 overflow-y-auto p-6 sm:p-8 lg:p-14 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
                {activeTab === 'overview' && (
                  <div className="space-y-8 lg:space-y-10 animate-in fade-in duration-500">
                    <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                       <div className="p-6 lg:p-8 bg-white/5 border border-white/10 rounded-[2rem] lg:rounded-[2.5rem] flex flex-col gap-3 lg:gap-4">
                          <Coins className="text-decensat w-5 h-5 lg:w-6 lg:h-6" />
                          <div className="text-[9px] lg:text-[10px] font-black text-slate-500 uppercase tracking-widest font-mono">Active Collateral</div>
                          <div className="text-2xl lg:text-3xl font-mono font-black text-white">$85,000.00</div>
                       </div>
                       <div className="p-6 lg:p-8 bg-white/5 border border-white/10 rounded-[2rem] lg:rounded-[2.5rem] flex flex-col gap-3 lg:gap-4">
                          <Bell className="text-blue-500 w-5 h-5 lg:w-6 lg:h-6" />
                          <div className="text-[9px] lg:text-[10px] font-black text-slate-500 uppercase tracking-widest font-mono">Next Settlement</div>
                          <div className="text-2xl lg:text-3xl font-mono font-black text-white">4 Days</div>
                       </div>
                       <div className="p-6 lg:p-8 bg-decensat rounded-[2rem] lg:rounded-[2.5rem] flex flex-col gap-3 lg:gap-4 xs:col-span-2 lg:col-span-1">
                          <Zap className="text-black w-5 h-5 lg:w-6 lg:h-6" />
                          <div className="text-[9px] lg:text-[10px] font-black text-black/60 uppercase tracking-widest font-mono">Global Ranking</div>
                          <div className="text-2xl lg:text-3xl font-mono font-black text-black">TOP_12%</div>
                       </div>
                    </div>

                    <div className="space-y-4 lg:space-y-6">
                       <h3 className="text-[10px] lg:text-[11px] font-black text-slate-600 uppercase tracking-[0.3em] lg:tracking-[0.4em] font-mono">Active_Protocol_Triggers</h3>
                       <div className="grid gap-3 lg:gap-4">
                          {MOCK_AGREEMENTS.map(ag => (
                            <div key={ag.id} className="p-6 lg:p-8 bg-black border border-white/5 rounded-2xl lg:rounded-[2rem] flex flex-col xs:flex-row items-start xs:items-center justify-between group hover:border-decensat/40 transition-all gap-4">
                               <div className="flex items-center gap-4 lg:gap-6">
                                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl lg:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-decensat shrink-0 shadow-sm">
                                     <ShieldCheck className="text-decensat w-5 h-5 lg:w-6 lg:h-6" />
                                  </div>
                                  <div className="min-w-0">
                                     <div className="text-white font-black text-xs lg:text-sm uppercase tracking-widest truncate">{ag.type.replace(/_/g, ' ')}</div>
                                     <div className="text-[8px] lg:text-[10px] text-slate-500 font-bold mt-1 uppercase font-mono">ID: {ag.id} • Status: {ag.status}</div>
                                  </div>
                               </div>
                               <div className="text-left xs:text-right w-full xs:w-auto border-t xs:border-t-0 border-white/5 pt-3 xs:pt-0">
                                  <div className="text-white font-mono font-black text-base lg:text-lg">{ag.value}</div>
                                  <div className="text-[8px] lg:text-[9px] text-decensat font-black uppercase tracking-widest mt-1 font-mono">RAIL: {ag.rail}</div>
                               </div>
                            </div>
                          ))}
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'audit' && (
                  <div className="space-y-8 lg:space-y-10 animate-in slide-in-from-right-4 duration-500">
                     <div className="flex items-center justify-between border-b border-white/10 pb-6">
                        <div>
                           <h3 className="text-2xl font-black text-white uppercase tracking-tighter">SOC-2 Audit Trail</h3>
                           <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mt-1">Global Immutable Action Log</p>
                        </div>
                        <ShieldCheck className="text-decensat w-10 h-10 opacity-20" />
                     </div>

                     <div className="grid gap-3">
                        {MOCK_AUDIT_LOGS.map(log => (
                           <div key={log.id} className="p-6 bg-white/5 border border-white/5 rounded-2xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 font-mono">
                              <div className="flex items-center gap-4">
                                 <div className="px-3 py-1 bg-slate-900 text-slate-400 text-[8px] rounded uppercase font-black">Role: {log.actorRole}</div>
                                 <div className="text-[11px] text-white font-black uppercase tracking-tight">{log.action}</div>
                              </div>
                              <div className="flex flex-wrap gap-6 text-[9px] text-slate-500 uppercase">
                                 <span>Entity: {log.entityType}[{log.entityId}]</span>
                                 <span>IP: {log.ipAddress}</span>
                                 <span>{new Date(log.createdAt).toLocaleString()}</span>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>
                )}
             </div>

             {/* Console Footer */}
             <div className="p-4 sm:p-8 lg:p-10 border-t border-white/5 bg-black/60 flex flex-col xs:flex-row items-center justify-between shrink-0 gap-4 sm:gap-0 relative z-10">
                <div className="hidden xs:flex items-center gap-4">
                   <ShieldCheck className="text-decensat w-4 h-4 lg:w-[18px] lg:h-[18px]" />
                   <span className="text-[8px] lg:text-[10px] font-mono text-slate-600 uppercase tracking-[0.4em] font-black">Authoritative Backend Compliance</span>
                </div>
                <div className="flex items-center gap-3">
                   <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-decensat animate-pulse" />
                   <span className="text-[8px] lg:text-[9px] font-mono text-slate-700 uppercase tracking-[0.4em] font-black truncate max-w-[150px] sm:max-w-none">Link: {user.email}</span>
                </div>
             </div>

             {/* Mobile Bottom Nav */}
             <div className="sm:hidden grid grid-cols-4 border-t border-white/10 bg-black backdrop-blur-xl shrink-0 h-20 relative z-20">
                {navItems.map(item => (
                  <button 
                    key={item.id}
                    onClick={() => setActiveTab(item.id as any)}
                    className={`flex flex-col items-center justify-center gap-1.5 transition-all ${activeTab === item.id ? 'text-decensat' : 'text-slate-600'}`}
                  >
                    <item.icon size={20} className={activeTab === item.id ? 'scale-110' : 'scale-100'} />
                    <span className="text-[8px] font-black uppercase tracking-widest font-mono">{item.label}</span>
                  </button>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserConsole;