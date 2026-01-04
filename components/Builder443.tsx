import React, { useMemo, useState } from 'react';
import { SERVICES_CATALOG } from '../constants';
import { CartItem } from '../types';
import { 
  Plus, Trash2, Lock, Zap, Cpu, ArrowRight, ShieldCheck, 
  Wallet, X, Loader2, Sparkles, Database, CreditCard, 
  Coins, Landmark, FileText, Receipt, CheckCircle2,
  Calendar, Key
} from 'lucide-react';

interface Builder443Props {
  cart: CartItem[];
  onAddToCart: (item: CartItem) => void;
  onRemoveFromCart: (id: string) => void;
}

const STRIPE_FEE_MULTIPLIER = 1.03333; // 3.333% Fee

const Builder443: React.FC<Builder443Props> = ({ cart, onAddToCart, onRemoveFromCart }) => {
  const [showCheckout, setShowCheckout] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [paymentMode, setPaymentMode] = useState<'usdc' | 'stripe'>('usdc');
  const [checkoutStep, setCheckoutStep] = useState<'schedule' | 'payment' | 'success'>('schedule');

  const handleAddService = (service: typeof SERVICES_CATALOG[0]) => {
    onAddToCart({
      id: Math.random().toString(36).substr(2, 9),
      name: service.name,
      price: service.price,
      category: service.category
    });
  };

  const { subtotal, discount, final, freeItemIds } = useMemo(() => {
    let subtotal = 0;
    let discount = 0;
    const freeIds = new Set<string>();
    const sortedCart = [...cart].sort((a, b) => b.price - a.price);
    sortedCart.forEach((item, index) => {
      if ((index + 1) % 4 === 0) {
        freeIds.add(item.id);
        discount += item.price;
      }
    });
    subtotal = cart.reduce((acc, item) => acc + item.price, 0);
    return { subtotal, discount, final: subtotal - discount, freeItemIds: freeIds };
  }, [cart]);

  const stripeFinal = final * STRIPE_FEE_MULTIPLIER;
  const currentFinal = paymentMode === 'stripe' ? stripeFinal : final;

  const handleExecuteSqueeze = async () => {
    if (cart.length === 0 || isDeploying) return;
    setIsDeploying(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsDeploying(false);
    setShowCheckout(true);
    setCheckoutStep('schedule');
  };

  const handleCommitPayment = async () => {
    setIsDeploying(true);
    await new Promise(resolve => setTimeout(resolve, 2500));
    setIsDeploying(false);
    setCheckoutStep('success');
  };

  const CheckoutPortal = () => (
    <div className="fixed inset-0 z-[3000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl animate-in fade-in duration-500" onClick={() => !isDeploying && setShowCheckout(false)} />
      
      <div className="bg-zinc-950 border-[4px] lg:border-[6px] border-white/5 rounded-[3rem] lg:rounded-[4rem] w-full max-w-5xl max-h-[90vh] relative z-10 flex flex-col shadow-[0_80px_160px_-40px_rgba(0,0,0,1)] overflow-hidden animate-in zoom-in-95 duration-500">
        
        {/* Checkout Header */}
        <div className="p-8 lg:p-14 border-b border-white/5 bg-black flex flex-col sm:flex-row items-center justify-between gap-6 lg:gap-8 relative overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-decensat/5 pointer-events-none" />
          <div className="flex items-center gap-5 lg:gap-6 relative z-10">
            <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-xl lg:rounded-2xl bg-decensat flex items-center justify-center text-black shadow-glow-md shrink-0">
              <Landmark className="w-6 h-6 lg:w-8 lg:h-8" strokeWidth={2.5} />
            </div>
            <div>
              <h3 className="text-xl lg:text-3xl font-black text-white uppercase tracking-tighter leading-none">Enterprise Settlement</h3>
              <div className="flex items-center gap-3 mt-2">
                <div className="w-2 h-2 rounded-full bg-decensat animate-pulse" />
                <span className="text-[8px] lg:text-[10px] font-mono text-slate-500 uppercase tracking-[0.4em] font-black">443_SMART_STACK_AUDIT_v4.5</span>
              </div>
            </div>
          </div>
          <button onClick={() => setShowCheckout(false)} className="p-3 lg:p-4 bg-white/5 text-slate-500 hover:text-white rounded-xl lg:rounded-2xl transition-all active:scale-95">
            <X className="w-6 h-6 lg:w-7 lg:h-7" />
          </button>
        </div>

        {/* Dynamic Step Content */}
        <div className="flex-1 overflow-y-auto p-8 lg:p-20 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
          {checkoutStep === 'schedule' && (
            <div className="space-y-10 lg:space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[8px] lg:text-[9px] font-black text-decensat uppercase tracking-[0.4em]">
                  <Calendar size={12} /> PROTOCOL_MILESTONES
                </div>
                <h4 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tighter">Settlement Schedule</h4>
                <p className="text-slate-400 text-sm lg:text-lg font-bold leading-relaxed border-l-4 border-decensat pl-6 lg:pl-8">
                  Enterprise builds follow a risk-mitigation sequence. Review the mandatory progress triggers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 lg:gap-4">
                {[
                  { phase: '01', label: 'Advance Onboarding Fee', desc: 'Protocol initiation and node alignment.', value: 'Initial Draw' },
                  { phase: '02', label: 'Tech Infrastructure Invoice', desc: 'Provisioning of core build nodes.', value: 'Cost of Provision' },
                  { phase: '03', label: 'One-Third Progress (33.3%)', desc: 'Primary architectural sync.', value: '33% Milestone' },
                  { phase: '04', label: 'Mid-Point Delivery (50%)', desc: 'Feature complete baseline.', value: '50% Milestone' },
                  { phase: '05', label: 'Two-Thirds Progress (66.6%)', desc: 'Hardened system optimization.', value: '66% Milestone' },
                  { phase: '06', label: 'Final Deployment Release', desc: 'Global cluster broadcast.', value: 'Final Settlement' },
                  { phase: '07', label: 'IP Conveyance (T+45 Days)', desc: 'Ownership protocol handover.', value: 'Asset Release' }
                ].map((item, i) => (
                  <div key={i} className="p-6 lg:p-8 bg-white/5 border border-white/10 rounded-[2rem] lg:rounded-[2.5rem] flex items-start gap-4 lg:gap-6 hover:border-decensat/40 transition-all group">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg lg:rounded-xl bg-black border border-white/10 flex items-center justify-center text-decensat font-mono font-black text-xs lg:text-sm group-hover:bg-decensat group-hover:text-black transition-colors shrink-0">
                      {item.phase}
                    </div>
                    <div>
                      <div className="text-white font-black text-xs lg:text-sm uppercase tracking-widest mb-1">{item.label}</div>
                      <div className="text-slate-500 text-[9px] lg:text-[10px] font-bold leading-relaxed mb-2 lg:mb-3">{item.desc}</div>
                      <div className="text-[9px] font-mono text-decensat font-black tracking-widest opacity-60">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => setCheckoutStep('payment')}
                className="w-full py-6 lg:py-8 bg-decensat text-black font-black uppercase text-xs lg:text-sm tracking-[0.4em] rounded-2xl lg:rounded-3xl hover:bg-white transition-all shadow-glow-md flex items-center justify-center gap-6"
              >
                PROCEED_TO_PAYMENT <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6" />
              </button>
            </div>
          )}

          {checkoutStep === 'payment' && (
            <div className="space-y-10 lg:space-y-12 animate-in slide-in-from-right-8 duration-700">
              <div className="space-y-4">
                <h4 className="text-3xl lg:text-4xl font-black text-white uppercase tracking-tighter">Settlement Rail Selection</h4>
                <p className="text-slate-400 text-sm lg:text-lg font-bold leading-relaxed">
                  Direct USDC transmissions carry zero added fees. Stripe card payments include institutional network surcharges.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                <button 
                  onClick={() => setPaymentMode('usdc')}
                  className={`p-8 lg:p-10 rounded-[2.5rem] lg:rounded-[3rem] border-4 transition-all text-left flex flex-col items-start gap-6 lg:gap-8 group ${paymentMode === 'usdc' ? 'bg-decensat border-decensat text-black shadow-glow-md' : 'bg-white/5 border-white/10 text-slate-500 hover:border-white/20'}`}
                >
                  <div className={`p-3 lg:p-4 rounded-xl lg:rounded-2xl ${paymentMode === 'usdc' ? 'bg-black text-decensat' : 'bg-black/40 text-slate-600'}`}>
                    <Coins className="w-7 h-7 lg:w-8 lg:h-8" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xl lg:text-2xl font-black uppercase tracking-tight mb-2">Stablecoin Handshake</div>
                    <p className={`text-[10px] lg:text-xs font-bold leading-relaxed mb-4 lg:mb-6 ${paymentMode === 'usdc' ? 'text-black/60' : 'text-slate-600'}`}>Direct USDC (Base/Polygon) transmission. Zero added network fees.</p>
                    <div className="text-3xl lg:text-4xl font-mono font-black tracking-tighter tabular-nums">${final.toLocaleString()}</div>
                  </div>
                  {paymentMode === 'usdc' && <CheckCircle2 className="w-6 h-6 lg:w-8 lg:h-8" strokeWidth={3} />}
                </button>

                <button 
                  onClick={() => setPaymentMode('stripe')}
                  className={`p-8 lg:p-10 rounded-[2.5rem] lg:rounded-[3rem] border-4 transition-all text-left flex flex-col items-start gap-6 lg:gap-8 group ${paymentMode === 'stripe' ? 'bg-white border-white text-black shadow-glow-md' : 'bg-white/5 border-white/10 text-slate-500 hover:border-white/20'}`}
                >
                  <div className={`p-3 lg:p-4 rounded-xl lg:rounded-2xl ${paymentMode === 'stripe' ? 'bg-blue-600 text-white' : 'bg-black/40 text-slate-600'}`}>
                    <CreditCard className="w-7 h-7 lg:w-8 lg:h-8" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xl lg:text-2xl font-black uppercase tracking-tight mb-2">Stripe Handshake</div>
                    <p className={`text-[10px] lg:text-xs font-bold leading-relaxed mb-4 lg:mb-6 ${paymentMode === 'stripe' ? 'text-black/60' : 'text-slate-600'}`}>Institutional Debit/Credit. Includes 3.333% network surcharge.</p>
                    <div className="text-3xl lg:text-4xl font-mono font-black tracking-tighter tabular-nums">${stripeFinal.toLocaleString()}</div>
                  </div>
                  {paymentMode === 'stripe' && <CheckCircle2 className="w-6 h-6 lg:w-8 lg:h-8 text-blue-600" strokeWidth={3} />}
                </button>
              </div>

              <div className="p-8 lg:p-10 bg-black/40 border border-white/5 rounded-[2rem] lg:rounded-3xl space-y-4 lg:space-y-6">
                <div className="flex justify-between items-center text-[10px] lg:text-[11px] font-black uppercase tracking-[0.3em] text-slate-500">
                  <span>Configuration Total (USDC)</span>
                  <span className="font-mono">${final.toLocaleString()}</span>
                </div>
                {paymentMode === 'stripe' && (
                  <div className="flex justify-between items-center text-[10px] lg:text-[11px] font-black uppercase tracking-[0.3em] text-blue-400">
                    <span>Privy_Stripe Surcharge (+3.333%)</span>
                    <span className="font-mono">+${(stripeFinal - final).toLocaleString()}</span>
                  </div>
                )}
                <div className="h-px bg-white/10" />
                <div className="flex justify-between items-center">
                  <span className="text-xl lg:text-2xl font-black text-white uppercase tracking-tighter">Settlement Draw</span>
                  <span className={`text-4xl lg:text-5xl font-mono font-black tracking-tighter ${paymentMode === 'usdc' ? 'text-decensat' : 'text-white'}`}>
                    ${currentFinal.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="flex gap-4 lg:gap-6">
                <button onClick={() => setCheckoutStep('schedule')} className="px-6 lg:px-10 py-6 lg:py-8 bg-white/5 text-slate-500 rounded-2xl lg:rounded-3xl font-black uppercase tracking-widest text-[9px] lg:text-[10px] hover:text-white transition-all">Back</button>
                <button 
                  onClick={handleCommitPayment}
                  disabled={isDeploying}
                  className="flex-1 py-6 lg:py-8 bg-decensat text-black font-black uppercase text-[10px] lg:text-sm tracking-[0.4em] rounded-2xl lg:rounded-3xl hover:bg-white transition-all shadow-glow-md flex items-center justify-center gap-4 lg:gap-6 active:scale-95"
                >
                  {isDeploying ? <Loader2 className="w-6 h-6 lg:w-7 lg:h-7 animate-spin" /> : <Lock className="w-6 h-6 lg:w-7 lg:h-7" />}
                  {isDeploying ? 'AUTHORIZING...' : 'SIGN & EXECUTE_PAYMENT'}
                </button>
              </div>
            </div>
          )}

          {checkoutStep === 'success' && (
            <div className="py-12 lg:py-20 text-center space-y-10 lg:space-y-12 animate-in zoom-in-95 duration-700">
              <div className="w-24 h-24 lg:w-32 lg:h-32 bg-decensat rounded-[2.5rem] lg:rounded-[3rem] flex items-center justify-center text-black mx-auto shadow-glow-md">
                <CheckCircle2 className="w-12 h-12 lg:w-16 lg:h-16" strokeWidth={3} />
              </div>
              <div className="space-y-5 lg:space-y-6">
                <h3 className="text-4xl lg:text-7xl font-black text-white uppercase tracking-tighter leading-tight">Commitment <br/> <span className="text-decensat">Locked</span></h3>
                <p className="text-lg lg:text-xl text-slate-400 font-bold max-w-xl mx-auto leading-relaxed">
                  Your enterprise node cluster is being provisioned. Advance onboarding fees have been recorded to the ledger.
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] lg:rounded-[3rem] p-8 lg:p-10 max-w-md mx-auto text-left space-y-5 lg:space-y-6">
                <div className="flex items-center gap-4 text-decensat">
                  <Receipt size={24} />
                  <span className="text-[10px] lg:text-[11px] font-black uppercase tracking-[0.3em]">Institutional Invoice Log</span>
                </div>
                <div className="space-y-3 lg:space-y-4 font-mono text-[9px] lg:text-[10px] text-slate-500 uppercase">
                  <div className="flex justify-between"><span>Payment ID</span><span className="text-white">DC3_443_#8219</span></div>
                  <div className="flex justify-between"><span>Rail</span><span className="text-white">{paymentMode.toUpperCase()}</span></div>
                  <div className="flex justify-between"><span>Settlement</span><span className="text-white">${currentFinal.toLocaleString()}</span></div>
                  <div className="flex justify-between"><span>Next Trigger</span><span className="text-decensat">Tech_Invoice_Phase_02</span></div>
                </div>
              </div>
              <button 
                onClick={() => setShowCheckout(false)}
                className="px-12 lg:px-16 py-6 lg:py-8 bg-white text-black font-black uppercase text-xs lg:text-sm tracking-[0.4em] rounded-2xl lg:rounded-3xl hover:bg-decensat transition-all shadow-glow-md"
              >
                Enter Node Console
              </button>
            </div>
          )}
        </div>

        {/* Checkout Footer Telemetry */}
        <div className="p-6 lg:p-10 border-t border-white/5 bg-black/60 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 lg:gap-4">
            <ShieldCheck className="w-[18px] h-[18px] lg:w-5 lg:h-5 text-decensat" />
            <span className="text-[8px] lg:text-[10px] font-mono text-slate-600 uppercase tracking-[0.4em] font-black">Encrypted_Stripe_Rail_v4</span>
          </div>
          <div className="flex items-center gap-2 lg:gap-3">
             <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
             <span className="text-[8px] lg:text-[9px] font-mono text-slate-700 uppercase tracking-[0.5em] font-black">Privy_Auth_Active</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="builder" className="py-24 lg:py-40 px-4 lg:px-6 bg-[#020617] border-t border-white/5 relative overflow-hidden">
      {showCheckout && <CheckoutPortal />}
      <div className="absolute inset-0 bg-grid-f4a opacity-5 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Harmonized Flagship Header */}
        <div className="mb-24 flex flex-col gap-10 border-l-[12px] border-decensat pl-12 lg:pl-16">
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 shadow-2xl w-fit">
            <Zap className="w-4 h-4 text-decensat animate-pulse" />
            <span>443_SMART_COLLATERAL_PROTOCOL</span>
          </div>
          <div className="max-w-4xl">
            <h2 className="text-5xl lg:text-7xl font-black text-white tracking-tighter uppercase leading-[0.85] mb-10">
              443 <span className="text-decensat italic">SMP</span>
            </h2>
            <p className="text-2xl lg:text-3xl text-slate-400 font-bold leading-tight uppercase tracking-tight">
              Self-configure your 443 Smart Collateral Contract. Every 4th node is de-risked through USDC full-collateralization.
            </p>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row gap-16 lg:gap-24 items-start">
          <div className="flex-1 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-10">
              {SERVICES_CATALOG.map(service => (
                <button
                  key={service.id}
                  onClick={() => handleAddService(service)}
                  className="flex items-center justify-between p-8 lg:p-12 bg-black border-[3px] lg:border-4 border-white/5 rounded-[2.5rem] lg:rounded-[4rem] hover:border-decensat/40 hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,1)] transition-all duration-500 group text-left relative overflow-hidden active:scale-95"
                >
                  <div className="relative z-10 min-w-0 pr-6 lg:pr-10">
                    <h4 className="font-black text-white text-xl lg:text-2xl mb-1 lg:mb-2 truncate uppercase">{service.name}</h4>
                    <span className="text-[9px] lg:text-[10px] font-black text-slate-500 uppercase tracking-widest font-mono">CATEGORY_{service.category.toUpperCase()}</span>
                  </div>
                  <div className="flex items-center gap-6 lg:gap-10 relative z-10 shrink-0">
                    <span className="text-xl lg:text-3xl font-black text-white font-mono tracking-tighter shadow-glow-sm">${service.price.toLocaleString()}</span>
                    <div className="w-14 h-14 lg:w-20 lg:h-20 rounded-xl lg:rounded-[2.5rem] bg-white/5 border-4 border-white/5 flex items-center justify-center group-hover:bg-decensat group-hover:text-black transition-all shadow-xl group-hover:rotate-12">
                      <Plus className="w-6 h-6 lg:w-9 lg:h-9" strokeWidth={3} />
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="w-full xl:w-[35rem] shrink-0 mt-12 xl:mt-0">
             <div className="bg-black border-4 border-white/5 rounded-[3rem] lg:rounded-[4.5rem] p-8 lg:p-16 sticky top-28 shadow-[0_48px_96px_-24px_rgba(0,0,0,1)] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-[0.03] pointer-events-none">
                  <Database size={250} />
                </div>

                <div className="flex items-center justify-between mb-10 lg:mb-16 pb-8 lg:pb-10 border-b-4 lg:border-b-8 border-white/5">
                  <h3 className="text-3xl lg:text-4xl font-black text-white flex items-center gap-4 lg:gap-6 uppercase tracking-tighter">
                    <Wallet className="w-8 h-8 lg:w-10 lg:h-10 text-decensat"/> Cart
                  </h3>
                  <span className="text-[10px] lg:text-[12px] font-black bg-decensat text-black px-4 py-2 lg:px-6 lg:py-2.5 rounded-xl lg:rounded-2xl uppercase tracking-[0.3em] shadow-glow-sm">
                    {cart.length} NODES
                  </span>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-20 lg:py-32 text-slate-700 border-4 lg:border-8 border-dashed border-white/5 rounded-[2.5rem] lg:rounded-[4rem] bg-white/5">
                    <div className="w-16 h-16 lg:w-24 lg:h-24 bg-black rounded-2xl lg:rounded-[3rem] flex items-center justify-center mx-auto mb-8 lg:mb-10 text-slate-800 shadow-xl border border-white/5">
                       <Plus className="w-9 h-9 lg:w-12 lg:h-12" strokeWidth={3} />
                    </div>
                    <p className="text-[9px] lg:text-[11px] font-black text-slate-600 uppercase tracking-[0.4em] lg:tracking-[0.5em]">SELECT_NODES_TO_BEGIN</p>
                  </div>
                ) : (
                  <div className="space-y-4 lg:space-y-6 mb-10 lg:mb-16 max-h-[400px] lg:max-h-[500px] overflow-y-auto pr-4 custom-scrollbar">
                    {cart.map((item, idx) => {
                      const isFree = freeItemIds.has(item.id);
                      return (
                        <div key={idx} className={`flex justify-between items-center p-6 lg:p-10 rounded-2xl lg:rounded-[3rem] border-[3px] lg:border-4 transition-all duration-500 ${isFree ? 'bg-decensat/10 border-decensat shadow-[0_0_30px_rgba(163,230,53,0.2)] scale-[1.05]' : 'bg-white/5 border-white/5 hover:bg-black hover:border-decensat/40'}`}>
                          <div className="min-w-0 pr-6 lg:pr-10">
                            <div className="text-lg lg:text-xl font-black text-white uppercase tracking-tight">{item.name}</div>
                            {isFree && (
                                <div className="flex items-center gap-2 mt-2">
                                    <Sparkles size={14} className="text-decensat animate-pulse" />
                                    <span className="text-[8px] lg:text-[10px] text-decensat font-black uppercase tracking-[0.2em] lg:tracking-[0.3em]">443_COLLATERAL_APPLIED</span>
                                </div>
                            )}
                          </div>
                          <div className="flex items-center gap-5 lg:gap-8 shrink-0">
                            <span className={`text-xl lg:text-2xl font-black font-mono tracking-tighter ${isFree ? 'line-through text-slate-600' : 'text-white'}`}>
                              ${item.price.toLocaleString()}
                            </span>
                            <button onClick={() => onRemoveFromCart(item.id)} className="text-slate-500 hover:text-rose-500 transition-all p-2 lg:p-3 bg-white/5 rounded-xl lg:rounded-2xl shadow-xl border-2 border-white/5 hover:border-rose-500/20 active:scale-90">
                              <Trash2 className="w-[18px] h-[18px] lg:w-6 lg:h-6" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
                
                <div className="border-t-4 lg:border-t-8 border-white/5 pt-10 lg:pt-12 space-y-4 lg:space-y-5">
                  <div className="flex justify-between text-[10px] lg:text-[12px] font-black text-slate-600 uppercase tracking-[0.3em] lg:tracking-[0.4em] font-mono">
                    <span>Market Value</span>
                    <span className="text-slate-400">${subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                     <div className="flex justify-between text-[10px] lg:text-[12px] font-black text-decensat uppercase tracking-[0.3em] lg:tracking-[0.4em] animate-in fade-in font-mono">
                      <span>443_COLLATERAL_REMIT</span>
                      <span>-${discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-4xl lg:text-7xl font-black text-white pt-8 lg:pt-10 tracking-tighter uppercase leading-none">
                    <span>Final</span>
                    <span className="font-mono text-decensat shadow-glow-sm">${final.toLocaleString()}</span>
                  </div>
                </div>

                <button 
                  onClick={handleExecuteSqueeze}
                  disabled={isDeploying || cart.length === 0}
                  className={`w-full mt-12 lg:mt-16 text-black font-black text-xs lg:text-sm uppercase tracking-[0.4em] py-6 lg:py-8 rounded-2xl lg:rounded-[3rem] transition-all duration-500 flex items-center justify-center gap-4 lg:gap-6 shadow-[0_24px_48px_-12px_rgba(163,230,53,0.4)] relative overflow-hidden ${
                    isDeploying || cart.length === 0 ? 'bg-slate-800 opacity-50 cursor-not-allowed' : 'bg-decensat hover:bg-white active:scale-95'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover:translate-x-full transition-transform duration-1000" />
                  {isDeploying ? <Loader2 className="w-6 h-6 lg:w-7 lg:h-7 animate-spin" /> : <Lock className="w-6 h-6 lg:w-7 lg:h-7" />}
                  <span>{isDeploying ? 'SYNCING_PROTOCOL...' : 'EXECUTE_SQUEEZE'}</span>
                </button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Builder443;
