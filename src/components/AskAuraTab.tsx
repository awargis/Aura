import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Compass,
  Send,
  HelpCircle,
  Lightbulb,
  Route,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Users,
  Globe,
  ArrowRight,
  RefreshCw,
  Bookmark,
  Share2,
  Brain,
  MessageSquare,
  Layers,
  ChevronRight,
  Info,
  Award,
  Zap,
  Target
} from 'lucide-react';
import { NavigationTab, AskAuraGuidanceResult, AuraContentType } from '../types';

interface AskAuraTabProps {
  setActiveTab: (tab: NavigationTab) => void;
  userProfile?: any;
}

const SAMPLE_QUESTIONS = [
  "I'm interested in mathematics and computers. What careers could I explore?",
  "I want to study abroad. Where should I start?",
  "I want to enter research. What should I do first?",
  "I need a project idea."
];

const CATEGORY_CHIPS = [
  { label: "Math & Computers", icon: "💻", query: "I'm interested in mathematics and computers. What careers could I explore?" },
  { label: "Study Abroad", icon: "🌍", query: "I want to study abroad. Where should I start?" },
  { label: "Enter Research", icon: "🔬", query: "I want to enter research. What should I do first?" },
  { label: "Project Ideas", icon: "🚀", query: "I need a project idea." },
  { label: "Scholarships & Grants", icon: "🎓", query: "How do I find international scholarships for undergraduate research?" },
  { label: "Career Discovery", icon: "🎯", query: "How do I discover my core strengths if I'm interested in biology and AI?" }
];

