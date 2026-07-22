import React, { useState } from 'react';
import { PassportData, Opportunity, Mentor, NavigationTab, JourneyGoal, JourneyTimelineStep } from '../types';
import { journeyGoalsData } from '../data/mockData';
import { YourNextBestStep } from './YourNextBestStep';
import { 
  Clock, 
  CheckCircle2, 
  Circle, 
  Award, 
  Zap, 
  Plus, 
  Sparkles, 
  ArrowRight,
  Compass,
  BookOpen,
  Users,
  Target,
  Brain,
  Code,
  Flame,
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  Layers,
  Info,
  CheckSquare,
  Square,
  ExternalLink,
  SlidersHorizontal,
  Bookmark
} from 'lucide-react';

interface JourneyTabProps {
  passport: PassportData;
  setActiveTab: (tab: NavigationTab) => void;
  opportunities: Opportunity[];
  mentors: Mentor[];
}

export const JourneyTab: React.FC<JourneyTabProps> = ({ 
  passport, 
  setActiveTab, 
  opportunities, 
  mentors 
}) => {
  // Goal State
  const [goalsList, setGoalsList] = useState<JourneyGoal[]>(journeyGoalsData);
  const [selectedGoalId, setSelectedGoalId] = useState<string>(journeyGoalsData[0].id);
  const [showCustomGoalModal, setShowCustomGoalModal] = useState<boolean>(false);
  const [customGoalTitle, setCustomGoalTitle] = useState<string>('');
  const [customCategory, setCustomCategory] = useState<string>('Deep Tech');

  // Active Selected Goal Object
  const activeGoal = goalsList.find(g => g.id === selectedGoalId) || goalsList[0];

  // Next Best Step Checklist State
  const [checklistState, setChecklistState] = useState<{ [id: string]: boolean }>({
    'chk-1': true,
    'chk-2': true,
    'chk-3': false,
    'chk-4': false
  });

  // User Logged Milestones
  const [userMilestones, setUserMilestones] = useState([
    {
      id: 'm-1',
      title: 'Applied to CERN Quantum Research Fellowship',
      category: 'Application',
      date: 'May 14, 2025',
      status: 'In Progress',
      points: 150
    },
    {
      id: 'm-2',
      title: 'Completed PyTorch Multi-Head Attention Benchmark',
      category: 'Achievement',
      date: 'May 18, 2025',
      status: 'Completed',
      points: 450
    },
    {
      id: 'm-3',
      title: 'Published Open-Source Dataset on Climate AI',
      category: 'Achievement',
      date: 'Apr 28, 2025',
      status: 'Completed',
      points: 800
    }
  ]);

  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');
  const [newMilestoneCategory, setNewMilestoneCategory] = useState<'Achievement' | 'Application' | 'Mentorship' | 'Project'>('Achievement');

  // Toggle Checklist
  const handleToggleChecklist = (id: string) => {
    setChecklistState(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Add Custom Goal
  const handleAddCustomGoal = () => {
    if (!customGoalTitle.trim()) return;
    const newGoal: JourneyGoal = {
      id: `goal-${Date.now()}`,
      title: customGoalTitle,
      category: customCategory,
      targetHorizon: '2026-2027',
      currentStage: 'Exploration',
      progressPercent: 20,
      description: `Structured career roadmap to achieve ${customGoalTitle} through skill building, projects, and mentorship.`,
      timeline: [
        {
          id: `ts-1-${Date.now()}`,
          stepNumber: 1,
          label: 'Goal',
          title: customGoalTitle,
          status: 'completed',
          description: 'Set custom strategic trajectory on AURA Passport.',
          timeframe: 'Target Horizon',
          impactPointsReward: 200
        },
        {
          id: `ts-2-${Date.now()}`,
          stepNumber: 2,
          label: 'Current Stage',
          title: 'Exploration',
          status: 'current',
          description: 'Building foundational skill gaps and mapping initial projects.',
          timeframe: 'Active Now',
          impactPointsReward: 300
        },
        {
          id: `ts-3-${Date.now()}`,
          stepNumber: 3,
          label: 'Next',
          title: 'Master Core Skill Gaps',
          status: 'next',
          description: 'Complete hands-on learning modules and practice benchmarks.',
          timeframe: 'Next 3 Weeks',
          impactPointsReward: 450
        },
        {
          id: `ts-4-${Date.now()}`,
          stepNumber: 4,
          label: 'Then',
          title: 'Build Co-Lab Portfolio Project',
          status: 'upcoming',
          description: 'Collaborate with global peers on open-source implementation.',
          timeframe: 'Month 2',
          impactPointsReward: 750
        },
        {
          id: `ts-5-${Date.now()}`,
          stepNumber: 5,
          label: 'Then',
          title: 'Explore High-Match Opportunities',
          status: 'upcoming',
          description: 'Submit verified applications for fellowships and hackathons.',
          timeframe: 'Month 4',
          impactPointsReward: 800
        },
        {
          id: `ts-6-${Date.now()}`,
          stepNumber: 6,
          label: 'Then',
          title: 'Connect with Domain Researchers',
          status: 'upcoming',
          description: 'Schedule 1:1 sessions with verified mentors in Human Library.',
          timeframe: 'Month 5',
          impactPointsReward: 500
        },
        {
          id: `ts-7-${Date.now()}`,
          stepNumber: 7,
          label: 'Then',
          title: 'Secure Full-Time Role or Fellowship',
          status: 'upcoming',
          description: 'Finalize placement in top-tier lab, company, or institute.',
          timeframe: 'Target Horizon',
          impactPointsReward: 1500
        }
      ],
      skillsHave: passport.verifiedSkills.map(s => ({ skill: s.skill, level: s.level, verifiedBy: s.verifiedBy })),
      skillsNeed: [
        { skill: 'Domain Deep-Dive', priority: 'Critical', estTime: '2 Weeks', rationale: 'Key core foundation' },
        { skill: 'Advanced Tooling & Frameworks', priority: 'High', estTime: '3 Weeks', rationale: 'Essential for production building' }
      ],
      projectsCanBuild: [
        {
          id: `rec-proj-${Date.now()}`,
          title: `${customGoalTitle} Benchmark Prototype`,
          description: 'Build and deploy an open-source proof of concept addressing a core domain challenge.',
          difficulty: 'Intermediate',
          estHours: '20 Hours',
          impactPoints: 700,
          skillsGained: ['System Architecture', 'Domain Tooling', 'Documentation']
        }
      ],
      opportunityIds: ['opp-1', 'opp-2'],
      mentorIds: ['m-1', 'm-2'],
      nextBestStep: {
        title: `Master Core Foundations for ${customGoalTitle}`,
        subtext: 'Complete baseline learning track and publish proof-of-work repository.',
        actionType: 'Skill Building',
        estTime: '3 Hours',
        impactPoints: 400,
        checklist: [
          { id: `c-1-${Date.now()}`, text: 'Review domain benchmark papers and roadmap', done: true },
          { id: `c-2-${Date.now()}`, text: 'Setup developer workspace & environment', done: false },
          { id: `c-3-${Date.now()}`, text: 'Build initial prototype module', done: false }
        ]
      }
    };

    setGoalsList([...goalsList, newGoal]);
    setSelectedGoalId(newGoal.id);
    setCustomGoalTitle('');
    setShowCustomGoalModal(false);
  };

  // Add Logged Milestone
  const handleAddMilestone = () => {
    if (!newMilestoneTitle.trim()) return;
    const added = {
      id: `m-${Date.now()}`,
      title: newMilestoneTitle,
      category: newMilestoneCategory,
      date: 'Today',
      status: 'Completed',
      points: 250
    };
    setUserMilestones([added, ...userMilestones]);
    setNewMilestoneTitle('');
  };

  // Filtered matching items for current goal
  const matchingOpps = opportunities.filter(o => activeGoal.opportunityIds.includes(o.id));
  const matchingMentors = mentors.filter(m => activeGoal.mentorIds.includes(m.id));

  // Count checklist items done
  const checklistItems = activeGoal.nextBestStep.checklist;
  const doneCount = checklistItems.filter(item => checklistState[item.id] ?? item.done).length;
  const checklistProgress = Math.round((doneCount / checklistItems.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 py-6">
      
      {/* Top Experience Brand Banner */}
      <div className="relative rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#110C24] via-[#1B1238] to-[#0D0B1C] border border-purple-500/30 overflow-hidden shadow-2xl space-y-6">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 text-xs font-mono font-bold uppercase tracking-wider">
              <Clock className="w-3.5 h-3.5 text-purple-400" />
              <span>AURA JOURNEY • STRATEGIC MILESTONE ENGINE</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-syne">
              Deconstruct Complex Career Goals into Actionable Steps
            </h1>
            
            <p className="text-sm text-gray-300 leading-relaxed">
              Understand your personal direction, identify verified skill gaps, complete high-impact portfolio projects, and connect directly with mentors who reached your target destination.
            </p>
          </div>

          {/* Goal Selector Switcher Card */}
          <div className="bg-[#0A0814]/80 p-5 rounded-2xl border border-white/10 space-y-3 shrink-0 w-full md:w-80 backdrop-blur-md">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-purple-300 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-purple-400" />
                <span>SELECT MY GOAL</span>
              </span>
              <span className="text-gray-400">{goalsList.length} Path(s)</span>
            </div>

            <div className="space-y-2">
              {goalsList.map(goal => (
                <button
                  key={goal.id}
                  onClick={() => setSelectedGoalId(goal.id)}
                  className={`w-full text-left p-3 rounded-xl border text-xs transition-all flex items-center justify-between ${
                    selectedGoalId === goal.id
                      ? 'bg-purple-600/20 border-purple-400 text-white font-bold shadow-lg shadow-purple-900/20'
                      : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <div className="truncate pr-2">
                    <div className="truncate font-medium">{goal.title}</div>
                    <div className="text-[10px] text-gray-400 font-mono">{goal.category}</div>
                  </div>
                  <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${selectedGoalId === goal.id ? 'text-purple-300 translate-x-0.5' : 'text-gray-500'}`} />
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowCustomGoalModal(true)}
              className="w-full py-2 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-purple-300 text-xs font-mono font-bold flex items-center justify-center gap-1.5 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Set Custom Career Goal</span>
            </button>
          </div>
        </div>
      </div>

      {/* REAL JOURNEYS FEATURE PROMPT BANNER */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/80 via-[#111A15] to-[#0D1410] border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center shrink-0">
            <Layers className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold font-mono text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                AURA HUMAN LIBRARY • REAL JOURNEYS
              </span>
            </div>
            <h3 className="text-sm font-bold text-white">
              See How Real Students Walked the Path (Class 10 ➔ Top University Admission)
            </h3>
            <p className="text-xs text-white/70">
              Unedited step-by-step timelines showing starting points, challenges, key decisions, mentors who helped, and lessons learned.
            </p>
          </div>
        </div>

        <button
          onClick={() => setActiveTab('real_journeys')}
          className="px-5 py-2.5 rounded-full bg-emerald-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-emerald-400 transition-all shadow-md shrink-0 flex items-center gap-1.5 active:scale-95"
        >
          <span>Explore Real Journeys</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* SECTION 1 & 2: MY GOAL & WHERE I AM NOW OVERVIEW CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SECTION 1: MY GOAL DETAIL CARD */}
        <div className="lg:col-span-7 bg-[#120E22] border border-purple-500/20 rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-xl">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
                1. MY GOAL
              </span>
              <h2 className="text-2xl font-bold text-white font-syne pt-2">{activeGoal.title}</h2>
              <p className="text-xs text-gray-300">{activeGoal.description}</p>
            </div>
            
            <div className="text-right shrink-0">
              <span className="text-[10px] font-mono text-gray-400 uppercase block">Target Horizon</span>
              <span className="text-sm font-bold font-mono text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-0.5 rounded-full inline-block mt-1">
                {activeGoal.targetHorizon}
              </span>
            </div>
          </div>

          {/* Goal Metrics */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 font-mono text-center">
            <div>
              <span className="text-[9px] text-gray-400 uppercase block">Overall Progress</span>
              <span className="text-lg font-black text-emerald-400">{activeGoal.progressPercent}%</span>
            </div>
            <div className="border-x border-white/10">
              <span className="text-[9px] text-gray-400 uppercase block">Current Stage</span>
              <span className="text-xs font-bold text-purple-300 truncate block px-1 mt-1">{activeGoal.currentStage}</span>
            </div>
            <div>
              <span className="text-[9px] text-gray-400 uppercase block">Milestones</span>
              <span className="text-sm font-bold text-white mt-0.5 block">{activeGoal.timeline.length} Steps</span>
            </div>
          </div>

          {/* Progress Bar Visualization */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-gray-400">Journey Progression</span>
              <span className="text-purple-300 font-bold">{activeGoal.progressPercent}% Completed</span>
            </div>
            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-emerald-400 rounded-full transition-all duration-700 shadow-sm"
                style={{ width: `${activeGoal.progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: WHERE I AM NOW */}
        <div className="lg:col-span-5 bg-[#120E22] border border-cyan-500/20 rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
                2. WHERE I AM NOW
              </span>
              <span className="text-[10px] font-mono text-cyan-300 font-bold bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                STAGE ACTIVE
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-mono text-cyan-400 font-bold uppercase">Current Stage:</div>
              <div className="text-2xl font-bold text-white font-syne">{activeGoal.currentStage}</div>
            </div>

            {/* Student Persona Context */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2">
              <div className="flex items-center gap-3">
                <img 
                  src={passport.avatarUrl} 
                  alt={passport.name} 
                  className="w-10 h-10 rounded-full border border-white/30 object-cover"
                />
                <div>
                  <h4 className="text-xs font-bold text-white">{passport.name}</h4>
                  <p className="text-[10px] text-gray-400 font-mono">{passport.university} • {passport.degree}</p>
                </div>
              </div>
              <div className="text-xs text-gray-300 pt-1 leading-relaxed border-t border-white/5 mt-2">
                Actively surveying research literature, executing baseline tensor algorithms, and acquiring verified Python/Rust skill credentials.
              </div>
            </div>
          </div>

          <div className="pt-2 flex items-center justify-between text-xs font-mono text-gray-400 border-t border-white/5">
            <span className="flex items-center gap-1 text-emerald-400 font-bold">
              <Zap className="w-3.5 h-3.5 fill-emerald-400" />
              <span>{passport.impactPoints.toLocaleString()} Impact PTS</span>
            </span>
            <span>Global Rank #{passport.globalRank}</span>
          </div>
        </div>

      </div>

      {/* REUSABLE AURA COMPONENT: "YOUR NEXT BEST STEP" */}
      <YourNextBestStep setActiveTab={setActiveTab} />

      {/* SECTION 8: MY NEXT BEST STEP (HIGH VISIBILITY FEATURE CARD & CHECKLIST) */}
      <div className="bg-gradient-to-r from-[#17112E] via-[#211642] to-[#140E2A] border-2 border-purple-500/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 px-4 py-1.5 bg-gradient-to-r from-purple-500 to-emerald-400 text-black font-extrabold text-[10px] font-mono uppercase tracking-widest rounded-bl-2xl shadow-md flex items-center gap-1.5">
          <Zap className="w-3.5 h-3.5 fill-black" />
          <span>8. MY NEXT BEST STEP • HIGHEST LEVERAGE ACTION</span>
        </div>

        <div className="space-y-2 pt-2 sm:pt-0">
          <div className="text-xs font-mono text-purple-300 font-bold uppercase tracking-wider flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>IMMEDIATE ACTION PLAN</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-syne">
            {activeGoal.nextBestStep.title}
          </h2>
          <p className="text-xs sm:text-sm text-gray-300 max-w-3xl leading-relaxed">
            {activeGoal.nextBestStep.subtext}
          </p>
        </div>

        {/* Action Checklist & Rewards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          <div className="lg:col-span-8 bg-black/40 rounded-2xl p-5 border border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono pb-2 border-b border-white/10">
              <span className="text-gray-300 font-bold uppercase">ACTION CHECKLIST ({doneCount}/{checklistItems.length})</span>
              <span className="text-purple-300 font-bold">{checklistProgress}% Complete</span>
            </div>

            <div className="space-y-2">
              {checklistItems.map(item => {
                const isChecked = checklistState[item.id] ?? item.done;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleToggleChecklist(item.id)}
                    className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-start gap-3 ${
                      isChecked 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-gray-300' 
                        : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                    }`}
                  >
                    {isChecked ? (
                      <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <Square className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                    )}
                    <span className={isChecked ? 'line-through text-gray-400' : 'text-gray-200'}>
                      {item.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 bg-black/40 rounded-2xl p-5 border border-white/10 space-y-4 font-mono text-xs flex flex-col justify-between h-full">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-gray-400">
                <span>ESTIMATED TIME:</span>
                <span className="text-white font-bold">{activeGoal.nextBestStep.estTime}</span>
              </div>
              <div className="flex items-center justify-between text-gray-400">
                <span>IMPACT REWARD:</span>
                <span className="text-amber-400 font-bold">+{activeGoal.nextBestStep.impactPoints} PTS</span>
              </div>
              <div className="flex items-center justify-between text-gray-400">
                <span>ACTION TYPE:</span>
                <span className="text-purple-300 font-bold">{activeGoal.nextBestStep.actionType}</span>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('colab')}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-400 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-widest shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Execute Next Step in Co-Lab</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* CORE FEATURE: VISUALLY BEAUTIFUL JOURNEY TIMELINE */}
      <div className="bg-[#100D1F] border border-purple-500/20 rounded-3xl p-6 sm:p-10 space-y-8 shadow-2xl relative">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold uppercase">
              <Layers className="w-3.5 h-3.5 text-purple-400" />
              <span>VISUAL JOURNEY TIMELINE ROADMAP</span>
            </div>
            <h2 className="text-2xl font-bold text-white font-syne">Milestone Pathway to {activeGoal.title}</h2>
          </div>
          <div className="text-xs font-mono text-gray-400 bg-white/5 px-3 py-1.5 rounded-xl border border-white/10">
            Stage <span className="text-purple-300 font-bold">2 of {activeGoal.timeline.length}</span> Active
          </div>
        </div>

        {/* Visual Timeline Nodes */}
        <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-3 sm:before:left-5 before:top-4 before:bottom-4 before:w-[3px] before:bg-gradient-to-b before:from-emerald-400 before:via-purple-500 before:to-gray-700">
          
          {activeGoal.timeline.map((step) => {
            const isCompleted = step.status === 'completed';
            const isCurrent = step.status === 'current';
            const isNext = step.status === 'next';

            return (
              <div 
                key={step.id} 
                className={`relative p-6 rounded-2xl border transition-all space-y-3 ${
                  isCurrent
                    ? 'bg-[#181230] border-purple-400 shadow-xl shadow-purple-950/40 ring-1 ring-purple-500/50'
                    : isNext
                    ? 'bg-[#141026] border-cyan-500/30 hover:border-cyan-400'
                    : isCompleted
                    ? 'bg-white/5 border-emerald-500/30'
                    : 'bg-white/[0.02] border-white/5 opacity-70 hover:opacity-100'
                }`}
              >
                {/* Connector Dot */}
                <div className={`absolute -left-6 sm:-left-10 top-7 w-6 h-6 rounded-full border-2 flex items-center justify-center font-mono text-[10px] font-bold ${
                  isCompleted 
                    ? 'bg-emerald-500 border-emerald-400 text-black' 
                    : isCurrent 
                    ? 'bg-purple-600 border-white text-white animate-pulse' 
                    : isNext
                    ? 'bg-cyan-500 border-cyan-300 text-black'
                    : 'bg-[#0F0C1B] border-gray-600 text-gray-400'
                }`}>
                  {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : step.stepNumber}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {/* STEP LABEL EXACT EXAMPLE REQUIREMENT: Goal / Current Stage / Next / Then */}
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold uppercase tracking-widest ${
                      step.label === 'Goal' ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30' :
                      step.label === 'Current Stage' ? 'bg-purple-500/20 text-purple-300 border border-purple-400/30' :
                      step.label === 'Next' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400/30' :
                      'bg-white/10 text-gray-300'
                    }`}>
                      {step.label}
                    </span>

                    <span className="text-xs text-gray-400 font-mono">{step.timeframe}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase ${
                      isCompleted ? 'bg-emerald-500/15 text-emerald-300' :
                      isCurrent ? 'bg-purple-500/15 text-purple-300' :
                      isNext ? 'bg-cyan-500/15 text-cyan-300' : 'bg-white/5 text-gray-400'
                    }`}>
                      {step.status}
                    </span>
                    <span className="text-xs font-mono font-bold text-amber-400">+{step.impactPointsReward} PTS</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-white font-syne">{step.title}</h3>
                  <p className="text-xs text-gray-300 leading-relaxed">{step.description}</p>
                </div>

                {step.keyActions && (
                  <div className="pt-2 border-t border-white/5 flex flex-wrap gap-2 text-[11px] font-mono text-gray-400">
                    {step.keyActions.map((act, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/5 flex items-center gap-1.5 text-gray-300">
                        <CheckCircle2 className="w-3 h-3 text-purple-400" />
                        <span>{act}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

        </div>
      </div>

      {/* SECTION 3 & 4: SKILLS I HAVE & SKILLS I NEED */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* SECTION 3: SKILLS I HAVE */}
        <div className="bg-[#120E22] border border-purple-500/20 rounded-3xl p-6 space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              3. SKILLS I HAVE
            </span>
            <span className="text-xs font-mono text-gray-400">{activeGoal.skillsHave.length} Verified</span>
          </div>

          <div className="space-y-3">
            {activeGoal.skillsHave.map((sk, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between text-xs">
                <div className="space-y-0.5">
                  <div className="font-bold text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>{sk.skill}</span>
                  </div>
                  {sk.verifiedBy && (
                    <div className="text-[10px] text-gray-400 font-mono">Verified by {sk.verifiedBy}</div>
                  )}
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                  {sk.level}
                </span>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActiveTab('passport')}
            className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-mono text-purple-300 font-bold border border-white/10 transition-all text-center block"
          >
            Manage Verified Credentials in Passport →
          </button>
        </div>

        {/* SECTION 4: SKILLS I NEED */}
        <div className="bg-[#120E22] border border-amber-500/20 rounded-3xl p-6 space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
              4. SKILLS I NEED (GAP ANALYSIS)
            </span>
            <span className="text-xs font-mono text-gray-400">{activeGoal.skillsNeed.length} Targets</span>
          </div>

          <div className="space-y-3">
            {activeGoal.skillsNeed.map((sk, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-white/5 border border-white/5 space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">{sk.skill}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase ${
                    sk.priority === 'Critical' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                    sk.priority === 'High' ? 'bg-amber-500/20 text-amber-300' : 'bg-blue-500/20 text-blue-300'
                  }`}>
                    {sk.priority} Priority
                  </span>
                </div>
                <div className="text-[10px] text-gray-400 leading-snug">{sk.rationale}</div>
                <div className="text-[10px] text-purple-300 font-mono pt-1">Est. Time: {sk.estTime}</div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* SECTION 5: PROJECTS I CAN BUILD */}
      <div className="bg-[#120E22] border border-purple-500/20 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
              5. PROJECTS I CAN BUILD
            </span>
            <h3 className="text-xl font-bold text-white font-syne pt-2">Recommended Portfolio Co-Labs</h3>
          </div>
          <button
            onClick={() => setActiveTab('colab')}
            className="text-xs font-mono text-purple-300 hover:text-white flex items-center gap-1"
          >
            <span>View All Co-Labs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {activeGoal.projectsCanBuild.map((p) => (
            <div key={p.id} className="p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/40 transition-all flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-mono font-bold bg-purple-500/20 text-purple-300">
                    {p.difficulty}
                  </span>
                  <span className="text-xs font-mono text-amber-400 font-bold">+{p.impactPoints} PTS</span>
                </div>
                <h4 className="text-sm font-bold text-white font-syne">{p.title}</h4>
                <p className="text-xs text-gray-300 leading-relaxed">{p.description}</p>
              </div>

              <div className="space-y-3 pt-2 border-t border-white/5">
                <div className="flex flex-wrap gap-1 text-[9px] font-mono text-gray-400">
                  {p.skillsGained.map((sg, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-black/40 text-gray-300">
                      +{sg}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveTab('colab')}
                  className="w-full py-2 px-3 rounded-xl bg-purple-600/30 hover:bg-purple-600 text-purple-200 hover:text-white text-xs font-mono font-bold border border-purple-500/30 transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Start in Co-Lab</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 6 & 7: OPPORTUNITIES TO EXPLORE & PEOPLE TO LEARN FROM */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* SECTION 6: OPPORTUNITIES I CAN EXPLORE */}
        <div className="bg-[#120E22] border border-cyan-500/20 rounded-3xl p-6 space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20">
              6. OPPORTUNITIES I CAN EXPLORE
            </span>
            <button
              onClick={() => setActiveTab('opportunities')}
              className="text-xs font-mono text-cyan-300 hover:text-white"
            >
              Radar Index →
            </button>
          </div>

          <div className="space-y-3">
            {matchingOpps.map(opp => (
              <div key={opp.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">
                    {opp.auraMatchScore}% AURA Match
                  </span>
                  <span className="text-[10px] font-mono text-gray-400">{opp.deadline}</span>
                </div>
                <h4 className="font-bold text-white text-sm">{opp.title}</h4>
                <p className="text-[11px] text-gray-300">{opp.stipendOrPrize}</p>
                <button
                  onClick={() => setActiveTab('opportunities')}
                  className="w-full mt-2 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500 text-cyan-200 hover:text-black font-mono text-xs font-bold transition-all text-center"
                >
                  Explore & Apply
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 7: PEOPLE I CAN LEARN FROM */}
        <div className="bg-[#120E22] border border-purple-500/20 rounded-3xl p-6 space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full border border-purple-500/20">
              7. PEOPLE I CAN LEARN FROM
            </span>
            <button
              onClick={() => setActiveTab('human_library')}
              className="text-xs font-mono text-purple-300 hover:text-white"
            >
              Human Library →
            </button>
          </div>

          <div className="space-y-3">
            {matchingMentors.map(mentor => (
              <div key={mentor.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3 text-xs">
                <div className="flex items-center gap-3">
                  <img src={mentor.avatarUrl} alt={mentor.name} className="w-10 h-10 rounded-full border border-purple-400 object-cover" />
                  <div>
                    <h4 className="font-bold text-white text-sm">{mentor.name}</h4>
                    <p className="text-[10px] text-gray-400 font-mono">{mentor.title} @ {mentor.organization}</p>
                  </div>
                </div>
                <div className="text-[11px] text-gray-300 leading-tight">{mentor.bio}</div>
                <button
                  onClick={() => setActiveTab('human_library')}
                  className="w-full py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-bold transition-all text-center"
                >
                  Book 1:1 Session in Human Library
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* MILESTONE HISTORY LOG & QUICK ADD */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#120E22] border border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-4">
          <div>
            <h3 className="text-xs font-mono font-bold text-purple-300 uppercase tracking-wider">LOG A NEW VERIFIED WIN OR MILESTONE</h3>
            <p className="text-xs text-gray-400">Record off-platform achievements to update your AURA velocity and passport verification ledger.</p>
          </div>
          <span className="text-xs font-mono text-amber-400 font-bold">{userMilestones.length} Recorded Wins</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={newMilestoneTitle}
            onChange={(e) => setNewMilestoneTitle(e.target.value)}
            placeholder="e.g. Published paper in workshop / Completed PyTorch benchmark"
            className="flex-1 px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono"
          />
          <select
            value={newMilestoneCategory}
            onChange={(e: any) => setNewMilestoneCategory(e.target.value)}
            className="px-4 py-2.5 rounded-2xl bg-[#0F0C1B] border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
          >
            <option value="Achievement">Achievement</option>
            <option value="Application">Application</option>
            <option value="Mentorship">Mentorship</option>
            <option value="Project">Project</option>
          </select>
          <button
            onClick={handleAddMilestone}
            className="px-6 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-mono font-bold text-xs transition-all shrink-0 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Record Milestone</span>
          </button>
        </div>

        <div className="space-y-3 pt-2">
          {userMilestones.map((m) => (
            <div key={m.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="font-bold text-white font-sans text-sm">{m.title}</div>
                  <div className="text-[10px] text-gray-400">{m.category} • {m.date}</div>
                </div>
              </div>
              <span className="text-amber-400 font-bold">+{m.points} PTS</span>
            </div>
          ))}
        </div>
      </div>

      {/* TRANSPARENT FRAMING DISCLAIMER */}
      <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 text-center text-[10px] font-mono text-gray-400 space-y-1">
        <p>AURA Journey maps structured career pathways using verified student benchmarks, industry role standards, and community curator guidelines.</p>
        <p className="text-gray-400">Algorithmic rule-based matching across Passport skills, Co-Labs, and Opportunity indexes.</p>
      </div>

      {/* CUSTOM GOAL MODAL */}
      {showCustomGoalModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#140F2A] border border-purple-500/30 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 shadow-2xl">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white font-syne">Set Custom Career Goal</h3>
              <p className="text-xs text-gray-300">Define a custom target direction to build a personalized AURA Journey Roadmap.</p>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div className="space-y-1">
                <label className="text-gray-400 uppercase text-[10px]">Goal Title</label>
                <input
                  type="text"
                  value={customGoalTitle}
                  onChange={(e) => setCustomGoalTitle(e.target.value)}
                  placeholder="e.g. Autonomous Robotics Lead"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-400 uppercase text-[10px]">Category</label>
                <select
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#0E0A20] border border-white/10 text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="Deep Tech & AI">Deep Tech & AI</option>
                  <option value="Quantum & Post-Quantum">Quantum & Post-Quantum</option>
                  <option value="Robotics & Perception">Robotics & Perception</option>
                  <option value="Climate Tech & Biotech">Climate Tech & Biotech</option>
                  <option value="Product & Full-Stack Systems">Product & Full-Stack Systems</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setShowCustomGoalModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-mono font-bold"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCustomGoal}
                className="flex-1 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-bold"
              >
                Generate Journey
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
