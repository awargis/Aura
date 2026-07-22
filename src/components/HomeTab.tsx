import React, { useState } from 'react';
import { NavigationTab, Opportunity, Mentor, PassportData } from '../types';
import { YourNextBestStep } from './YourNextBestStep';
import { 
  Sparkles, 
  Zap, 
  UserCheck, 
  Compass, 
  Briefcase, 
  BookOpen, 
  Users, 
  ArrowRight, 
  Globe, 
  HeartHandshake, 
  TrendingUp, 
  CheckCircle2,
  ChevronRight,
  Flame,
  Star,
  Layers,
  GraduationCap,
  Network,
  Share2,
  CircleDot,
  ArrowUpRight,
  Lightbulb,
  Target,
  FileText,
  Brain
} from 'lucide-react';

interface HomeTabProps {
  setActiveTab: (tab: NavigationTab) => void;
  passport: PassportData;
  opportunities: Opportunity[];
  mentors: Mentor[];
}

export const HomeTab: React.FC<HomeTabProps> = ({
  setActiveTab,
  passport,
  opportunities,
  mentors
}) => {
  // State for Ecosystem Node Inspector
  const [selectedNodeId, setSelectedNodeId] = useState<string>('community');

  // State for "What brings you to AURA today?" Interactive Selector
  const [selectedIntentId, setSelectedIntentId] = useState<string>('explore_careers');

  // 10 Custom Intent Options
  const intentOptions = [
    {
      id: 'explore_careers',
      title: 'Explore Careers',
      description: 'Deconstruct future-proof tech roles & skill trends.',
      icon: <Briefcase className="w-5 h-5" />,
      targetTab: 'career' as NavigationTab,
      category: 'Career Growth',
      recommendation: {
        heading: 'Recommended Roadmap: AI & Machine Learning Architect (2026)',
        detail: '12 Milestones • $145k Avg Starting Salary • 28% Industry Growth',
        actionText: 'Generate AI Career Roadmap'
      }
    },
    {
      id: 'find_opportunities',
      title: 'Find Opportunities',
      description: 'Discover $4.2M+ in research grants, fellowships & stipends.',
      icon: <Sparkles className="w-5 h-5" />,
      targetTab: 'opportunities' as NavigationTab,
      category: 'Grants & Stipends',
      recommendation: {
        heading: 'Top Match: CERN Quantum Computing Fellowship ($12,000)',
        detail: '98% Compatibility with your Python & Physics profile',
        actionText: 'Open Opportunity Radar'
      }
    },
    {
      id: 'get_guidance',
      title: 'Get Guidance',
      description: 'Book 1:1 micro-mentorship calls with CERN & VC luminaries.',
      icon: <BookOpen className="w-5 h-5" />,
      targetTab: 'human_library' as NavigationTab,
      category: '1:1 Mentorship',
      recommendation: {
        heading: 'Available Luminary: Dr. Elena Rostova (Quantum Lead @ CERN)',
        detail: 'Available Today at 4:00 PM EST • Borrow session for 150 AURA Pts',
        actionText: 'Book 1:1 Mentorship Session'
      }
    },
    {
      id: 'find_people',
      title: 'Find People',
      description: 'Connect with ambitious student peers across 48 countries.',
      icon: <Users className="w-5 h-5" />,
      targetTab: 'colab' as NavigationTab,
      category: 'Peer Network',
      recommendation: {
        heading: 'Active Study Squad: Quantum Algorithmic Pioneers (8 Members)',
        detail: 'Looking for 2 Rust & PyTorch co-builders for global paper co-authorship',
        actionText: 'Join Peer Community Matrix'
      }
    },
    {
      id: 'build_project',
      title: 'Build a Project',
      description: 'Co-author papers or ship open-source products together.',
      icon: <Layers className="w-5 h-5" />,
      targetTab: 'colab' as NavigationTab,
      category: 'Co-Lab Marketplace',
      recommendation: {
        heading: 'Live Co-Lab Project: Autonomous Swarm Drone Controller',
        detail: 'Open Roles: React Frontend, Embedded C++, Mathematical Modeling',
        actionText: 'Explore Co-Lab Marketplace'
      }
    },
    {
      id: 'study_abroad',
      title: 'Study Abroad',
      description: 'Access international exchange grants & university nodes.',
      icon: <Globe className="w-5 h-5" />,
      targetTab: 'opportunities' as NavigationTab,
      category: 'Global Exchange',
      recommendation: {
        heading: 'Featured Node: ETH Zurich Summer Quantum Exchange',
        detail: '$8,500 Stipend • 14 Days Remaining • Fully Funded Accommodation',
        actionText: 'View Exchange Opportunities'
      }
    },
    {
      id: 'prepare_exam',
      title: 'Prepare for an Exam',
      description: 'Join peer study circles & AI concept mastery hubs.',
      icon: <FileText className="w-5 h-5" />,
      targetTab: 'next_step' as NavigationTab,
      category: 'Study Squads',
      recommendation: {
        heading: 'Gemini AI Study Assistant Active',
        detail: 'Deconstruct your course syllabus into high-retention practice modules',
        actionText: 'Ask AI Next Step Counselor'
      }
    },
    {
      id: 'explore_research',
      title: 'Explore Research',
      description: 'Publish open research & claim undergraduate research stipends.',
      icon: <GraduationCap className="w-5 h-5" />,
      targetTab: 'opportunities' as NavigationTab,
      category: 'Academic Research',
      recommendation: {
        heading: 'MIT Media Lab Synthetic Intelligence Research Grant',
        detail: '$15,000 / Semester • Open to international undergraduate researchers',
        actionText: 'Browse Research Stipends'
      }
    },
    {
      id: 'prepare_career',
      title: 'Prepare for My Career',
      description: 'Audit your portfolio, simulate interviews & level up skills.',
      icon: <Target className="w-5 h-5" />,
      targetTab: 'passport' as NavigationTab,
      category: 'Portfolio Audit',
      recommendation: {
        heading: 'AURA Passport Level 4 Verified',
        detail: 'You have 1,250 Impact Points. Complete 1 endorsement to reach Level 5',
        actionText: 'Audit & Upgrade My Passport'
      }
    },
    {
      id: 'share_idea',
      title: 'Share an Idea',
      description: 'Pitch proposals for peer feedback & seed micro-grants.',
      icon: <Lightbulb className="w-5 h-5" />,
      targetTab: 'colab' as NavigationTab,
      category: 'Innovation Pitch',
      recommendation: {
        heading: 'AURA Student Seed Micro-Grant ($2,500 Pool)',
        detail: 'Submit a 300-word proposal to get peer reviews and initial seed backing',
        actionText: 'Post Proposal to Co-Lab'
      }
    }
  ];

  const activeIntent = intentOptions.find(i => i.id === selectedIntentId) || intentOptions[0];

  // Ecosystem visualization node details
  const ecosystemNodes = [
    {
      id: 'student',
      title: 'Student (You)',
      type: 'Core Identity',
      icon: <UserCheck className="w-5 h-5 text-white" />,
      tag: 'HUB NODE',
      description: 'Your verified AURA Passport acts as the single source of truth for your skills, achievements, and impact score.',
      connections: ['Community', 'Mentor', 'Career', 'Opportunity', 'Project', 'University'],
      targetTab: 'passport' as NavigationTab,
      metrics: '1 Verified Passport'
    },
    {
      id: 'community',
      title: 'Community',
      type: 'Peer Network',
      icon: <Users className="w-5 h-5 text-[#00FF57]" />,
      tag: 'GLOBAL PEERS',
      description: 'Find your people across 48+ countries. Join peer study squads, cross-border hackathon teams, and open discussion circles.',
      connections: ['Student', 'Project', 'University'],
      targetTab: 'colab' as NavigationTab,
      metrics: '14,280+ Students Active'
    },
    {
      id: 'mentor',
      title: 'Mentor',
      type: 'Human Library',
      icon: <BookOpen className="w-5 h-5 text-white" />,
      tag: '1:1 LUMINARIES',
      description: 'Borrow a Human for 1:1 guidance. Learn directly from CERN researchers, VC partners, and senior AI architects.',
      connections: ['Student', 'Career', 'Opportunity'],
      targetTab: 'human_library' as NavigationTab,
      metrics: '1,850+ Hours Booked'
    },
    {
      id: 'career',
      title: 'Career',
      type: 'AI Roadmaps',
      icon: <Briefcase className="w-5 h-5 text-white" />,
      tag: 'FUTURE SKILLS',
      description: 'Deconstruct high-growth tech roles into step-by-step milestones with Gemini-driven industry skill trends.',
      connections: ['Student', 'Mentor', 'Project'],
      targetTab: 'career' as NavigationTab,
      metrics: '2026 Tech Benchmarks'
    },
    {
      id: 'opportunity',
      title: 'Opportunity',
      type: 'Radar Feed',
      icon: <Compass className="w-5 h-5 text-[#00FF57]" />,
      tag: '$4.2M+ GRANTS',
      description: 'Real-time feed of vetted global research grants, stipends, hackathons, and international exchange programs.',
      connections: ['Student', 'Mentor', 'University'],
      targetTab: 'opportunities' as NavigationTab,
      metrics: '$4.2M+ Total Value'
    },
    {
      id: 'project',
      title: 'Project',
      type: 'Co-Lab Marketplace',
      icon: <Layers className="w-5 h-5 text-white" />,
      tag: 'REAL BUILD',
      description: 'Co-author open-source research papers, recruit technical co-founders, and build real-world products together.',
      connections: ['Student', 'Community', 'Career'],
      targetTab: 'colab' as NavigationTab,
      metrics: '420+ Live Projects'
    },
    {
      id: 'university',
      title: 'University',
      type: 'Global Nodes',
      icon: <GraduationCap className="w-5 h-5 text-white" />,
      tag: 'CAMPUS NETWORK',
      description: 'Connect your academic coursework and university lab affiliations with global research stipends and recognition.',
      connections: ['Student', 'Community', 'Opportunity'],
      targetTab: 'passport' as NavigationTab,
      metrics: '48 Partner Campuses'
    }
  ];

  const activeNode = ecosystemNodes.find(n => n.id === selectedNodeId) || ecosystemNodes[0];

  return (
    <div className="space-y-24 relative">

      {/* Hero Section - Upgraded Ecosystem Theme */}
      <section className="relative pt-8 pb-12 overflow-hidden">
        
        {/* Background Watermark Typography */}
        <div className="absolute -left-12 top-0 text-[16vw] font-black leading-[0.8] tracking-tighter opacity-[0.03] pointer-events-none uppercase select-none font-syne text-white">
          ECOSYSTEM
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10 space-y-10">
          
          {/* Status Bar */}
          <div className="flex flex-wrap items-center justify-between border-b border-white/10 pb-4 text-[10px] font-mono uppercase tracking-[0.2em] text-white/50 gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FF57] animate-ping" />
              <span className="text-[#00FF57] font-bold">AURA GLOBAL STUDENT ECOSYSTEM v2.04</span>
            </div>
            <div className="hidden md:block">48 DISTRIBUTED UNIVERSITY NODES</div>
            <div className="text-white/70">DISCOVER • CONNECT • BUILD • GROW</div>
          </div>

          {/* Primary Ecosystem Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-white text-[11px] font-mono uppercase tracking-[0.18em]">
            <Sparkles className="w-3.5 h-3.5 text-[#00FF57]" />
            <span>The Global Student Growth & Opportunity Ecosystem</span>
          </div>

          {/* Main Hero Headline & Core Messaging */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end relative z-10">
            <div className="lg:col-span-8 space-y-6">
              <h1 className="text-[42px] sm:text-[68px] md:text-[82px] leading-[0.9] font-black uppercase tracking-tighter text-white font-syne">
                YOUR FUTURE IS BIGGER THAN YOUR NEXT EXAM.
              </h1>

              {/* Core Methodology Lifecycle Ribbon */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-white/90">
                <span className="px-3 py-1 bg-white text-black rounded-full">DISCOVER</span>
                <span className="text-white/30">•</span>
                <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full">CONNECT</span>
                <span className="text-white/30">•</span>
                <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full">BUILD</span>
                <span className="text-white/30">•</span>
                <span className="px-3 py-1 bg-[#00FF57]/20 border border-[#00FF57]/40 text-[#00FF57] rounded-full">GROW</span>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="border-l-2 border-white/30 pl-5 space-y-2">
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed font-sans">
                  AURA is a global ecosystem where students discover possibilities, find their people, build meaningful projects, access opportunities, and learn from those who have already walked the path.
                </p>
              </div>

              {/* Action Call to Actions */}
              <div className="flex flex-col gap-3 pt-2">
                <button
                  onClick={() => setActiveTab('next_step')}
                  className="bg-white text-black px-7 py-4 rounded-full font-extrabold text-xs uppercase tracking-widest hover:bg-[#E0E0E0] transition-all flex items-center justify-center gap-2.5 shadow-lg active:scale-[0.98]"
                >
                  <Zap className="w-4 h-4 fill-black text-black" />
                  <span>Explore Your Possibilities</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setActiveTab('colab')}
                  className="border border-white/30 text-white px-7 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2.5 active:scale-[0.98]"
                >
                  <Users className="w-4 h-4 text-[#00FF57]" />
                  <span>Join Global Student Community</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Ecosystem Impact Ticker */}
          <footer className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/10 pt-8 gap-4 font-mono text-xs">
            <div className="flex flex-col gap-1 p-4 rounded-2xl bg-[#141414] border border-white/10">
              <span className="text-[10px] uppercase tracking-widest text-white/40">Verified Students</span>
              <span className="text-xl font-bold text-white">14,280+ Nodes</span>
            </div>
            <div className="flex flex-col gap-1 p-4 rounded-2xl bg-[#141414] border border-white/10">
              <span className="text-[10px] uppercase tracking-widest text-white/40">Research Grants</span>
              <span className="text-xl font-bold text-[#00FF57]">$4.2M+ Live</span>
            </div>
            <div className="flex flex-col gap-1 p-4 rounded-2xl bg-[#141414] border border-white/10">
              <span className="text-[10px] uppercase tracking-widest text-white/40">1:1 Mentorship</span>
              <span className="text-xl font-bold text-white">1,850+ Calls</span>
            </div>
            <div className="flex flex-col gap-1 p-4 rounded-2xl bg-[#141414] border border-white/10 justify-between">
              <span className="text-[10px] uppercase tracking-widest text-white/40">Zero Gatekeeping</span>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-white">100% Open</span>
                <div className="flex gap-1 items-end">
                  <div className="w-1 h-3 bg-white/20"></div>
                  <div className="w-1 h-5 bg-white/40"></div>
                  <div className="w-1 h-7 bg-[#00FF57]"></div>
                </div>
              </div>
            </div>
          </footer>

        </div>
      </section>

      {/* REUSABLE AURA COMPONENT: "YOUR NEXT BEST STEP" */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <YourNextBestStep setActiveTab={setActiveTab} />

        {/* ASK AURA FEATURE SPOTLIGHT BANNER */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-amber-950/60 via-[#16120B] to-[#0D1016] border border-amber-500/40 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          
          <div className="space-y-3 relative z-10 max-w-2xl">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
                <Brain className="w-4 h-4 text-amber-400" />
              </div>
              <span className="text-xs font-bold font-mono text-amber-400 uppercase tracking-widest bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                PROTOTYPE AI GUIDANCE • ASK AURA
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-white">
              ASK AURA: Your guide for exploring possibilities.
            </h3>

            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Have questions about careers, studying abroad, early research, or project ideas? Get structured guidance, pathways, self-reflection prompts, and clear content badges.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] font-mono text-gray-400">
              <span className="text-amber-300 font-semibold">Example prompts:</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">"Math & CS Careers"</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">"Study Abroad First Steps"</span>
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10">"Enter Research"</span>
            </div>
          </div>

          <button
            onClick={() => setActiveTab('ask_aura')}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg hover:shadow-amber-500/20 transition-all shrink-0 active:scale-95 relative z-10"
          >
            <span>Ask AURA Anything</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* NEW INTERACTIVE SECTION: "What brings you to AURA today?" */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-white/10 pb-6 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00FF57]/10 border border-[#00FF57]/30 text-[#00FF57] text-[10px] font-mono uppercase tracking-[0.2em] font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>INTERACTIVE DISCOVERY</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase font-syne">
            What brings you to AURA today?
          </h2>
          <p className="text-white/70 text-xs sm:text-sm font-sans max-w-2xl">
            Start wherever you are. AURA will help you discover where you can go next.
          </p>
        </div>

        {/* 10 Selectable Intent Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {intentOptions.map((item) => {
            const isSelected = selectedIntentId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedIntentId(item.id)}
                className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 cursor-pointer group ${
                  isSelected
                    ? 'bg-white text-black border-white shadow-xl scale-[1.03] ring-2 ring-white/50'
                    : 'bg-[#141414] text-white border-white/10 hover:border-white/40 hover:bg-[#1C1C1C] hover:-translate-y-1'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className={`p-2.5 rounded-xl transition-transform group-hover:scale-110 ${
                    isSelected ? 'bg-black text-white' : 'bg-white/10 text-[#00FF57]'
                  }`}>
                    {item.icon}
                  </div>
                  <span className={`text-[8px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-widest ${
                    isSelected ? 'bg-black/10 text-black border border-black/20' : 'bg-white/5 text-white/40 border border-white/10'
                  }`}>
                    {item.category}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className={`text-sm font-black uppercase tracking-tight font-syne leading-tight ${
                    isSelected ? 'text-black' : 'text-white group-hover:text-[#00FF57]'
                  }`}>
                    {item.title}
                  </h3>
                  <p className={`text-[10px] leading-relaxed line-clamp-2 ${
                    isSelected ? 'text-black/70' : 'text-white/50'
                  }`}>
                    {item.description}
                  </p>
                </div>

                <div className={`pt-2 border-t text-[9px] font-mono uppercase font-bold flex items-center justify-between ${
                  isSelected ? 'border-black/10 text-black' : 'border-white/10 text-white/40'
                }`}>
                  <span>{isSelected ? 'ACTIVE SELECTION' : 'CLICK TO EXPLORE'}</span>
                  <ChevronRight className={`w-3 h-3 ${isSelected ? 'text-black' : 'text-white/40'}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Contextual Next Step Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#0F0F0F] border border-white/20 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00FF57] animate-ping" />
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#00FF57]">
                INTELLIGENT NEXT STEP DISCOVERY
              </span>
            </div>
            <h4 className="text-xl sm:text-2xl font-black uppercase text-white font-syne">
              {activeIntent.recommendation.heading}
            </h4>
            <p className="text-xs text-white/70 font-mono">
              {activeIntent.recommendation.detail}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <button
              onClick={() => setActiveTab(activeIntent.targetTab)}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#00FF57] text-black font-extrabold text-xs uppercase tracking-widest hover:bg-[#00E04D] transition-all flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]"
            >
              <span>{activeIntent.recommendation.actionText}</span>
              <ArrowUpRight className="w-4 h-4 text-black" />
            </button>
          </div>
        </div>

      </section>

      {/* Visually Elegant Ecosystem Visualization */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#00FF57] uppercase">
              INTERACTIVE ARCHITECTURE
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase font-syne">
              The Connected Ecosystem
            </h2>
          </div>
          <p className="text-white/60 text-xs max-w-md font-mono">
            Click any node in the matrix to see how AURA seamlessly interconnects student identity with mentors, projects, and global opportunities.
          </p>
        </div>

        {/* Ecosystem Relational Matrix Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#141414] border border-white/10 rounded-3xl p-6 sm:p-8">
          
          {/* Node Selection Map (Left Side - 7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between text-[10px] font-mono text-white/40 uppercase tracking-widest pb-2 border-b border-white/10">
              <span>SELECT NODE TO INSPECT RELATIONSHIPS</span>
              <span>7 CORE PILLARS</span>
            </div>

            {/* Central Node Display + Radial Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ecosystemNodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                const isHub = node.id === 'student';

                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`text-left p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3 relative overflow-hidden group ${
                      isSelected
                        ? 'bg-white text-black border-white shadow-xl scale-[1.02]'
                        : isHub
                        ? 'bg-white/10 text-white border-white/30 hover:border-white'
                        : 'bg-[#0F0F0F] text-white border-white/10 hover:border-white/30 hover:bg-[#1A1A1A]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className={`p-2 rounded-xl flex items-center justify-center ${
                        isSelected 
                          ? 'bg-black text-white' 
                          : 'bg-white/10 text-white'
                      }`}>
                        {node.icon}
                      </div>

                      <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        isSelected 
                          ? 'bg-black/10 text-black border border-black/20' 
                          : 'bg-white/5 text-white/50 border border-white/10'
                      }`}>
                        {node.tag}
                      </span>
                    </div>

                    <div>
                      <h4 className={`text-base font-black uppercase tracking-tight font-syne ${
                        isSelected ? 'text-black' : 'text-white'
                      }`}>
                        {node.title}
                      </h4>
                      <p className={`text-[10px] font-mono ${
                        isSelected ? 'text-black/70' : 'text-white/50'
                      }`}>
                        {node.type}
                      </p>
                    </div>

                    {/* Dynamic connection indicator pill */}
                    <div className="flex items-center justify-between pt-2 border-t border-current/10 text-[9px] font-mono uppercase">
                      <span>{node.metrics}</span>
                      <span className="font-bold flex items-center gap-1">
                        Connects <Network className="w-3 h-3" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Relational Inspector Card (Right Side - 5 Cols) */}
          <div className="lg:col-span-5 bg-[#0F0F0F] border border-white/15 rounded-2xl p-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <div className="p-2 rounded-xl bg-white/10 text-[#00FF57]">
                    {activeNode.icon}
                  </div>
                  <div>
                    <span className="text-[9px] font-mono font-bold text-[#00FF57] uppercase tracking-widest">RELATIONAL NODE</span>
                    <h3 className="text-xl font-black uppercase text-white font-syne">{activeNode.title}</h3>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-white/40 border border-white/20 px-2.5 py-1 rounded-full uppercase">
                  {activeNode.type}
                </span>
              </div>

              <div className="space-y-3">
                <p className="text-xs text-white/80 leading-relaxed font-sans">
                  {activeNode.description}
                </p>

                {/* Direct Connections List */}
                <div className="space-y-2 pt-2">
                  <span className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-widest block">
                    ACTIVE RELATIONAL FLOWS
                  </span>
                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                    {activeNode.connections.map((c, i) => (
                      <span key={i} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/80 flex items-center gap-1">
                        <CircleDot className="w-2.5 h-2.5 text-[#00FF57]" />
                        <span>{activeNode.title} ↔ {c}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-white/50">Ecosystem Status</span>
                <span className="text-[#00FF57] font-bold">100% Synchronized</span>
              </div>

              <button
                onClick={() => setActiveTab(activeNode.targetTab)}
                className="w-full py-3 rounded-full bg-white text-black font-extrabold text-xs uppercase tracking-widest hover:bg-[#E0E0E0] transition-all flex items-center justify-center gap-2"
              >
                <span>Explore {activeNode.title} Node</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Feature Grid - Bold Architecture for 6 Core Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#00FF57] uppercase">
              ECOSYSTEM FRAMEWORK
            </span>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase font-syne">
              Six Pillars of AURA
            </h2>
          </div>
          <p className="text-white/60 text-xs max-w-md font-mono">
            Every module feeds into the next — transforming personal skills into global research opportunities and verified impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Pillar 1: AURA Passport */}
          <div 
            onClick={() => setActiveTab('passport')}
            className="group relative p-8 rounded-3xl bg-[#141414] border border-white/10 hover:border-white/40 hover:bg-[#1A1A1A] cursor-pointer space-y-6 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-white/40 border border-white/20 px-3 py-1 rounded-full">
                Pillar // 01
              </span>
              <UserCheck className="w-5 h-5 text-white/80 group-hover:scale-110 transition-transform" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tight text-white font-syne">
                AURA Passport
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                Your portable digital identity. Consolidate coursework, repos, peer endorsements, and impact points in one ledger.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40 uppercase tracking-widest">
              <span>Verified Identity Ledger</span>
              <span className="text-[#00FF57]">Active</span>
            </div>
          </div>

          {/* Pillar 2: Opportunity Radar */}
          <div 
            onClick={() => setActiveTab('opportunities')}
            className="group relative p-8 rounded-3xl bg-[#141414] border border-white/10 hover:border-white/40 hover:bg-[#1A1A1A] cursor-pointer space-y-6 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#00FF57] border border-[#00FF57]/30 px-3 py-1 rounded-full bg-[#00FF57]/5">
                Pillar // 02
              </span>
              <Compass className="w-5 h-5 text-[#00FF57] group-hover:scale-110 transition-transform" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tight text-white font-syne">
                Opportunity Radar
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                Real-time feed of vetted global research grants, hackathons, and fellowships with AI compatibility scoring.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40 uppercase tracking-widest">
              <span>Real-Time Filter</span>
              <span className="text-[#00FF57]">$4.2M Live</span>
            </div>
          </div>

          {/* Pillar 3: Career Explorer */}
          <div 
            onClick={() => setActiveTab('career')}
            className="group relative p-8 rounded-3xl bg-[#141414] border border-white/10 hover:border-white/40 hover:bg-[#1A1A1A] cursor-pointer space-y-6 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-white/40 border border-white/20 px-3 py-1 rounded-full">
                Pillar // 03
              </span>
              <Briefcase className="w-5 h-5 text-white/80 group-hover:scale-110 transition-transform" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tight text-white font-syne">
                Career Explorer
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                Deconstruct target tech pathways into milestone steps. Generate dynamic career roadmaps with AI.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40 uppercase tracking-widest">
              <span>Roadmap Generator</span>
              <span className="text-white font-bold">2026 Tech</span>
            </div>
          </div>

          {/* Pillar 4: Human Library */}
          <div 
            onClick={() => setActiveTab('human_library')}
            className="group relative p-8 rounded-3xl bg-[#141414] border border-white/10 hover:border-white/40 hover:bg-[#1A1A1A] cursor-pointer space-y-6 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-white/40 border border-white/20 px-3 py-1 rounded-full">
                Pillar // 04
              </span>
              <BookOpen className="w-5 h-5 text-white/80 group-hover:scale-110 transition-transform" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tight text-white font-syne">
                Human Library
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                "Borrow a Human" for 1:1 guidance from quantum researchers, VC partners, and senior AI engineers.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40 uppercase tracking-widest">
              <span>Verified Mentors</span>
              <span className="text-white font-bold">1:1 Office Hours</span>
            </div>
          </div>

          {/* Pillar 5: Projects & Co-Lab */}
          <div 
            onClick={() => setActiveTab('colab')}
            className="group relative p-8 rounded-3xl bg-[#141414] border border-white/10 hover:border-white/40 hover:bg-[#1A1A1A] cursor-pointer space-y-6 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-white/40 border border-white/20 px-3 py-1 rounded-full">
                Pillar // 05
              </span>
              <Users className="w-5 h-5 text-white/80 group-hover:scale-110 transition-transform" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tight text-white font-syne">
                Co-Lab Marketplace
              </h3>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                Cross-border student team marketplace. Recruit technical co-founders and ship open-source research.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] font-mono text-white/40 uppercase tracking-widest">
              <span>Cross-Border Teams</span>
              <span className="text-[#00FF57]">Co-Author Grants</span>
            </div>
          </div>

          {/* Pillar 6: AI Next Step Assistant */}
          <div 
            onClick={() => setActiveTab('next_step')}
            className="group relative p-8 rounded-3xl bg-white text-black border border-white cursor-pointer space-y-6 hover:bg-[#F0F0F0] transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-extrabold uppercase tracking-[0.2em] bg-black text-white px-3 py-1 rounded-full">
                Pillar // 06 • AI ENGINE
              </span>
              <Zap className="w-5 h-5 fill-black text-black group-hover:scale-110 transition-transform" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-black uppercase tracking-tight text-black font-syne">
                "Next Best Step"
              </h3>
              <p className="text-xs text-black/80 leading-relaxed font-sans">
                Gemini 3.6 counselor evaluating your live AURA Passport to prescribe your single highest-impact move.
              </p>
            </div>

            <div className="pt-4 border-t border-black/10 flex items-center justify-between text-[10px] font-mono text-black/60 uppercase tracking-widest font-bold">
              <span>Gemini 3.6 Protocol</span>
              <span>Instant Counsel →</span>
            </div>
          </div>

        </div>
      </section>

      {/* Pay It Forward Philosophy Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-[#141414] border border-white/20 space-y-8 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-mono uppercase tracking-[0.2em]">
                <HeartHandshake className="w-4 h-4 text-[#00FF57]" />
                <span>THE AURA PHILOSOPHY</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tighter uppercase font-syne leading-tight">
                PAY IT FORWARD.<br/>ZERO GATEKEEPING.
              </h2>

              <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
                AURA eliminates structural barriers. When you win an opportunity or complete a milestone, you "Pay It Forward" by mentoring junior peers or hosting open study circles — earning AURA Impact Points that unlock higher tier grants.
              </p>

              <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs">
                <div className="flex items-center gap-2 text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-[#00FF57]" />
                  <span>Mentorship yields AURA Impact Points</span>
                </div>
                <div className="flex items-center gap-2 text-white/80">
                  <CheckCircle2 className="w-4 h-4 text-[#00FF57]" />
                  <span>Transparent peer verification</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0F0F0F] p-6 rounded-2xl border border-white/20 space-y-4">
              <div className="flex items-center justify-between text-[10px] font-mono text-white/60 uppercase tracking-[0.2em] border-b border-white/10 pb-3">
                <span>IMPACT CYCLE</span>
                <span className="text-[#00FF57]">ACTIVE LEDGER</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-mono text-xs font-black text-black bg-white px-2 py-0.5 rounded">01</span>
                  <div>
                    <div className="font-bold text-white uppercase tracking-wider">Receive Mentorship</div>
                    <div className="text-white/50 text-[11px]">Learn from CERN & VC mentors</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-mono text-xs font-black text-black bg-[#00FF57] px-2 py-0.5 rounded">02</span>
                  <div>
                    <div className="font-bold text-white uppercase tracking-wider">Build in Co-Lab</div>
                    <div className="text-white/50 text-[11px]">Ship open research with peer team</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="font-mono text-xs font-black text-black bg-white px-2 py-0.5 rounded">03</span>
                  <div>
                    <div className="font-bold text-white uppercase tracking-wider">Mentor Junior Peers</div>
                    <div className="text-white/50 text-[11px]">Earn +500 Impact Points</div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('human_library')}
                className="w-full py-3 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#E0E0E0] transition-all text-center"
              >
                Become a Peer Mentor
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Radar Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#00FF57] tracking-[0.2em] uppercase">LIVE RADAR</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight font-syne">Featured Opportunities</h2>
          </div>
          <button
            onClick={() => setActiveTab('opportunities')}
            className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-widest text-white/70 hover:text-white transition-colors"
          >
            <span>View All Radar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.slice(0, 3).map((opp) => (
            <div 
              key={opp.id}
              onClick={() => setActiveTab('opportunities')}
              className="p-6 rounded-3xl bg-[#141414] border border-white/10 hover:border-white/40 cursor-pointer flex flex-col justify-between space-y-4 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-[10px] font-mono uppercase font-bold tracking-wider">
                    {opp.type}
                  </span>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00FF57]/10 border border-[#00FF57]/30 text-[#00FF57] text-[10px] font-bold font-mono uppercase">
                    <Flame className="w-3.5 h-3.5" />
                    <span>{opp.auraMatchScore}% Match</span>
                  </div>
                </div>

                <h3 className="text-lg font-black text-white uppercase tracking-tight font-syne hover:text-white/80 transition-colors line-clamp-2">
                  {opp.title}
                </h3>

                <p className="text-xs text-white/60 line-clamp-2 leading-relaxed font-sans">
                  {opp.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="text-xs font-mono font-bold text-[#00FF57]">
                  {opp.stipendOrPrize}
                </div>
                <div className="flex items-center justify-between text-[10px] font-mono text-white/40 uppercase">
                  <span>Deadline: {opp.deadline}</span>
                  <span className="text-white font-bold">Details →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Human Library Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="text-[10px] font-mono font-bold text-white/50 tracking-[0.2em] uppercase">HUMAN LIBRARY</span>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight font-syne">1:1 Mentorship Luminaries</h2>
          </div>
          <button
            onClick={() => setActiveTab('human_library')}
            className="flex items-center gap-2 text-xs font-bold font-mono uppercase tracking-widest text-white/70 hover:text-white transition-colors"
          >
            <span>Browse Library</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mentors.slice(0, 4).map((m) => (
            <div 
              key={m.id}
              onClick={() => setActiveTab('human_library')}
              className="p-5 rounded-3xl bg-[#141414] border border-white/10 hover:border-white/40 cursor-pointer space-y-4 flex flex-col justify-between transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <img src={m.avatarUrl} alt={m.name} className="w-12 h-12 rounded-full object-cover border-2 border-white/30" />
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase font-syne">{m.name}</h4>
                    <p className="text-[10px] font-mono text-white/60">{m.title}</p>
                    <p className="text-[10px] font-mono text-white/40">{m.organization}</p>
                  </div>
                </div>

                <p className="text-xs text-white/60 line-clamp-2 leading-relaxed italic">
                  "{m.bio}"
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-white font-bold font-mono">
                  <Star className="w-3.5 h-3.5 fill-white text-white" />
                  <span>{m.rating}</span>
                </div>
                <span className="text-[10px] font-mono text-[#00FF57] bg-[#00FF57]/10 px-2.5 py-1 rounded-full border border-[#00FF57]/20 uppercase font-bold">
                  {m.hourlyPoints} Pts
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
