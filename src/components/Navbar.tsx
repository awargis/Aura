import React from 'react';
import { NavigationTab, PassportData } from '../types';
import { 
  Sparkles, 
  Compass, 
  UserCheck, 
  Briefcase, 
  BookOpen, 
  Users, 
  Zap, 
  Clock,
  ShieldCheck,
  ChevronRight,
  MessageSquare,
  Rocket,
  Layers,
  Brain
} from 'lucide-react';

interface NavbarProps {
  activeTab: NavigationTab;
  setActiveTab: (tab: NavigationTab) => void;
  passport: PassportData;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, passport }) => {
  const navItems: { id: NavigationTab; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: 'Ecosystem', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'ask_aura', label: 'Ask AURA', icon: <Brain className="w-4 h-4 text-amber-400" />, badge: 'GUIDE' },
    { id: 'community', label: 'Community', icon: <MessageSquare className="w-4 h-4" />, badge: 'NEW' },
    { id: 'opportunities', label: 'Radar', icon: <Compass className="w-4 h-4" />, badge: 'LIVE' },
    { id: 'next_step', label: 'AI Guide', icon: <Zap className="w-4 h-4" />, badge: 'AI' },
    { id: 'passport', label: 'Passport', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'career', label: 'Careers', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'human_library', label: 'Human Library', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'colab', label: 'Projects', icon: <Rocket className="w-4 h-4" />, badge: 'BUILD' },
    { id: 'real_journeys', label: 'Real Journeys', icon: <Layers className="w-4 h-4" />, badge: 'STORIES' },
    { id: 'journey', label: 'Journey', icon: <Clock className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0F0F0F]/90 backdrop-blur-md border-b border-white/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Branding - Bold Typography Studio.Index aesthetic */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 border border-white/30 rounded-full flex items-center justify-center bg-white/5 group-hover:border-white transition-all">
              <span className="font-black text-sm tracking-tighter text-white font-mono">
                A
              </span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-black tracking-tighter uppercase text-white font-syne">
                  AURA.INDEX
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[9px] font-mono font-bold tracking-[0.2em] text-[#00FF57] bg-[#00FF57]/10 border border-[#00FF57]/20 rounded-full">
                  v2.04
                </span>
              </div>
              <span className="text-[9px] text-white/50 tracking-[0.2em] font-mono uppercase">
                Global Student Framework
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#141414] p-1.5 rounded-full border border-white/10 overflow-x-auto max-w-lg xl:max-w-none no-scrollbar">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'text-black bg-white shadow-md'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className={isActive ? 'text-black' : 'text-white/60'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className={`px-1.5 py-0.2 text-[8px] font-mono font-bold rounded-full uppercase tracking-wider ${
                      item.badge === 'AI' 
                        ? 'bg-[#00FF57] text-black' 
                        : 'bg-white/20 text-white'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* User Passport Pill & Quick Access */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('passport')}
              className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-full bg-[#141414] hover:bg-[#1C1C1C] border border-white/20 transition-all text-xs group"
            >
              <div className="flex items-center gap-1.5 text-[#00FF57] font-bold font-mono text-xs">
                <Zap className="w-3.5 h-3.5 fill-[#00FF57]" />
                <span>{passport.impactPoints.toLocaleString()}</span>
                <span className="text-[9px] text-white/40 font-mono">PTS</span>
              </div>
              <div className="w-[1px] h-4 bg-white/20" />
              <div className="flex items-center gap-2">
                <img 
                  src={passport.avatarUrl} 
                  alt={passport.name} 
                  className="w-5 h-5 rounded-full object-cover border border-white/40"
                />
                <span className="font-bold text-xs uppercase tracking-wider text-white group-hover:text-white/80 transition-colors">
                  {passport.name}
                </span>
                <ShieldCheck className="w-3.5 h-3.5 text-white/70" />
              </div>
            </button>

            <button
              onClick={() => setActiveTab('next_step')}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#E0E0E0] transition-all shadow-md active:scale-[0.98]"
            >
              <Zap className="w-4 h-4 fill-black" />
              <span className="hidden sm:inline">AI Next Step</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Mobile Navigation Scroll Ribbon */}
        <div className="lg:hidden flex items-center gap-2 py-2 overflow-x-auto no-scrollbar border-t border-white/10">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest whitespace-nowrap ${
                activeTab === item.id
                  ? 'bg-white text-black font-bold'
                  : 'bg-white/5 text-white/60 hover:text-white'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>

      </div>
    </header>
  );
};