export const AskAuraTab: React.FC<AskAuraTabProps> = ({ setActiveTab, userProfile }) => {
  const [questionInput, setQuestionInput] = useState<string>('');
  const [currentQuery, setCurrentQuery] = useState<string>(SAMPLE_QUESTIONS[0]);
  const [loading, setLoading] = useState<boolean>(false);
  const [guidanceResult, setGuidanceResult] = useState<AskAuraGuidanceResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});
  const [savedJournalNotes, setSavedJournalNotes] = useState<Record<number, string>>({});
  const [savedNotification, setSavedNotification] = useState<string | null>(null);

  // Auto-fetch initial result on mount
  useEffect(() => {
    handleFetchGuidance(SAMPLE_QUESTIONS[0]);
  }, []);

  const handleFetchGuidance = async (queryText: string) => {
    if (!queryText.trim()) return;
    setLoading(true);
    setErrorMessage(null);
    setCurrentQuery(queryText);
    setGuidanceResult(null);

    try {
      const response = await fetch('/api/ai/ask-aura', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: queryText,
          userProfile: userProfile || { name: 'Student', major: 'Interdisciplinary Studies' }
        })
      });

      if (!response.ok) {
        throw new Error('Failed to fetch guidance');
      }

      const data = await response.json();
      if (data && data.result) {
        setGuidanceResult(data.result);
      } else {
        throw new Error('Invalid response structure');
      }
    } catch (err) {
      console.error('Error fetching Ask AURA guidance:', err);
      setErrorMessage('Unable to generate AI guidance at this moment. Please verify connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePromptClick = (prompt: string) => {
    setQuestionInput(prompt);
    handleFetchGuidance(prompt);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (questionInput.trim()) {
      handleFetchGuidance(questionInput.trim());
    }
  };

  const toggleStep = (stepIdx: number) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepIdx]: !prev[stepIdx]
    }));
  };

  const handleSaveNote = (questionIdx: number, text: string) => {
    setSavedJournalNotes(prev => ({
      ...prev,
      [questionIdx]: text
    }));
    setSavedNotification('Reflection saved to your local exploration journal!');
    setTimeout(() => setSavedNotification(null), 3000);
  };

  const renderBadge = (contentType: AuraContentType) => {
    switch (contentType) {
      case 'guidance':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
            <Brain className="w-3 h-3 text-amber-400" />
            <span>AI Guidance</span>
          </span>
        );
      case 'verified_info':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span>Verified Information</span>
          </span>
        );
      case 'user_community':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30">
            <Users className="w-3 h-3 text-blue-400" />
            <span>User-Generated Community</span>
          </span>
        );
      case 'external_opportunity':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-purple-500/15 text-purple-300 border border-purple-500/30">
            <Globe className="w-3 h-3 text-purple-400" />
            <span>External Opportunity</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* HEADER SECTION */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#121820] via-[#0D1219] to-[#080B0F] border border-amber-500/30 p-6 sm:p-10 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/10">
                <Sparkles className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold font-mono text-amber-400 tracking-widest uppercase bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                    AURA PROTOTYPE AI ENGINE
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white flex items-center gap-3">
                  ASK AURA
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-white/5 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-white/10 text-xs text-amber-300 font-medium">
              <Compass className="w-4 h-4 text-amber-400" />
              <span>Your guide for exploring possibilities.</span>
            </div>
          </div>

          <p className="text-sm sm:text-base text-gray-300 max-w-3xl leading-relaxed">
            An exploratory AI compass designed to help students think through academic paths, research choices, career options, and project ideas without making life decisions for you.
          </p>

          {/* INPUT FORM */}
          <form onSubmit={handleSubmit} className="space-y-3 pt-2">
            <div className="relative flex items-center">
              <input
                type="text"
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                placeholder="Ask AURA a question... (e.g. 'I'm interested in math and computers. What careers could I explore?')"
                className="w-full bg-[#1A222D]/90 border border-amber-500/40 rounded-2xl py-4 pl-5 pr-36 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/20 shadow-inner transition-all"
              />
              <button
                type="submit"
                disabled={loading || !questionInput.trim()}
                className="absolute right-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-bold text-xs tracking-wider uppercase flex items-center gap-2 shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-black" />
                    <span>Thinking...</span>
                  </>
                ) : (
                  <>
                    <span>Explore</span>
                    <Send className="w-3.5 h-3.5 text-black" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* STARTER SAMPLE QUESTIONS (as specified in prompt) */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              <span>Try standard student exploration prompts:</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {SAMPLE_QUESTIONS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePromptClick(prompt)}
                  className={`text-left p-3 rounded-xl border text-xs transition-all flex items-start gap-2.5 group ${
                    currentQuery === prompt
                      ? 'bg-amber-500/15 border-amber-500/50 text-amber-200'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 text-gray-300 hover:text-white'
                  }`}
                >
                  <span className="w-5 h-5 rounded-md bg-amber-500/20 text-amber-400 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                    0{idx + 1}
                  </span>
                  <span className="font-medium leading-snug">{prompt}</span>
                </button>
              ))}
            </div>
          </div>

          {/* TOPIC CHIPS */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
            <span className="text-xs text-gray-400 font-medium mr-1">Quick Topics:</span>
            {CATEGORY_CHIPS.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handlePromptClick(chip.query)}
                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-amber-500/10 border border-white/10 hover:border-amber-500/30 text-xs text-gray-300 hover:text-amber-300 transition-all flex items-center gap-1.5"
              >
                <span>{chip.icon}</span>
                <span>{chip.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* TRANSPARENCY & CONTENT TYPE LEGEND DISCLAIMER */}
      <div className="p-5 rounded-2xl bg-[#0F151C] border border-gray-800 text-xs text-gray-300 space-y-3 shadow-lg">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-bold text-white text-sm">
              Guidance Framework & Content Differentiation Principle
            </h4>
            <p className="text-gray-300 leading-relaxed">
              Ask AURA provides structured frameworks and questions for self-reflection to help you think through decisions. <strong className="text-amber-300">It does not make decisions for you and does not pretend to have verified real-time opportunity data unless an explicit data source is connected.</strong>
            </p>
          </div>
        </div>

        {/* CONTENT BADGES LEGEND */}
        <div className="pt-2 border-t border-gray-800/80 flex flex-wrap items-center gap-4 text-[11px]">
          <span className="font-bold text-gray-400 uppercase tracking-wider">AURA Content Classifications:</span>
          <div className="flex items-center gap-1.5 text-amber-300">
            <Brain className="w-3.5 h-3.5" />
            <span><strong>Guidance:</strong> AI reasoning & frameworks</span>
          </div>
          <div className="flex items-center gap-1.5 text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span><strong>Verified Information:</strong> Accredited records & proof</span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-300">
            <Users className="w-3.5 h-3.5" />
            <span><strong>User-Generated Community:</strong> Peer stories & advice</span>
          </div>
          <div className="flex items-center gap-1.5 text-purple-300">
            <Globe className="w-3.5 h-3.5" />
            <span><strong>External Opportunities:</strong> Labs, hackathons & grants</span>
          </div>
        </div>
      </div>

      {/* SAVED NOTIFICATION TOAST */}
      {savedNotification && (
        <div className="p-4 rounded-xl bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{savedNotification}</span>
        </div>
      )}

      {/* LOADING STATE */}
      {loading && (
        <div className="p-12 rounded-3xl bg-[#0D131A] border border-amber-500/20 text-center space-y-6 shadow-xl">
          <div className="relative w-16 h-16 mx-auto">
            <div className="absolute inset-0 rounded-full border-4 border-amber-500/20 animate-ping" />
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <Sparkles className="w-8 h-8 text-black animate-spin" />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-white">Synthesizing Exploratory Framework...</h3>
            <p className="text-xs text-gray-400 max-w-md mx-auto">
              Analyzing query: <span className="text-amber-300 font-medium">"{currentQuery}"</span>
            </p>
          </div>
          <div className="flex justify-center gap-2 text-[11px] text-gray-500 font-mono">
            <span>Structure</span> • <span>Pathways</span> • <span>Self-Reflection</span> • <span>AURA Links</span>
          </div>
        </div>
      )}

      {/* ERROR STATE DISPLAY */}
      {!loading && errorMessage && (
        <div className="p-8 rounded-3xl bg-[#1A1215] border border-rose-500/30 text-center space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-full bg-rose-500/20 border border-rose-500/40 flex items-center justify-center mx-auto text-rose-400 font-bold">
            !
          </div>
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">Exploration Guidance Unavailable</h3>
            <p className="text-xs text-rose-300 max-w-md mx-auto">{errorMessage}</p>
          </div>
          <button
            onClick={() => handleFetchGuidance(currentQuery)}
            className="px-5 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
          >
            Retry Analysis
          </button>
        </div>
      )}

      {/* GUIDANCE RESULT DISPLAY */}
      {!loading && guidanceResult && (
        <div className="space-y-8 animate-fadeIn">
          
          {/* QUESTION SUMMARY & OVERVIEW */}
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#131A24] via-[#0E141D] to-[#0A0E14] border border-amber-500/30 space-y-4 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-800 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-xs font-bold text-amber-400 uppercase tracking-widest font-mono">
                  CURRENT EXPLORATION TOPIC
                </span>
              </div>
              {renderBadge('guidance')}
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white">
              "{guidanceResult.question}"
            </h2>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 space-y-2">
              <div className="text-xs font-bold font-mono text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-amber-400" />
                <span>Synthesis: {guidanceResult.overviewHeading}</span>
              </div>
              {guidanceResult.structuredGuidance.map((para, i) => (
                <p key={i} className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* SECTION 1: POSSIBLE PATHWAYS */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Route className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Possible Pathways to Explore</h3>
              <span className="text-xs text-gray-400 font-normal">
                (Multiple routes to evaluate according to your learning style)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {guidanceResult.possiblePathways.map((pathway, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-[#0F151D] border border-gray-800 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-4 hover:shadow-xl group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 font-mono font-bold text-xs flex items-center justify-center">
                        0{idx + 1}
                      </span>
                      {renderBadge('guidance')}
                    </div>

                    <h4 className="text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                      {pathway.title}
                    </h4>

                    <p className="text-xs text-gray-300 leading-relaxed">
                      {pathway.description}
                    </p>

                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
                      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
                        SUITED FOR:
                      </span>
                      <p className="text-xs text-gray-300">{pathway.suitedFor}</p>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-gray-800">
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                      KEY EXPLORATION MILESTONES:
                    </span>
                    <ul className="space-y-1.5">
                      {pathway.keyMilestones.map((m, mIdx) => (
                        <li key={mIdx} className="text-xs text-gray-300 flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 2: QUESTIONS FOR SELF-REFLECTION */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#0D1219] border border-blue-500/30 space-y-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Questions for Self-Reflection</h3>
                  <p className="text-xs text-gray-400">
                    Reflect deeply on these questions to clarify your true intrinsic motivations.
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-blue-500/15 text-blue-300 border border-blue-500/30">
                PROMPT FOR SELF-AWARENESS
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {guidanceResult.reflectionQuestions.map((q, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#131B26] border border-gray-800 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      ?
                    </span>
                    <p className="text-sm font-semibold text-white leading-snug">{q}</p>
                  </div>

                  <div className="space-y-2 pt-1">
                    <textarea
                      rows={2}
                      placeholder="Write your reflection thoughts here..."
                      value={savedJournalNotes[idx] || ''}
                      onChange={(e) => setSavedJournalNotes({ ...savedJournalNotes, [idx]: e.target.value })}
                      className="w-full bg-[#0B0F15] border border-gray-800 rounded-xl p-2.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      onClick={() => handleSaveNote(idx, savedJournalNotes[idx] || '')}
                      className="px-3 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/40 text-[11px] font-bold transition-all flex items-center gap-1.5"
                    >
                      <Bookmark className="w-3 h-3 text-blue-400" />
                      <span>Save Note to Journal</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 3: RELEVANT AURA SECTIONS */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-bold text-white">Relevant AURA Sections</h3>
              <span className="text-xs text-gray-400">
                (Direct tools to explore people, projects, careers, and records)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {guidanceResult.relevantAuraSections.map((sec, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#0F151E] border border-emerald-500/30 hover:border-emerald-400 transition-all flex flex-col justify-between space-y-4 shadow-lg group"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold font-mono text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
                        {sec.badgeLabel || 'SECTION'}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                      {sec.title}
                    </h4>

                    <p className="text-xs text-gray-300 leading-relaxed">
                      {sec.description}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab(sec.sectionId)}
                    className="w-full py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold text-xs flex items-center justify-center gap-1.5 transition-all group-hover:bg-emerald-500 group-hover:text-black"
                  >
                    <span>Open {sec.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 4: SUGGESTED NEXT STEPS WITH CLASSIFICATION BADGES */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#111720] border border-gray-800 space-y-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                  <Target className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Suggested Next Steps</h3>
                  <p className="text-xs text-gray-400">
                    Bite-sized, immediate action items clearly tagged by content type.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {guidanceResult.suggestedNextSteps.map((step, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    completedSteps[idx]
                      ? 'bg-emerald-950/20 border-emerald-500/40 text-gray-400'
                      : 'bg-[#161E2B] border-gray-800 text-white hover:border-amber-500/30'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <button
                      onClick={() => toggleStep(idx)}
                      className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-all ${
                        completedSteps[idx]
                          ? 'bg-emerald-500 border-emerald-400 text-black'
                          : 'border-gray-600 hover:border-amber-400 text-transparent'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                    </button>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-sm font-bold ${completedSteps[idx] ? 'line-through text-gray-500' : 'text-white'}`}>
                          {step.title}
                        </span>
                        <span className="text-[11px] font-mono font-medium text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                          {step.timeframe}
                        </span>
                        {renderBadge(step.contentType)}
                      </div>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        {step.action}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleStep(idx)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all ${
                      completedSteps[idx]
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                    }`}
                  >
                    {completedSteps[idx] ? 'Completed ✓' : 'Mark Done'}
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
