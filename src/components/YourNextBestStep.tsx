import React, { useState } from 'react';
import { NavigationTab } from '../types';
import { 
  Sparkles, 
  ArrowRight, 
  Compass, 
  CheckCircle2, 
  BookOpen, 
  Users, 
  Code, 
  FileText, 
  Target, 
  GraduationCap, 
  Info,
  ChevronRight,
  Flame,
  Zap,
  Check,
  RotateCcw,
  SlidersHorizontal
} from 'lucide-react';

export interface ContextualStepState {
  id: string;
  category: 'Explore a Career' | 'Complete a Skill' | 'Apply for Opportunity' | 'Join a Community' | 'Find a Mentor' | 'Start a Project' | 'Prepare Application';
  contextText: string;
  stepTitle: string;
  actionText: string;
  ctaLabel: string;
  targetTab: NavigationTab;
  reasoning: string;
  estTime: string;
  impactPoints: number;
  icon: React.ReactNode;
  badgeColor: string;
}

const DEMO_STATES: ContextualStepState[] = [
  {
    id: 'explore-career',
    category: 'Explore a Career',
    contextText: 'You expressed interest in AI, Mathematics, and Quantum Systems.',
    stepTitle: 'Explore the Quantum Software Architect Career Path',
    actionText: 'Review the 2026 Quantum Architect roadmap and compare required linear algebra & Rust skill benchmarks.',
    ctaLabel: 'Explore Career Roadmap',
    targetTab: 'career',
    reasoning: 'Matches your physics and high-performance computing profile on AURA Passport.',
    estTime: '10 Mins',
    impactPoints: 150,
    icon: <Compass className="w-5 h-5 text-cyan-400" />,
    badgeColor: 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10'
  },
  {
    id: 'complete-skill',
    category: 'Complete a Skill',
    contextText: 'You verified PyTorch Basics and are building Transformer models.',
    stepTitle: 'Complete the Multi-Head Attention Code Module',
    actionText: 'Finish the hands-on tensor dot-product exercise to complete your Deep Learning skill credential on Passport.',
    ctaLabel: 'Verify Skill Module',
    targetTab: 'passport',
    reasoning: 'Attention mechanisms are required for 85% of advanced AI Research positions.',
    estTime: '25 Mins',
    impactPoints: 300,
    icon: <Code className="w-5 h-5 text-purple-400" />,
    badgeColor: 'border-purple-500/30 text-purple-300 bg-purple-500/10'
  },
  {
    id: 'apply-opportunity',
    category: 'Apply for Opportunity',
    contextText: 'Your profile has a 98% Compatibility score with CERN Quantum Research.',
    stepTitle: 'Draft Statement of Purpose for CERN Fellowship',
    actionText: 'Prepare your 2-paragraph research interest statement before the June 1st fellowship submission deadline.',
    ctaLabel: 'Start Fellowship Application',
    targetTab: 'opportunities',
    reasoning: 'CERN provides $12,000 stipends for undergraduate quantum researchers.',
    estTime: '20 Mins',
    impactPoints: 400,
    icon: <Sparkles className="w-5 h-5 text-emerald-400" />,
    badgeColor: 'border-emerald-500/30 text-emerald-300 bg-emerald-500/10'
  },
  {
    id: 'join-community',
    category: 'Join a Community',
    contextText: 'You are interested in AI and Mathematics and seeking peer accountability.',
    stepTitle: 'Explore 3 beginner-friendly AI projects and join an AI community',
    actionText: 'Connect with the Open-Source AI Builders Guild in Co-Lab and join 14 student peers co-authoring papers.',
    ctaLabel: 'Take This Step',
    targetTab: 'colab',
    reasoning: 'Students who build in peer squads are 3.4x more likely to publish co-authored research.',
    estTime: '5 Mins',
    impactPoints: 200,
    icon: <Users className="w-5 h-5 text-indigo-400" />,
    badgeColor: 'border-indigo-500/30 text-indigo-300 bg-indigo-500/10'
  },
  {
    id: 'find-mentor',
    category: 'Find a Mentor',
    contextText: 'You are exploring AI Research paths and academic publishing.',
    stepTitle: 'Book 1:1 Coffee Chat with Dr. Elena Rostova',
    actionText: 'Schedule a 20-minute video session with CERN Senior Quantum Scientist in the Human Library.',
    ctaLabel: 'Book 1:1 Coffee Chat',
    targetTab: 'human_library',
    reasoning: 'Dr. Rostova specializes in helping undergraduate researchers secure top-tier lab invitations.',
    estTime: '15 Mins',
    impactPoints: 250,
    icon: <BookOpen className="w-5 h-5 text-amber-400" />,
    badgeColor: 'border-amber-500/30 text-amber-300 bg-amber-500/10'
  },
  {
    id: 'start-project',
    category: 'Start a Project',
    contextText: 'You completed Python & PyTorch basics and need open-source proof-of-work.',
    stepTitle: 'Start the PyTorch Micro-Transformer Co-Lab',
    actionText: 'Build a custom self-attention block from scratch and invite 2 student co-builders to test benchmark speed.',
    ctaLabel: 'Launch Co-Lab Project',
    targetTab: 'colab',
    reasoning: 'Demonstrates hands-on engineering ability directly to academic lab reviewers.',
    estTime: '2 Hours',
    impactPoints: 500,
    icon: <Target className="w-5 h-5 text-rose-400" />,
    badgeColor: 'border-rose-500/30 text-rose-300 bg-rose-500/10'
  },
  {
    id: 'prepare-application',
    category: 'Prepare Application',
    contextText: 'Your CERN Quantum Research application deadline is in 12 days.',
    stepTitle: 'Review & Verify Application Portfolio Pack',
    actionText: 'Link your 2 verified AURA Passport projects and request a peer review on your draft research essay.',
    ctaLabel: 'Review Application Pack',
    targetTab: 'opportunities',
    reasoning: 'Applications with 2+ verified Passport projects have an 88% higher acceptance rate.',
    estTime: '15 Mins',
    impactPoints: 350,
    icon: <FileText className="w-5 h-5 text-cyan-300" />,
    badgeColor: 'border-cyan-400/30 text-cyan-200 bg-cyan-500/10'
  }
];

