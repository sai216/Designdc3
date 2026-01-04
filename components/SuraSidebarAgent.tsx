import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Zap, ShieldCheck, Cpu, ArrowRight, User } from 'lucide-react';
import { generateSuraResponse } from '../services/geminiService';

const SuraSidebarAgent: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [messages, setMessages] = useState<{ role: 'model' | 'user', text: string }[]>([
    { 
      role: 'model', 
      text: "This is SURA.\n\nI’m reviewing your eligibility based on verified signals—build history, intent, and reliability.\n\nIf qualified, I’ll route you to the right next step.\n\nShall we start?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (overrideText?: string) => {
    const textToSend = overrideText || input;
    if (!textToSend.trim() || loading) return;

    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setInput('');
    setLoading(true);
    window.dispatchEvent(new CustomEvent('ai-activity', { detail: true }));

    try {
      const response = await generateSuraResponse(textToSend, 'eligibility');
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
      window.dispatchEvent(new CustomEvent('ai-activity', { detail: false }));
    }
  };

  return (
    <div className="mt-6 border-t border-white/5 pt-6">
      {!isActive ? (
        <button 
          onClick={() => setIsActive(true)}
          className="w-full p-4 bg-juice-900/20 border border-juice-500/30 rounded-xl hover:bg-juice-900/30 transition-all group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-1">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-juice-500 flex items-center justify-center text-white shadow-lg shadow-juice-500/20 group-hover:scale-110 transition-transform">
              <MessageSquare size={20} />
            </div>
            <div className="text-left">
              <div className="text-sm font-bold text-white">Activate Sura Agent</div>
              <div className="text-[10px] text-juice-400 font-mono uppercase tracking-wider">WhatsApp BDR Integration</div>
            </div>
          </div>
        </button>
      ) : (
        <div className="bg-node-900 rounded-xl border border-white/10 flex flex-col h-[400px] shadow-2xl animate-in slide-in-from-bottom-4 duration-300">
           {/* Terminal Header */}
           <div className="p-3 border-b border-white/10 flex items-center justify-between bg-black/40">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-green-500 rounded-full" />
                 <span className="text-[10px] font-mono text-gray-400">SURA_XHARBOT_v4.02</span>
              </div>
              <button 
                onClick={() => setIsActive(false)}
                className="text-gray-600 hover:text-white transition-colors"
              >
                 <Zap size={12} />
              </button>
           </div>

           {/* Chat Content */}
           <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-2 ${m.role === 'user' ? 'flex-row-reverse' : ''}`}>
                   <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${m.role === 'model' ? 'bg-juice-600' : 'bg-node-700'}`}>
                      {m.role === 'model' ? <Cpu size={12} className="text-white"/> : <User size={12} className="text-white"/>}
                   </div>
                   <div className={`p-3 rounded-lg text-[11px] leading-relaxed max-w-[85%] ${m.role === 'model' ? 'bg-node-800 text-gray-300 border border-white/5' : 'bg-juice-600/20 text-white border border-juice-500/30'}`}>
                      <p className="whitespace-pre-wrap">{m.text}</p>
                   </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-2">
                   <div className="w-6 h-6 rounded-full bg-juice-600 flex items-center justify-center shrink-0">
                      <Cpu size={12} className="text-white animate-spin-slow"/>
                   </div>
                   <div className="p-2 rounded-lg bg-node-800 text-gray-500 text-[10px] font-mono">
                      SCRAPING_SIGNALS...
                   </div>
                </div>
              )}
           </div>

           {/* Quick Actions */}
           {messages.length === 1 && !loading && (
             <div className="px-4 pb-2 flex flex-wrap gap-2">
                <button 
                  onClick={() => handleSend("I want to check my Sovereign eligibility.")}
                  className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-gray-400 hover:text-white hover:border-juice-500 transition-all"
                >
                   Check Eligibility
                </button>
                <button 
                   onClick={() => handleSend("Tell me about the BDR Commission pathway.")}
                   className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] text-gray-400 hover:text-white hover:border-juice-500 transition-all"
                >
                   BDR Logic
                </button>
             </div>
           )}

           {/* Input Area */}
           <div className="p-3 border-t border-white/5 bg-black/20">
              <div className="flex gap-2">
                 <input 
                   type="text"
                   value={input}
                   onChange={(e) => setInput(e.target.value)}
                   onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                   placeholder="Signal intent..."
                   className="flex-1 bg-node-950 border border-white/5 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-juice-500 font-mono"
                 />
                 <button 
                   onClick={() => handleSend()}
                   className="p-2 bg-juice-600 text-white rounded-lg hover:bg-juice-500 transition-colors"
                 >
                    <Send size={14} />
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default SuraSidebarAgent;