import React, { useState } from 'react';
import { RealJourney, RealJourneyStep, NavigationTab } from '../types';
import { initialRealJourneys } from '../data/mockData';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Compass, 
  Users, 
  BookOpen, 
  Award, 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Search, 
  Heart, 
  Bookmark, 
  Share2, 
  HelpCircle, 
  Target, 
  Zap, 
  Lightbulb, 
  ShieldCheck, 
  ExternalLink,
  Layers,
  GraduationCap,
  Code,
  Dna,
  Cpu,
  Globe,
  MessageSquare,
  AlertCircle,
  Clock,
  UserCheck
} from 'lucide-react';

interface RealJourneysTabProps {
  setActiveTab: (tab: NavigationTab) => void;
}

export const RealJourneysTab: React.FC<RealJourneysTabProps> = ({ setActiveTab }) => {
  const [journeys, setJourneys] = useState<RealJourney[]>(initialRealJourneys);
  const [selectedJourneyId, setSelectedJourneyId] = useState<string>(initialRealJourneys[0].id);
  const [activeDomainFilter, setActiveDomainFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Interactive Step Simulator State
  const [activeStepIndex, setActiveStepIndex] = useState<{ [journeyId: string]: number }>({
    'rj-1': 0,
    'rj-2': 0,
    'rj-3': 0
  });

  // Modal State for Submitting a Journey
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [newStudentName, setNewStudentName] = useState<string>('');
  const [newTitle, setNewTitle] = useState<string>('');
  const [newDomain, setNewDomain] = useState<'Biology & MedTech' | 'AI & Computer Science' | 'Quantum & Physics' | 'Aerospace & Robotics' | 'Social Impact & Policy'>('Biology & MedTech');
  const [newStartingPoint, setNewStartingPoint] = useState<string>('');
  const [newChallenge, setNewChallenge] = useState<string>('');
  const [newDecision, setNewDecision] = useState<string>('');
  const [newOutcome, setNewOutcome] = useState<string>('');
  const [newLesson, setNewLesson] = useState<string>('');

  // Liked / Bookmarked state
  const [likedJourneys, setLikedJourneys] = useState<{ [id: string]: boolean }>({});
  const [bookmarkedJourneys, setBookmarkedJourneys] = useState<{ [id: string]: boolean }>({});

  const toggleLike = (id: string) => {
    setLikedJourneys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedJourneys(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Active Journey Object
  const activeJourney = journeys.find(j => j.id === selectedJourneyId) || journeys[0];
  const currentStepIndex = activeStepIndex[activeJourney.id] || 0;
  const currentStep = activeJourney.steps[currentStepIndex] || activeJourney.steps[0];

  // Filtering Logic
  const filteredJourneys = journeys.filter(j => {
    const matchesDomain = activeDomainFilter === 'All' || j.domain === activeDomainFilter;
    const matchesSearch = 
      j.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.storyHeadline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.startingPoint.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.outcome.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.skillsDeveloped.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDomain && matchesSearch;
  });

  const handleNextStep = (journeyId: string, maxSteps: number) => {
    setActiveStepIndex(prev => {
      const curr = prev[journeyId] || 0;
      return { ...prev, [journeyId]: Math.min(curr + 1, maxSteps - 1) };
    });
  };

  const handlePrevStep = (journeyId: string) => {
    setActiveStepIndex(prev => {
      const curr = prev[journeyId] || 0;
      return { ...prev, [journeyId]: Math.max(curr - 1, 0) };
    });
  };

  const handleAddJourney = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName || !newTitle || !newStartingPoint) return;

    const createdJourney: RealJourney = {
      id: `rj-custom-${Date.now()}`,
      studentName: newStudentName,
      studentAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
      studentTitle: newTitle,
      universityOrRole: "Community Student Contributor",
      startingPointLevel: "Self-Reported Student Journey",
      domain: newDomain,
      storyHeadline: newTitle,
      summary: `A step-by-step unedited journey submitted by ${newStudentName}.`,
      timeframe: "2 Years",
      likesCount: 1,
      bookmarksCount: 1,
      startingPoint: newStartingPoint,
      challenge: newChallenge || "Faced lack of guidance and initial rejections.",
      keyDecisions: [newDecision || "Decided to start building independent projects."],
      peopleWhoHelped: [
        {
          name: "AURA Peer Community",
          role: "Collaborators & Mentors",
          contribution: "Provided feedback and project encouragement."
        }
      ],
      opportunitiesDiscovered: [
        {
          title: "AURA Student Co-Lab & Human Library",
          type: "Community Platform",
          impact: "Connected with mentors and project peers"
        }
      ],
      skillsDeveloped: ["Self-Directed Learning", "Project Building", "Outreach"],
      outcome: newOutcome || "Built working prototype and expanded network.",
      lessonsLearned: [newLesson || "Consistent small steps beat waiting for perfect conditions."],
      steps: [
        {
          stepNumber: 1,
          stageName: "Starting Point",
          title: "Initial Curiosity & Class Stage",
          duration: "Month 1-3",
          description: newStartingPoint,
          keyActionTaken: "Formulated clear questions and began researching options.",
          obstacleAtThisStep: newChallenge
        },
        {
          stepNumber: 2,
          stageName: "Discovered Interest",
          title: "Exploring Core Tools & Concepts",
          duration: "Month 4-6",
          description: "Diving into foundational skills and finding online resources.",
          keyActionTaken: "Enrolled in open tutorials and built first small experiments."
        },
        {
          stepNumber: 3,
          stageName: "First Project",
          title: "Building Proof of Work",
          duration: "Month 7-12",
          description: "Creating an initial project repository.",
          keyActionTaken: newDecision || "Pivoted strategy when stuck."
        },
        {
          stepNumber: 4,
          stageName: "Found a Mentor",
          title: "Outreach & Community Support",
          duration: "Month 13-16",
          description: "Connecting with peers and mentors.",
          keyActionTaken: "Reached out to AURA Human Library mentors."
        },
        {
          stepNumber: 5,
          stageName: "Outcome",
          title: "Achieving Key Breakthrough",
          duration: "Month 17-24",
          description: newOutcome || "Reached target milestone.",
          keyActionTaken: "Applied learnings and shared results."
        }
      ]
    };

    setJourneys(prev => [createdJourney, ...prev]);
    setSelectedJourneyId(createdJourney.id);
    setShowSubmitModal(false);
    // Reset form
    setNewStudentName('');
    setNewTitle('');
    setNewStartingPoint('');
    setNewChallenge('');
    setNewDecision('');
    setNewOutcome('');
    setNewLesson('');
  };

  const domainIcons: { [key: string]: React.ReactNode } = {
    'Biology & MedTech': <Dna className="w-4 h-4 text-emerald-400" />,
    'AI & Computer Science': <Cpu className="w-4 h-4 text-cyan-400" />,
    'Quantum & Physics': <Zap className="w-4 h-4 text-purple-400" />,
    'Aerospace & Robotics': <Globe className="w-4 h-4 text-amber-400" />,
    'Social Impact & Policy': <Users className="w-4 h-4 text-pink-400" />
  };

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-white py-10 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">

        {/* Header Hero Banner */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#1A1A1A] via-[#141414] to-[#0D0D0D] p-8 sm:p-10 border border-white/10 overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AURA Real Journeys • Unedited Timelines</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black tracking-tight font-syne text-white uppercase">
              REAL JOURNEYS
            </h1>

            <p className="text-lg text-white/70 font-light leading-relaxed">
              Behind every university admission or published paper is an unedited timeline of doubt, 20+ rejections, small steps, mentors, and pivotal decisions. Explore step-by-step pathways showing how successful journeys are built step by step.
            </p>

            {/* Philosophy Banner Box */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-sm text-white/80 font-medium">
                <span className="font-bold text-white uppercase tracking-wider font-mono mr-2">Core Principle:</span>
                "Demystify success. We don't show polished flex posts. We show the starting point, the exact obstacles, people who helped, and lessons learned at each stage."
              </div>
            </div>

            {/* Metric Chips */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-white/60 pt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                <Layers className="w-4 h-4 text-emerald-400" />
                <span>{journeys.length} Detailed Journeys</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                <Clock className="w-4 h-4 text-cyan-400" />
                <span>Avg. 8 Visual Steps per Pathway</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <span>100% Unedited & Verified</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setShowSubmitModal(true)}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-emerald-400 transition-all shadow-lg active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>Share Your Journey</span>
              </button>

              <button
                onClick={() => setActiveTab('human_library')}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs uppercase tracking-wider transition-all"
              >
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>Find Mentors Who Helped</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter & Search Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#141414] p-4 rounded-2xl border border-white/10">
          
          {/* Domain Category Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {['All', 'Biology & MedTech', 'AI & Computer Science', 'Quantum & Physics'].map((domain) => (
              <button
                key={domain}
                onClick={() => setActiveDomainFilter(domain)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap flex items-center gap-2 ${
                  activeDomainFilter === domain
                    ? 'bg-white text-black shadow-md'
                    : 'bg-white/5 text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {domain !== 'All' && domainIcons[domain]}
                <span>{domain}</span>
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by student, skill, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-full bg-black/40 border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-emerald-500/50 transition-all"
            />
          </div>
        </div>

        {/* Main Content Layout: Sidebar Journey Selector + Full Journey Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Journey Cards List (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-white/50 flex items-center gap-2">
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>Select Pathway ({filteredJourneys.length})</span>
            </h2>

            <div className="space-y-3">
              {filteredJourneys.length === 0 ? (
                <div className="p-8 rounded-2xl bg-[#141414] border border-white/10 text-center space-y-3">
                  <Compass className="w-8 h-8 text-gray-500 mx-auto" />
                  <p className="text-xs text-gray-300 font-bold">No student stories match your filter.</p>
                  <button
                    onClick={() => {
                      setActiveDomainFilter('All');
                      setSearchQuery('');
                    }}
                    className="px-4 py-2 rounded-xl bg-emerald-500 text-black text-xs font-bold hover:bg-emerald-400 transition-all"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                filteredJourneys.map((j) => {
                const isSelected = j.id === selectedJourneyId;
                return (
                  <div
                    key={j.id}
                    onClick={() => {
                      setSelectedJourneyId(j.id);
                      if (!activeStepIndex[j.id]) {
                        setActiveStepIndex(prev => ({ ...prev, [j.id]: 0 }));
                      }
                    }}
                    className={`p-5 rounded-2xl cursor-pointer border transition-all relative overflow-hidden group ${
                      isSelected
                        ? 'bg-[#1C1C1C] border-emerald-500/50 shadow-xl ring-1 ring-emerald-500/20'
                        : 'bg-[#141414] border-white/10 hover:border-white/30 hover:bg-[#181818]'
                    }`}
                  >
                    {/* Selected Left Accent Stripe */}
                    {isSelected && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500" />
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={j.studentAvatar}
                          alt={j.studentName}
                          className="w-10 h-10 rounded-full object-cover border border-white/20"
                        />
                        <div>
                          <h3 className="font-bold text-sm text-white group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                            <span>{j.studentName}</span>
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                          </h3>
                          <p className="text-[10px] font-mono text-white/50">
                            {j.universityOrRole}
                          </p>
                        </div>
                      </div>

                      <span className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono text-emerald-400">
                        {j.domain}
                      </span>
                    </div>

                    <h4 className="mt-3 text-xs font-semibold text-white/90 line-clamp-2 leading-relaxed">
                      "{j.storyHeadline}"
                    </h4>

                    {/* Stage Pill Progression Preview */}
                    <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-white/50">
                      <span className="flex items-center gap-1 text-white/70">
                        <GraduationCap className="w-3 h-3 text-emerald-400" />
                        <span>Start: {j.startingPointLevel}</span>
                      </span>
                      <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                        <span>{j.steps.length} Steps</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              }))}
            </div>
          </div>

          {/* Right Column: Detailed Interactive Real Journey Experience (8 Cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Active Journey Top Summary Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#141414] border border-white/10 space-y-6 relative overflow-hidden shadow-2xl">
              
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={activeJourney.studentAvatar}
                    alt={activeJourney.studentName}
                    className="w-16 h-16 rounded-full object-cover border-2 border-emerald-500/40 shadow-lg"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight font-syne">
                        {activeJourney.studentName}
                      </h2>
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold uppercase">
                        Verified Story
                      </span>
                    </div>
                    <p className="text-xs font-mono text-emerald-400 mt-1">
                      {activeJourney.studentTitle}
                    </p>
                    <p className="text-xs text-white/50 font-mono">
                      Timeframe: {activeJourney.timeframe} • Starting: {activeJourney.startingPointLevel}
                    </p>
                  </div>
                </div>

                {/* Like & Bookmark Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleLike(activeJourney.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold font-mono transition-all border ${
                      likedJourneys[activeJourney.id]
                        ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                        : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${likedJourneys[activeJourney.id] ? 'fill-rose-400' : ''}`} />
                    <span>{activeJourney.likesCount + (likedJourneys[activeJourney.id] ? 1 : 0)}</span>
                  </button>

                  <button
                    onClick={() => toggleBookmark(activeJourney.id)}
                    className={`p-2 rounded-full text-xs transition-all border ${
                      bookmarkedJourneys[activeJourney.id]
                        ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                        : 'bg-white/5 text-white/60 border-white/10 hover:text-white'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${bookmarkedJourneys[activeJourney.id] ? 'fill-emerald-400' : ''}`} />
                  </button>
                </div>
              </div>

              {/* Headline & Summary */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                <h3 className="text-base font-bold text-white leading-snug">
                  "{activeJourney.storyHeadline}"
                </h3>
                <p className="text-xs text-white/70 leading-relaxed">
                  {activeJourney.summary}
                </p>
              </div>

              {/* 1. VISUAL STEP-BY-STEP PROGRESSION PIPELINE */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    <span>Step-by-Step Progression Flow ({activeJourney.steps.length} Steps)</span>
                  </h3>
                  <span className="text-[10px] font-mono text-white/40">
                    Click any node to inspect details
                  </span>
                </div>

                {/* Horizontal Connected Node Stepper */}
                <div className="p-4 rounded-2xl bg-black/50 border border-white/10 overflow-x-auto no-scrollbar">
                  <div className="flex items-center min-w-max gap-2 py-2">
                    {activeJourney.steps.map((step, idx) => {
                      const isStepActive = idx === currentStepIndex;
                      const isPassed = idx < currentStepIndex;

                      return (
                        <React.Fragment key={step.stepNumber}>
                          {/* Node Circle Button */}
                          <button
                            onClick={() => setActiveStepIndex(prev => ({ ...prev, [activeJourney.id]: idx }))}
                            className={`flex flex-col items-center gap-2 group focus:outline-none transition-all ${
                              isStepActive ? 'scale-105' : 'hover:scale-102'
                            }`}
                          >
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all shadow-md ${
                              isStepActive
                                ? 'bg-emerald-500 text-black border-2 border-white shadow-emerald-500/20 ring-4 ring-emerald-500/20'
                                : isPassed
                                ? 'bg-emerald-950 text-emerald-400 border border-emerald-500/40'
                                : 'bg-white/5 text-white/40 border border-white/10 hover:border-white/30'
                            }`}>
                              {isPassed ? <CheckCircle2 className="w-4 h-4" /> : step.stepNumber}
                            </div>

                            <span className={`text-[10px] font-mono font-bold tracking-wider uppercase transition-colors max-w-[100px] text-center line-clamp-1 ${
                              isStepActive ? 'text-emerald-400 font-black' : 'text-white/60'
                            }`}>
                              {step.stageName}
                            </span>
                          </button>

                          {/* Connecting Arrow */}
                          {idx < activeJourney.steps.length - 1 && (
                            <div className={`w-8 h-[2px] transition-colors rounded-full my-auto mb-6 ${
                              idx < currentStepIndex ? 'bg-emerald-500' : 'bg-white/10'
                            }`} />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* Interactive Step Simulator Detail Box */}
                <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-emerald-500/30 space-y-4 shadow-xl relative">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-full bg-emerald-500 text-black font-mono font-bold text-xs flex items-center justify-center">
                        {currentStep.stepNumber}
                      </span>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold">
                          Stage {currentStep.stepNumber} of {activeJourney.steps.length}: {currentStep.stageName}
                        </span>
                        <h4 className="text-base font-bold text-white">
                          {currentStep.title}
                        </h4>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handlePrevStep(activeJourney.id)}
                        disabled={currentStepIndex === 0}
                        className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-mono text-white/50">
                        {currentStepIndex + 1}/{activeJourney.steps.length}
                      </span>
                      <button
                        onClick={() => handleNextStep(activeJourney.id, activeJourney.steps.length)}
                        disabled={currentStepIndex === activeJourney.steps.length - 1}
                        className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-white/80 leading-relaxed font-normal">
                    {currentStep.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                    <div className="p-3.5 rounded-xl bg-black/40 border border-emerald-500/20 space-y-1">
                      <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5" />
                        Key Action Taken
                      </span>
                      <p className="text-white/90 font-medium">{currentStep.keyActionTaken}</p>
                    </div>

                    {currentStep.obstacleAtThisStep && (
                      <div className="p-3.5 rounded-xl bg-black/40 border border-amber-500/20 space-y-1">
                        <span className="text-[10px] font-mono text-amber-400 font-bold uppercase flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          Obstacle at this Step
                        </span>
                        <p className="text-white/90 font-medium">{currentStep.obstacleAtThisStep}</p>
                      </div>
                    )}
                  </div>

                  {currentStep.breakthroughAtThisStep && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-300 flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold uppercase font-mono tracking-wider mr-1 text-emerald-400">Breakthrough Moment:</span>
                        {currentStep.breakthroughAtThisStep}
                      </div>
                    </div>
                  )}

                  {currentStep.skillsGained && currentStep.skillsGained.length > 0 && (
                    <div className="flex items-center gap-2 text-xs pt-1">
                      <span className="text-[10px] font-mono text-white/40">Skills Gained Here:</span>
                      <div className="flex flex-wrap gap-1.5">
                        {currentStep.skillsGained.map((sk, i) => (
                          <span key={i} className="px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-emerald-400">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 2. STARTING POINT & CHALLENGE BREAKDOWN GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-white/50 flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-emerald-400" />
                    <span>Starting Point</span>
                  </h4>
                  <p className="text-xs text-white/90 leading-relaxed">
                    {activeJourney.startingPoint}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    <span>Main Challenge Faced</span>
                  </h4>
                  <p className="text-xs text-white/90 leading-relaxed">
                    {activeJourney.challenge}
                  </p>
                </div>
              </div>

              {/* 3. KEY PIVOTAL DECISIONS */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-2">
                  <Target className="w-4 h-4" />
                  <span>Key Pivotal Decisions Made</span>
                </h4>
                <div className="space-y-2">
                  {activeJourney.keyDecisions.map((dec, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3 text-xs text-white/90">
                      <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="leading-relaxed">{dec}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. PEOPLE WHO HELPED (MENTORS & COMMUNITY) */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span>People Who Helped Along the Way</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeJourney.peopleWhoHelped.map((person, idx) => (
                    <div key={idx} className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={person.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"}
                          alt={person.name}
                          className="w-8 h-8 rounded-full object-cover border border-white/20"
                        />
                        <div>
                          <h5 className="font-bold text-xs text-white">{person.name}</h5>
                          <p className="text-[10px] font-mono text-cyan-400">{person.role} • {person.organization}</p>
                        </div>
                      </div>
                      <p className="text-[11px] text-white/70 italic leading-normal pl-1 border-l-2 border-cyan-500/40">
                        "{person.contribution}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. OPPORTUNITIES DISCOVERED */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-purple-400 flex items-center gap-2">
                  <Award className="w-4 h-4" />
                  <span>Opportunities Discovered & Unlocked</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {activeJourney.opportunitiesDiscovered.map((opp, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1">
                      <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[9px] font-mono font-bold uppercase">
                        {opp.type}
                      </span>
                      <h5 className="font-bold text-xs text-white mt-1 line-clamp-1">{opp.title}</h5>
                      <p className="text-[10px] text-white/60 font-mono">{opp.impact}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. SKILLS DEVELOPED */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white/50">
                  Skills Developed Across Pathway
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeJourney.skillsDeveloped.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* 7. OUTCOME BANNER */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/60 to-black border border-emerald-500/40 space-y-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 text-emerald-400" />
                  Final Outcome Achieved
                </span>
                <p className="text-sm font-bold text-white leading-relaxed">
                  {activeJourney.outcome}
                </p>
              </div>

              {/* 8. GOLDEN LESSONS LEARNED */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  <span>Key Lessons Learned for Students</span>
                </h4>
                <div className="space-y-2">
                  {activeJourney.lessonsLearned.map((lesson, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-white/90 flex items-start gap-3">
                      <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <p className="italic leading-relaxed">{lesson}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action CTA */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-white/60 font-mono">
                  Inspired by {activeJourney.studentName}'s journey? Explore AI Guidance or find a mentor.
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setActiveTab('next_step')}
                    className="px-5 py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-gray-200 transition-all flex items-center gap-2 shadow-md"
                  >
                    <Zap className="w-3.5 h-3.5 fill-black" />
                    <span>Map My Next Step</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('human_library')}
                    className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2"
                  >
                    <Users className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Human Library</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* SUBMIT JOURNEY MODAL */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#141414] border border-white/20 rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-bold font-syne uppercase text-white">
                  Share Your Real Journey
                </h3>
                <p className="text-xs text-white/50 font-mono">
                  Help younger students understand the real, unedited steps behind your progress.
                </p>
              </div>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddJourney} className="space-y-4 text-xs">
              <div>
                <label className="block text-white/70 font-mono uppercase mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Verma"
                  value={newStudentName}
                  onChange={e => setNewStudentName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-white/70 font-mono uppercase mb-1">Journey Headline / Outcome *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. From Class 10 Coding Curiosity to Open Source AI Contributor"
                  value={newTitle}
                  onChange={e => setNewTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-white/70 font-mono uppercase mb-1">Domain *</label>
                <select
                  value={newDomain}
                  onChange={e => setNewDomain(e.target.value as any)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="Biology & MedTech">Biology & MedTech</option>
                  <option value="AI & Computer Science">AI & Computer Science</option>
                  <option value="Quantum & Physics">Quantum & Physics</option>
                  <option value="Aerospace & Robotics">Aerospace & Robotics</option>
                  <option value="Social Impact & Policy">Social Impact & Policy</option>
                </select>
              </div>

              <div>
                <label className="block text-white/70 font-mono uppercase mb-1">Starting Point *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Where did you start? e.g. Class 10 student in tier-2 city with standard school textbooks."
                  value={newStartingPoint}
                  onChange={e => setNewStartingPoint(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-white/70 font-mono uppercase mb-1">Biggest Challenge Faced</label>
                <textarea
                  rows={2}
                  placeholder="What was the main obstacle? e.g. Lack of local labs or 15 unanswered emails."
                  value={newChallenge}
                  onChange={e => setNewChallenge(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-white/70 font-mono uppercase mb-1">Key Pivotal Decision</label>
                <textarea
                  rows={2}
                  placeholder="What key decision made a difference? e.g. Switched to computational modeling."
                  value={newDecision}
                  onChange={e => setNewDecision(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-white/70 font-mono uppercase mb-1">Final Outcome</label>
                <input
                  type="text"
                  placeholder="e.g. Published paper, won hackathon, or received university admission."
                  value={newOutcome}
                  onChange={e => setNewOutcome(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-white/70 font-mono uppercase mb-1">Lesson Learned for Other Students</label>
                <textarea
                  rows={2}
                  placeholder="What is your biggest recommendation or takeaway for younger students?"
                  value={newLesson}
                  onChange={e => setNewLesson(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-emerald-500 text-black font-bold uppercase tracking-wider hover:bg-emerald-400 shadow-lg"
                >
                  Publish Real Journey
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

// Helper Trophy icon
function Trophy({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V5a2 2 0 00-2-2H8a2 2 0 00-2 2v4h12z" />
    </svg>
  );
}