interface YourNextBestStepProps {
  setActiveTab: (tab: NavigationTab) => void;
  className?: string;
  variant?: 'card' | 'banner' | 'compact';
}

export const YourNextBestStep: React.FC<YourNextBestStepProps> = ({
  setActiveTab,
  className = '',
  variant = 'card'
}) => {
  const [activeStateIndex, setActiveStateIndex] = useState<number>(0);
  const [showReasoning, setShowReasoning] = useState<boolean>(false);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [completedSteps, setCompletedSteps] = useState<{ [id: string]: boolean }>({});

  const currentStep = DEMO_STATES[activeStateIndex];

  const handleTakeStep = () => {
    setActiveTab(currentStep.targetTab);
  };

  const handleToggleComplete = () => {
    const nextCompleted = !completedSteps[currentStep.id];
    setCompletedSteps(prev => ({ ...prev, [currentStep.id]: nextCompleted }));
    setIsCompleted(nextCompleted);
  };

  return (
    <div className={`relative rounded-3xl bg-gradient-to-br from-[#120D26] via-[#1B133B] to-[#0E0A1E] border border-purple-500/30 p-6 sm:p-8 shadow-2xl overflow-hidden space-y-6 transition-all ${className}`}>
      
      {/* Background Calm Atmosphere Ambient Glows */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header & Contextual Switcher Control */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5 relative z-10">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 text-[10px] font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>CALM FOCUS • ONE ACTION AT A TIME</span>
          </div>
          <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-gray-400 pt-1">
            {currentStep.contextText}
          </h3>
        </div>

        {/* Demo State Selector for Evaluator / Student Testing */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10 text-[10px] font-mono">
            <SlidersHorizontal className="w-3 h-3 text-purple-400 ml-1.5" />
            <span className="text-gray-400 uppercase hidden sm:inline">Scenario:</span>
            <select
              value={activeStateIndex}
              onChange={(e) => {
                setActiveStateIndex(Number(e.target.value));
                setIsCompleted(!!completedSteps[DEMO_STATES[Number(e.target.value)].id]);
              }}
              className="bg-transparent text-purple-300 font-bold focus:outline-none cursor-pointer pr-1"
            >
              {DEMO_STATES.map((s, idx) => (
                <option key={s.id} value={idx} className="bg-[#140F2A] text-white">
                  {s.category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Feature Banner Content */}
      <div className="space-y-4 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 shrink-0">
              {currentStep.icon}
            </div>
            <div>
              <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase border ${currentStep.badgeColor}`}>
                YOUR NEXT BEST STEP
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-syne mt-1">
                {currentStep.stepTitle}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs shrink-0 self-start sm:self-auto">
            <span className="text-gray-400 bg-black/30 px-3 py-1 rounded-full border border-white/5">
              ⏱️ {currentStep.estTime}
            </span>
            <span className="text-amber-400 font-bold bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
              +{currentStep.impactPoints} Impact PTS
            </span>
          </div>
        </div>

        {/* Clear Action Text */}
        <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-sans bg-black/20 p-4 rounded-2xl border border-white/5">
          {currentStep.actionText}
        </p>
      </div>

      {/* Action CTA & Transparency Drawer Toggle */}
      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10 border-t border-white/5">
        <button
          onClick={() => setShowReasoning(!showReasoning)}
          className="text-xs font-mono text-gray-400 hover:text-purple-300 flex items-center gap-1.5 transition-colors"
        >
          <Info className="w-3.5 h-3.5 text-purple-400" />
          <span>Why this recommendation?</span>
          <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showReasoning ? 'rotate-90' : ''}`} />
        </button>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={handleToggleComplete}
            className={`px-4 py-3 rounded-2xl font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              completedSteps[currentStep.id]
                ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                : 'bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300'
            }`}
          >
            <CheckCircle2 className={`w-4 h-4 ${completedSteps[currentStep.id] ? 'text-emerald-400' : 'text-gray-500'}`} />
            <span>{completedSteps[currentStep.id] ? 'Completed' : 'Mark as Done'}</span>
          </button>

          <button
            onClick={handleTakeStep}
            className="flex-1 sm:flex-initial px-8 py-3.5 rounded-2xl bg-gradient-to-r from-purple-500 via-indigo-600 to-purple-600 hover:from-purple-400 hover:to-indigo-500 text-white font-extrabold text-xs uppercase tracking-widest shadow-xl shadow-purple-950/50 transition-all flex items-center justify-center gap-2.5 active:scale-95"
          >
            <span>{currentStep.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Transparent AI / Algorithmic Reasoning Drawer */}
      {showReasoning && (
        <div className="p-4 rounded-2xl bg-black/50 border border-purple-500/20 space-y-2 text-xs font-mono text-gray-300 animate-fadeIn relative z-10">
          <div className="text-purple-300 font-bold uppercase text-[10px] flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-purple-400" />
            <span>TRANSPARENT MATCHING REASONING</span>
          </div>
          <p>{currentStep.reasoning}</p>
          <p className="text-[10px] text-gray-400 pt-1">
            AURA continuously maps student interest tags, skill gaps, and upcoming opportunity deadlines to present exactly ONE high-leverage action at a time.
          </p>
        </div>
      )}

      {/* Calm Philosophy Footnote */}
      <div className="text-[10px] font-mono text-gray-400 text-center pt-1 border-t border-white/5 flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        <span>No endless feed overload. AURA helps you focus on what matters right now.</span>
      </div>

    </div>
  );
};
