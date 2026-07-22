import React, { useState } from 'react';
import { PassportData, NextStepRecommendation } from '../types';
import { 
  Zap, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Loader2, 
  Target, 
  Compass, 
  ShieldCheck, 
  Flame,
  Award
} from 'lucide-react';

interface NextStepTabProps {
  passport: PassportData;
}

export const NextStepTab: React.FC<NextStepTabProps> = ({ passport }) => {
  const [goalInput, setGoalInput] = useState("Land a Tier-1 Global AI Fellowship & Build Open Source Research");
  const [focusTag, setFocusTag] = useState("Artificial Intelligence & Quantum Computing");
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<NextStepRecommendation | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const handleGenerateNextStep = async () => {
    setLoading(true);
    setCompletedSteps(new Set());
    try {
      const res = await fetch('/api/ai/next-best-step', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile: {
            name: passport.name,
            university: passport.university,
            major: passport.degree,
            skills: passport.verifiedSkills.map(s => s.skill)
          },
          currentGoal: goalInput,
          interestTag: focusTag
        })
      });

      const data = await res.json();
      if (data.recommendation) {
        setRecommendation(data.recommendation);
      }
    } catch (err) {
      console.error("Error generating next best step:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleStep = (idx: number) => {
    setCompletedSteps(prev => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10 py-6">
      
      {/* Header Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#1D113B] via-[#281850] to-[#140C2E] border border-purple-500/40 relative overflow-hidden shadow-2xl space-y-4 text-center sm:text-left">
        <div className="aura-orb-1" />

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-400/20 to-cyan-400/20 border border-purple-400/30 text-purple-200 text-xs font-mono font-bold">
          <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
          <span>AURA AI COUNSELOR • GEMINI 3.6 POWERED</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          "Your Next Best Step"
        </h1>

        <p className="text-sm text-purple-200/90 max-w-2xl leading-relaxed">
          Unsure what to tackle next? The AURA AI Counselor synthesizes live global opportunities, mentor availability, and your Passport skill gaps to prescribe your single highest-impact move.
        </p>
      </div>

      {/* Input Configuration Box */}
      <div className="p-6 sm:p-8 rounded-3xl bg-aura-card space-y-6">
        <h3 className="text-sm font-mono font-bold text-purple-300 uppercase tracking-wider flex items-center gap-2">
          <Target className="w-4 h-4 text-cyan-400" />
          CUSTOMIZE YOUR GROWTH VECTOR
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
          <div className="space-y-2">
            <label className="text-gray-300 font-semibold block">Primary Career Target / Milestone Goal</label>
            <input
              type="text"
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500 transition-all text-xs"
            />
          </div>

          <div className="space-y-2">
            <label className="text-gray-300 font-semibold block">Primary Domain / Interest Vector</label>
            <select
              value={focusTag}
              onChange={(e) => setFocusTag(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#120E24] border border-white/10 text-white focus:outline-none focus:border-purple-500 transition-all text-xs"
            >
              <option>Artificial Intelligence & Quantum Computing</option>
              <option>Climate Tech & Satellite Remote Sensing</option>
              <option>BioX & Computational Genomics</option>
              <option>Post-Quantum Cryptography & Web3</option>
              <option>AI Ethics & International Tech Policy</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerateNextStep}
          disabled={loading}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 text-white font-extrabold text-sm hover:brightness-110 active:scale-[0.99] transition-all shadow-xl shadow-purple-500/25 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-white" />
              <span>Analyzing AURA Passport & Global Grants...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>Generate AI "Next Best Step" Recommendation</span>
            </>
          )}
        </button>
      </div>

      {/* Result Recommendation Card */}
      {recommendation && (
        <div className="p-8 rounded-3xl bg-gradient-to-b from-[#1C153A] to-[#100C24] border-2 border-purple-500/50 space-y-8 shadow-2xl relative">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold">
                  TYPE: {recommendation.type}
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono font-bold">
                  TIMEFRAME: {recommendation.timeframe}
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-white">{recommendation.title}</h2>
            </div>

            <div className="px-5 py-3 rounded-2xl bg-gradient-to-r from-amber-500/20 to-purple-500/20 border border-amber-500/40 text-amber-300 font-mono font-bold text-center shrink-0">
              <div className="text-lg">{recommendation.impactScore}</div>
              <div className="text-[10px] text-amber-200/80 font-sans font-normal">AURA Impact Reward</div>
            </div>
          </div>

          {/* Description & Strategic Alignment */}
          <div className="space-y-4">
            <div className="space-y-1">
              <h4 className="text-xs font-mono font-bold text-purple-300 uppercase">Recommendation Rationale</h4>
              <p className="text-sm text-gray-200 leading-relaxed">{recommendation.description}</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-xs text-purple-200 space-y-1">
              <span className="font-mono font-bold text-cyan-400 block">STRATEGIC ALIGNMENT ANALYSIS:</span>
              <p className="text-gray-300 italic">{recommendation.reasoning}</p>
            </div>
          </div>

          {/* Interactive Checklist */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-mono font-bold text-purple-300 uppercase">ACTIONABLE EXECUTION PLAN</h4>
              <span className="text-xs font-mono text-emerald-400 font-bold">
                {completedSteps.size} / {recommendation.actionSteps.length} Steps Completed
              </span>
            </div>

            <div className="space-y-2.5">
              {recommendation.actionSteps.map((step, idx) => {
                const isDone = completedSteps.has(idx);
                return (
                  <div
                    key={idx}
                    onClick={() => toggleStep(idx)}
                    className={`p-4 rounded-2xl cursor-pointer transition-all flex items-center justify-between border ${
                      isDone 
                        ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-200' 
                        : 'bg-white/5 border-white/10 text-gray-200 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-3 text-xs">
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        isDone ? 'bg-emerald-500 text-black' : 'border border-gray-500'
                      }`}>
                        {isDone && <CheckCircle2 className="w-4 h-4" />}
                      </div>
                      <span className={isDone ? 'line-through opacity-75' : ''}>{step}</span>
                    </div>

                    <span className="text-[10px] font-mono text-purple-300">STEP 0{idx + 1}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
