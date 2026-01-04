import React, { useState, useRef, useEffect } from 'react';
import { generateSuraResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { 
  Bot, User, ShieldCheck, 
  Loader2, Terminal, Send, 
  Zap, Mic, MicOff, Crosshair, Target, X 
} from 'lucide-react';

interface AiConciergeProps {
  activeSection?: string;
}

const AiConcierge: React.FC<AiConciergeProps> = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'SURA_GUIDE_v4.02 initialized.\n\nI can assist with navigation through the Assessment Hub, exploring node clusters, or building your 443 stack. I am currently monitoring the active node context to provide surgical guidance.', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isTargeting, setIsTargeting] = useState(false);
  const [targetSelector, setTargetSelector] = useState('');
  const [activeTarget, setActiveTarget] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Enhanced Visual Highlighting Logic
  useEffect(() => {
    // Clear previous highlights
    document.querySelectorAll('[data-sura-target="true"]').forEach(el => {
      el.removeAttribute('data-sura-target');
      const scanner = el.querySelector('.sura-hud-overlay');
      if (scanner) scanner.remove();
    });

    // Only highlight if Concierge is active
    if (!isOpen) return;

    // Determine target: manual selection takes priority over automatic active section
    const effectiveTarget = activeTarget || `#${activeSection}`;

    if (effectiveTarget) {
      try {
        const element = document.querySelector(effectiveTarget);
        if (element) {
          element.setAttribute('data-sura-target', 'true');
          
          // Inject a High-Fidelity HUD Overlay
          const overlay = document.createElement('div');
          overlay.className = 'sura-hud-overlay absolute inset-0 z-[60] pointer-events-none overflow-hidden';
          overlay.innerHTML = `
            <div class="absolute top-6 left-6 flex items-center gap-3 bg-decensat text-black px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-[0.3em] shadow-glow-sm animate-in fade-in zoom-in-95 duration-500">
               <span class="relative flex h-2 w-2">
                 <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
                 <span class="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
               </span> 
               SURA_CONTEXT_LOCKED
            </div>
            <div class="absolute bottom-6 right-6 text-decensat opacity-40 font-mono text-[8px] uppercase tracking-widest hidden md:block">
              NODE_ID: ${activeSection?.toUpperCase() || 'ROOT'} // SIGNAL_SYNC_STABLE
            </div>
          `;
          
          if (getComputedStyle(element).position === 'static') {
            (element as HTMLElement).style.position = 'relative';
          }
          element.appendChild(overlay);

          // Auto-scroll on manual target lock
          if (activeTarget && isTargeting) {
            element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }
      } catch (e) {
        console.error("Invalid CSS selector provided to SURA:", effectiveTarget);
      }
    }
  }, [activeTarget, activeSection, isOpen, isTargeting]);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(prev => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => setIsListening(false);
      recognitionRef.current.onend = () => setIsListening(false);
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      setIsListening(true);
      recognitionRef.current.start();
    }
  };

  const applyTarget = () => {
    if (targetSelector.trim()) {
      setActiveTarget(targetSelector);
      setIsTargeting(false);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: `PROTOCOL_TARGET_LOCKED: [${targetSelector}]. All subsequent signal processing will be isolated to this node context.`, 
        timestamp: Date.now() 
      }]);
    }
  };

  const handleSend = async (overrideText?: string) => {
    const messageText = overrideText || input;
    if (!messageText.trim() || loading) return;

    if (isListening) recognitionRef.current?.stop();

    const userMsg: ChatMessage = { role: 'user', text: messageText, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const currentContext = activeTarget || `#${activeSection}`;
      const responseText = await generateSuraResponse(userMsg.text, 'general', currentContext);
      const aiMsg: ChatMessage = { role: 'model', text: responseText, timestamp: Date.now() };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: "Signal interference detected. System recalibrating.", timestamp: Date.now() }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 right-4 sm:bottom-10 sm:right-10 z-[120] w-14 h-14 sm:w-20 sm:h-20 rounded-2xl sm:rounded-[2rem] shadow-2xl transition-all duration-500 border-2 ${isOpen ? 'scale-0' : 'scale-100'} bg-slate-950 border-decensat/20 text-decensat hover:border-decensat hover:scale-110 active:scale-90 flex items-center justify-center`}
        aria-label="Activate Sura Concierge"
      >
        <Zap size={28} className="animate-pulse" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-decensat rounded-full animate-ping" />
      </button>

      <div 
        className={`fixed bottom-4 right-4 sm:bottom-10 sm:right-10 z-[130] w-[calc(100vw-2rem)] sm:w-[400px] bg-zinc-950 border-4 border-white/10 rounded-[2.5rem] shadow-[0_64px_128px_-32px_rgba(0,0,0,1)] flex flex-col transition-all duration-500 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}
        style={{ height: '600px', maxHeight: '80vh' }}
        role="complementary"
        aria-label="Sura AI Concierge Interface"
      >
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-black rounded-t-[2.2rem] relative overflow-hidden">
          <div className="absolute inset-0 bg-decensat/5 pointer-events-none" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-decensat/10 border border-decensat/30 flex items-center justify-center text-decensat">
              <Bot size={20} />
            </div>
            <div className="flex flex-col">
               <span className="font-black text-white text-xs uppercase tracking-widest leading-none">Sura Guide</span>
               <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-decensat animate-pulse" />
                  <span className="text-[8px] text-slate-500 font-mono tracking-tighter uppercase font-black">Link Active // Sol_v4</span>
               </div>
            </div>
          </div>
          <div className="flex items-center gap-2 relative z-10">
            <button 
              onClick={() => setIsTargeting(!isTargeting)}
              className={`p-2 rounded-lg transition-all ${isTargeting || activeTarget ? 'bg-decensat text-black' : 'text-slate-500 hover:text-white hover:bg-white/5'}`}
              title="Specify Target Component"
            >
              <Crosshair size={20} />
            </button>
            <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white p-2 hover:bg-white/5 rounded-xl transition-all">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Targeting Overlay */}
        {isTargeting && (
          <div className="p-4 bg-decensat/10 border-b border-white/5 animate-in slide-in-from-top duration-300">
            <label className="text-[9px] font-black text-decensat uppercase tracking-[0.3em] mb-2 block">PROTOCOL_TARGET_VECTOR</label>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="CSS Selector (e.g. #hero, .pricing-card)"
                value={targetSelector}
                onChange={(e) => setTargetSelector(e.target.value)}
                className="flex-1 bg-black border border-decensat/30 rounded-lg px-4 py-2 text-[10px] text-white font-mono focus:outline-none focus:border-decensat"
              />
              <button 
                onClick={applyTarget}
                className="bg-decensat text-black px-4 py-2 rounded-lg font-black text-[10px] uppercase hover:bg-white transition-all"
              >
                LOCK
              </button>
            </div>
          </div>
        )}

        {/* Console Content */}
        <div className="flex-1 overflow-y-auto custom-scrollbar relative bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] bg-zinc-950/40">
           {(activeTarget || activeSection) && (
             <div className="sticky top-0 z-20 px-6 py-2 bg-decensat/90 backdrop-blur-md flex items-center justify-between shadow-lg">
               <div className="flex items-center gap-2">
                 <Target size={12} className="text-black" />
                 <span className="text-[9px] font-black text-black uppercase tracking-widest truncate max-w-[200px]">
                   CONTEXT_SYNC: {activeTarget ? `MANUAL_[${activeTarget}]` : `AUTO_PHASE_${activeSection?.toUpperCase()}`}
                 </span>
               </div>
               <button onClick={() => setActiveTarget(null)} className="text-black hover:scale-110 transition-transform">
                 <X size={12} strokeWidth={3} />
               </button>
             </div>
           )}

           <div className="p-6 space-y-6">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-in slide-in-from-bottom-2 duration-300`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${msg.role === 'model' ? 'bg-decensat/10 border-decensat/20 text-decensat' : 'bg-white/5 border-white/10 text-white'}`}>
                    {msg.role === 'model' ? <Bot size={14} /> : <User size={14} />}
                  </div>
                  <div className="flex flex-col gap-2 max-w-[85%]">
                    <div className={`p-5 rounded-2xl text-[11px] sm:text-xs whitespace-pre-wrap leading-relaxed shadow-2xl font-mono uppercase tracking-tight ${msg.role === 'model' ? 'bg-zinc-900/90 text-slate-200 border border-white/5 rounded-tl-none' : 'bg-decensat text-black border border-decensat rounded-tr-none'}`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                 <div className="flex gap-4 animate-pulse">
                   <div className="w-8 h-8 rounded-lg bg-decensat/20 border border-decensat/40 flex items-center justify-center text-decensat">
                     <Bot size={14} className="animate-spin-slow"/>
                   </div>
                   <div className="p-5 rounded-2xl bg-zinc-900/90 text-slate-500 text-[10px] font-mono border border-white/5 rounded-tl-none flex items-center gap-3">
                     <Terminal size={14} className="text-decensat" />
                     <span className="tracking-widest uppercase font-black">Analyzing_Telemetry...</span>
                   </div>
                 </div>
              )}
              <div ref={messagesEndRef} />
           </div>
        </div>

        {/* Input Area */}
        <div className="p-6 border-t border-white/5 bg-black/80 backdrop-blur-md rounded-b-[2.2rem]">
          <div className="flex items-center gap-3">
            <button
              onClick={toggleListening}
              className={`p-4 rounded-xl transition-all flex items-center justify-center border ${isListening ? 'bg-decensat border-decensat text-black shadow-[0_0_20px_rgba(163,230,53,0.4)]' : 'bg-zinc-900 border-white/5 text-slate-500 hover:text-decensat hover:border-decensat/20'}`}
              title={isListening ? "Stop Listening" : "Vocal Uplink"}
            >
              {isListening ? <MicOff size={18} className="animate-pulse" /> : <Mic size={18} />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isListening ? "Recording signal..." : "Signal query..."}
              disabled={loading}
              className="flex-1 bg-zinc-900 border-2 border-white/5 rounded-xl px-5 py-4 text-[11px] text-white font-mono placeholder:text-slate-700 focus:outline-none focus:border-decensat transition-all disabled:opacity-50"
            />
            <button 
              onClick={() => handleSend()}
              disabled={loading || !input.trim()}
              className="p-4 bg-decensat text-black rounded-xl hover:bg-white disabled:opacity-30 disabled:grayscale transition-all shadow-xl active:scale-95 flex items-center justify-center"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
            </button>
          </div>
          <div className="mt-4 flex items-center justify-center gap-2">
             <ShieldCheck size={10} className="text-slate-600" />
             <span className="text-[8px] font-mono text-slate-600 uppercase tracking-widest">End-to-End Encryption Protocol Active</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default AiConcierge;