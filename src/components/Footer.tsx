import React from 'react';
import { NavigationTab } from '../types';
import { 
  Sparkles, 
  Globe2, 
  ShieldCheck, 
  HeartHandshake, 
  ArrowUpRight, 
  Github, 
  Twitter, 
  Linkedin,
  Cpu
} from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: NavigationTab) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="relative mt-24 border-t border-white/10 bg-[#0A0A0A] text-white/60 font-sans overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Column 1: Ecosystem Vision */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-white/30 bg-white/5 flex items-center justify-center font-mono font-bold text-white text-lg">
                A
              </div>
              <div>
                <span className="text-xl font-black tracking-tighter text-white font-syne uppercase">
                  AURA.INDEX
                </span>
                <p className="text-[10px] text-[#00FF57] font-mono tracking-[0.2em] uppercase">
                  STUDENT GROWTH SYSTEM
                </p>
              </div>
            </div>

            <p className="text-xs text-white/60 leading-relaxed pr-6">
              A global student-first ecosystem connecting high-potential talent with verified opportunities, 1:1 human mentorship, collaborative research, and personalized AI growth roadmaps.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00FF57]/10 border border-[#00FF57]/30 text-[#00FF57] text-[10px] font-mono uppercase">
                <span className="w-2 h-2 rounded-full bg-[#00FF57] animate-pulse" />
                <span>AURA Mesh Protocol Active</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-white/70 text-[10px] font-mono uppercase">
                <Globe2 className="w-3.5 h-3.5 text-white" />
                <span>48 Global University Nodes</span>
              </div>
            </div>
          </div>

          {/* Column 2: Ecosystem Pillars */}
          <div>
            <h4 className="text-xs font-bold text-white tracking-[0.2em] uppercase mb-4 font-mono">
              Ecosystem Pillars
            </h4>
            <ul className="space-y-2.5 text-xs font-mono uppercase">
              <li>
                <button onClick={() => setActiveTab('community')} className="hover:text-white transition-colors flex items-center gap-1 text-[#00FF57] font-bold">
                  AURA Community <ArrowUpRight className="w-3 h-3 text-[#00FF57]" />
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('passport')} className="hover:text-white transition-colors flex items-center gap-1">
                  AURA Passport <ArrowUpRight className="w-3 h-3 text-white/40" />
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('opportunities')} className="hover:text-white transition-colors flex items-center gap-1">
                  Opportunity Radar <ArrowUpRight className="w-3 h-3 text-white/40" />
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('career')} className="hover:text-white transition-colors flex items-center gap-1">
                  Career Explorer <ArrowUpRight className="w-3 h-3 text-white/40" />
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('human_library')} className="hover:text-white transition-colors flex items-center gap-1">
                  Human Library <ArrowUpRight className="w-3 h-3 text-white/40" />
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('colab')} className="hover:text-white transition-colors flex items-center gap-1">
                  Co-Lab Marketplace <ArrowUpRight className="w-3 h-3 text-white/40" />
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Philosophy */}
          <div>
            <h4 className="text-xs font-bold text-white tracking-[0.2em] uppercase mb-4 font-mono">
              Philosophy
            </h4>
            <ul className="space-y-2.5 text-xs font-mono uppercase">
              <li className="flex items-center gap-2 text-[#00FF57]">
                <HeartHandshake className="w-3.5 h-3.5 text-[#00FF57]" />
                Pay It Forward
              </li>
              <li className="flex items-center gap-2 text-white/80">
                <ShieldCheck className="w-3.5 h-3.5 text-white/60" />
                Verified Identity
              </li>
              <li className="flex items-center gap-2 text-white/80">
                <Sparkles className="w-3.5 h-3.5 text-white/60" />
                Zero Gatekeeping
              </li>
              <li className="flex items-center gap-2 text-white/80">
                <Cpu className="w-3.5 h-3.5 text-white/60" />
                Gemini AI Counsel
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter / Global Pass */}
          <div>
            <h4 className="text-xs font-bold text-white tracking-[0.2em] uppercase mb-4 font-mono">
              Activate Pass
            </h4>
            <p className="text-xs text-white/60 mb-3 leading-relaxed font-sans">
              Join 14,000+ students receiving weekly curated global research grants & fellowships.
            </p>
            <div className="flex flex-col gap-2 font-mono">
              <input 
                type="email" 
                placeholder="student@university.edu" 
                className="w-full px-3 py-2 rounded-xl bg-[#141414] border border-white/20 text-xs text-white placeholder-white/30 focus:outline-none focus:border-white transition-all"
              />
              <button 
                onClick={() => setActiveTab('passport')}
                className="w-full py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#E0E0E0] transition-all"
              >
                Claim Passport
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono uppercase text-white/40">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} AURA ECOSYSTEM FOUNDATION.</span>
          </div>

          <div className="flex items-center gap-6">
            <button onClick={(e) => { e.preventDefault(); setActiveTab('passport'); }} className="hover:text-white cursor-pointer transition-colors">Privacy Protocol</button>
            <button onClick={(e) => { e.preventDefault(); setActiveTab('passport'); }} className="hover:text-white cursor-pointer transition-colors">Verification Ledger</button>
            <button onClick={(e) => { e.preventDefault(); setActiveTab('home'); }} className="hover:text-white cursor-pointer transition-colors">Open Standards</button>
          </div>

          <div className="flex items-center gap-3">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="AURA GitHub Repository" className="p-2 rounded-full border border-white/20 hover:border-white text-white/60 hover:text-white transition-colors">
              <Github className="w-3.5 h-3.5" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="AURA Twitter Community" className="p-2 rounded-full border border-white/20 hover:border-white text-white/60 hover:text-white transition-colors">
              <Twitter className="w-3.5 h-3.5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="AURA LinkedIn Network" className="p-2 rounded-full border border-white/20 hover:border-white text-white/60 hover:text-white transition-colors">
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
