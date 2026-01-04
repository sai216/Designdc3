import React, { useState } from 'react';
import { Send, ShieldCheck, MessageSquare, ArrowRight, Lock, CheckCircle2, Zap, Loader2, Rocket } from 'lucide-react';

const IntentCapture: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    consent: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState === 'submitting') return;
    setFormState('submitting');
    
    // Simulate Brevo/n8n submission with enhanced loading state
    setTimeout(() => {
      setFormState('success');
      console.log('Intent Captured:', {
        ...formData,
        intent_source: 'landing_page',
        intent_confirmed: true
      });
    }, 2000);
  };

  if (formState === 'success') {
    return (
      <section id="intent" className="py-32 px-4 bg-white border-y border-slate-200 flex items-center justify-center">
        <div className="max-w-md w-full text-center animate-in fade-in zoom-in-95 duration-500">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8 border border-green-200 shadow-sm">
            <CheckCircle2 size={48} className="text-green-600" />
          </div>
          <h2 className="text-4xl font-black text-slate-950 mb-4 tracking-tight">Signal Received.</h2>
          <p className="text-slate-800 mb-10 leading-relaxed font-bold text-lg">
            Your intent has been successfully logged. A specialist or Sura instance will respond via WhatsApp if your profile aligns with our active venture nodes.
          </p>
          <button 
            onClick={() => setFormState('idle')}
            className="px-10 py-5 rounded-full bg-slate-950 text-white text-sm font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-xl flex items-center gap-3 mx-auto active:scale-95"
          >
            Submit another request <ArrowRight size={16} />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="intent" className="py-32 px-4 bg-white border-y border-slate-200 relative overflow-hidden">
      {/* High-Contrast background subtle gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-juice-100/20 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-100/20 rounded-full blur-[100px] -ml-48 -mb-48 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-950 text-white text-xs font-black uppercase tracking-[0.2em] mb-10 shadow-lg">
              <Zap size={14} className="text-juice-400" /> 
              <span>Start With Signal</span>
            </div>
            
            <h2 className="text-5xl sm:text-6xl font-black text-slate-950 mb-8 leading-[1.05] tracking-tight">
              Request Access, Resources, or a <span className="text-juice-600">Technical Review</span>.
            </h2>
            <p className="text-xl text-slate-900 mb-12 leading-relaxed font-black border-l-4 border-juice-500 pl-6">
              Assurative.ai operates on high-intent signals. Provide your details below, and a specialist will respond if relevant to our current orchestration layer.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-16 h-16 rounded-2xl bg-slate-950 flex items-center justify-center text-juice-400 shrink-0 shadow-2xl shadow-slate-900/20">
                  <ShieldCheck size={32} />
                </div>
                <div>
                   <h4 className="text-xl font-black text-slate-950 mb-2">Venture-Safe Attribution</h4>
                   <p className="text-base text-slate-800 leading-relaxed font-bold">Your data remains within the DC3 ecosystem. Attribution is tracked via secure nodes with full privacy compliance for institutional scale.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 border-2 border-slate-200 p-10 md:p-16 rounded-[3rem] shadow-2xl shadow-slate-200/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <Zap size={200} className="text-slate-900" />
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-10 relative z-10">
              <div className="space-y-8">
                <div className="space-y-3">
                  <label className="block text-[14px] font-black text-slate-950 uppercase tracking-[0.2em]">FULL NAME</label>
                  <input 
                    type="text" 
                    name="FULL_NAME"
                    required
                    disabled={formState === 'submitting'}
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    placeholder="e.g. Elena Bird"
                    className="w-full bg-white border-2 border-slate-200 rounded-[2rem] px-8 py-6 text-slate-950 font-black placeholder:text-slate-300 focus:outline-none focus:border-juice-500 transition-all text-xl disabled:opacity-50"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-[14px] font-black text-slate-950 uppercase tracking-[0.2em]">EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    name="EMAIL"
                    required
                    disabled={formState === 'submitting'}
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="e.g. elena@birdarch.io"
                    className="w-full bg-white border-2 border-slate-200 rounded-[2rem] px-8 py-6 text-slate-950 font-black placeholder:text-slate-300 focus:outline-none focus:border-juice-500 transition-all text-xl disabled:opacity-50"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-[14px] font-black text-slate-950 uppercase tracking-[0.2em]">WHATSAPP NUMBER (E.164)</label>
                  <div className="relative">
                    <input 
                      type="tel" 
                      name="PHONE"
                      required
                      disabled={formState === 'submitting'}
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-white border-2 border-slate-200 rounded-[2rem] px-8 py-6 text-slate-950 font-black placeholder:text-slate-300 focus:outline-none focus:border-juice-500 transition-all text-xl font-mono disabled:opacity-50"
                    />
                    <div className="absolute right-8 top-1/2 -translate-y-1/2 flex items-center gap-3">
                      <CheckCircle2 size={24} className="text-green-600" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-8 bg-white border-2 border-slate-100 rounded-[2rem] shadow-inner">
                <div className="flex items-center h-6 mt-1">
                  <input 
                    type="checkbox" 
                    id="consent"
                    required
                    disabled={formState === 'submitting'}
                    checked={formData.consent}
                    onChange={(e) => setFormData({...formData, consent: e.target.checked})}
                    className="w-7 h-7 rounded-xl border-4 border-slate-900 text-slate-950 focus:ring-slate-950 cursor-pointer disabled:opacity-50 appearance-none checked:bg-slate-950 transition-all relative after:content-[''] after:absolute after:inset-0 after:flex after:items-center after:justify-center after:text-white checked:after:content-['✓'] after:font-black after:text-lg"
                  />
                </div>
                <label htmlFor="consent" className="text-md text-slate-900 leading-relaxed font-black cursor-pointer">
                  I agree to be contacted by Assurative.ai (DC3, LLC) via email and WhatsApp regarding my request. I acknowledge that my data is handled securely under our <span className="text-juice-600 underline">Venture-Safe Attribution</span> protocol.
                </label>
              </div>

              <div className="space-y-4">
                <button 
                  type="submit" 
                  disabled={formState === 'submitting'}
                  className={`w-full py-8 text-white font-black text-2xl tracking-tight rounded-full transition-all flex items-center justify-center gap-6 group/btn shadow-[0_20px_50px_rgba(0,0,0,0.3)] ${
                    formState === 'submitting' 
                      ? 'bg-slate-700 cursor-not-allowed opacity-80' 
                      : 'bg-slate-950 hover:bg-slate-900 hover:scale-[1.02] active:scale-[0.98]'
                  }`}
                >
                  {formState === 'submitting' ? (
                    <>
                      <Loader2 size={28} className="animate-spin" /> Transmitting...
                    </>
                  ) : (
                    <>
                      <span>TRANSMIT SECURE INTENT</span>
                    </>
                  )}
                </button>
                
                <div className="flex items-center justify-center gap-4 text-[12px] text-slate-400 font-black uppercase tracking-[0.3em]">
                   <div className="h-px bg-slate-200 flex-1" />
                   PROTOCOL ACTIVE
                   <div className="h-px bg-slate-200 flex-1" />
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntentCapture;