import React, { useState, useMemo } from 'react';
import { CareerRole } from '../types';
import { ALL_CAREER_CATEGORIES, MACRO_CLUSTERS, ALL_CAREER_ROLES } from '../data/careerData';
import { 
  Briefcase, 
  TrendingUp, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Loader2,
  Compass,
  Search,
  Bookmark,
  Check,
  Plus,
  X,
  BookOpen,
  Cpu,
  Bot,
  Stethoscope,
  Scale,
  BarChart3,
  Globe,
  Database,
  Binary,
  Atom,
  FlaskConical,
  Dna,
  Users,
  Brain,
  GraduationCap,
  Landmark,
  ShieldAlert,
  Share2,
  Feather,
  Languages,
  Palette,
  Building,
  Video,
  Megaphone,
  Newspaper,
  FileText,
  Globe2,
  Trees,
  Sprout,
  Microscope,
  Rocket,
  Wrench,
  Info,
  GitFork,
  Target,
  ChevronRight,
  Layers
} from 'lucide-react';

interface CareerExplorerTabProps {
  careerRoles?: CareerRole[];
}

interface AIRoadmapData {
  targetRole: string;
  estimatedTimeframe: string;
  stages: {
    phase: string;
    skills: string[];
    milestone: string;
    recommendedOpportunities: string[];
  }[];
}

// Icon helper mapping
const renderCategoryIcon = (category: string, className: string = "w-4 h-4") => {
  switch (category) {
    case "AI": return <Cpu className={className} />;
    case "Engineering": return <Bot className={className} />;
    case "Medicine": return <Stethoscope className={className} />;
    case "Law": return <Scale className={className} />;
    case "Management": return <Briefcase className={className} />;
    case "Finance": return <TrendingUp className={className} />;
    case "Economics": return <BarChart3 className={className} />;
    case "Science": return <Globe className={className} />;
    case "Technology": return <Layers className={className} />;
    case "Data Science": return <Database className={className} />;
    case "Mathematics": return <Binary className={className} />;
    case "Physics": return <Atom className={className} />;
    case "Chemistry": return <FlaskConical className={className} />;
    case "Biology": return <Dna className={className} />;
    case "Social Sciences": return <Users className={className} />;
    case "Psychology": return <Brain className={className} />;
    case "Education": return <GraduationCap className={className} />;
    case "Humanities": return <BookOpen className={className} />;
    case "History": return <Landmark className={className} />;
    case "Political Science": return <ShieldAlert className={className} />;
    case "Sociology": return <Share2 className={className} />;
    case "Philosophy": return <Compass className={className} />;
    case "Literature": return <Feather className={className} />;
    case "Languages": return <Languages className={className} />;
    case "Design": return <Palette className={className} />;
    case "Architecture": return <Building className={className} />;
    case "Media": return <Video className={className} />;
    case "Communication": return <Megaphone className={className} />;
    case "Journalism": return <Newspaper className={className} />;
    case "Public Policy": return <FileText className={className} />;
    case "International Relations": return <Globe2 className={className} />;
    case "Environmental Science": return <Trees className={className} />;
    case "Agriculture": return <Sprout className={className} />;
    case "Biotechnology": return <Microscope className={className} />;
    case "Entrepreneurship": return <Rocket className={className} />;
    case "Vocational and Skilled Careers": return <Wrench className={className} />;
    default: return <Compass className={className} />;
  }
};

export const CareerExplorerTab: React.FC<CareerExplorerTabProps> = ({ careerRoles }) => {
  const allRoles = careerRoles && careerRoles.length > 0 ? careerRoles : ALL_CAREER_ROLES;

  const [selectedRole, setSelectedRole] = useState<CareerRole>(allRoles[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");
  const [selectedCluster, setSelectedCluster] = useState<string>("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [customRoleInput, setCustomRoleInput] = useState("");
  const [loadingRoadmap, setLoadingRoadmap] = useState(false);
  const [aiRoadmap, setAiRoadmap] = useState<AIRoadmapData | null>(null);

  // Multi-career exploration basket state
  const [savedCareers, setSavedCareers] = useState<CareerRole[]>([allRoles[0]]);
  const [showComparisonModal, setShowComparisonModal] = useState(false);

  // Modal / Toast State for Build Your Path
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showBuildPathModal, setShowBuildPathModal] = useState(false);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Filter logic across 36 categories & search
  const filteredRoles = useMemo(() => {
    return allRoles.filter((role) => {
      // Macro cluster filter
      if (selectedCluster !== "All Categories") {
        const clusterObj = MACRO_CLUSTERS.find((c) => c.name === selectedCluster);
        if (clusterObj && clusterObj.categories && !clusterObj.categories.includes(role.category)) {
          return false;
        }
      }

      // Specific discipline filter
      if (selectedCategory !== "All Categories" && role.category !== selectedCategory) {
        return false;
      }

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = role.title.toLowerCase().includes(q);
        const matchesCat = role.category.toLowerCase().includes(q);
        const matchesDesc = role.description.toLowerCase().includes(q);
        const matchesSkills = role.requiredSkills.some((s) => s.toLowerCase().includes(q));
        return matchesTitle || matchesCat || matchesDesc || matchesSkills;
      }

      return true;
    });
  }, [allRoles, selectedCluster, selectedCategory, searchQuery]);

  const toggleSaveCareer = (role: CareerRole) => {
    if (savedCareers.some((r) => r.id === role.id)) {
      setSavedCareers(savedCareers.filter((r) => r.id !== role.id));
      showToast(`Removed "${role.title}" from saved pathways.`);
    } else {
      if (savedCareers.length >= 4) {
        showToast("You can compare up to 4 saved careers at once.");
        return;
      }
      setSavedCareers([...savedCareers, role]);
      showToast(`Added "${role.title}" to saved pathways for comparison!`);
    }
  };

  const isSaved = (roleId: string) => savedCareers.some((r) => r.id === roleId);

  const handleGenerateRoadmap = async (roleName: string) => {
    setLoadingRoadmap(true);
    setAiRoadmap(null);
    try {
      const res = await fetch('/api/ai/career-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetRole: roleName, background: "Undergraduate Student exploring interdisciplinary fields" }),
      });
      const data = await res.json();
      if (data.roadmap) {
        setAiRoadmap(data.roadmap);
      } else {
        // Fallback roadmap synthesizer
        setAiRoadmap({
          targetRole: roleName,
          estimatedTimeframe: "6 - 18 Months",
          stages: [
            {
              phase: "Phase 1: Core Fundamentals & Theory",
              skills: selectedRole.requiredSkills.slice(0, 2),
              milestone: "Master fundamental principles and complete introductory projects.",
              recommendedOpportunities: [selectedRole.relevantOpportunities[0] || "Foundational Research Fellowship"]
            },
            {
              phase: "Phase 2: Applied Projects & Portfolio Creation",
              skills: selectedRole.requiredSkills.slice(2, 4),
              milestone: selectedRole.exampleProjects[0]?.title || "Build a working prototype or empirical research dataset.",
              recommendedOpportunities: [selectedRole.relevantOpportunities[1] || "Student Hackathon or Competition"]
            },
            {
              phase: "Phase 3: Professional Mentorship & Launch",
              skills: selectedRole.requiredSkills.slice(4),
              milestone: selectedRole.keyMilestones[0] || "Secure entry fellowship or mentorship with industry leaders.",
              recommendedOpportunities: [selectedRole.relevantOpportunities[2] || "Global Grant Opportunity"]
            }
          ]
        });
      }
    } catch (err) {
      console.error("Failed to generate AI roadmap", err);
      // Fallback synthesizer
      setAiRoadmap({
        targetRole: roleName,
        estimatedTimeframe: "6 - 18 Months",
        stages: [
          {
            phase: "Phase 1: Core Fundamentals & Skill Foundations",
            skills: selectedRole.requiredSkills.slice(0, 2),
            milestone: "Complete foundational micro-credentials and coursework.",
            recommendedOpportunities: [selectedRole.relevantOpportunities[0] || "Foundational Fellowship"]
          },
          {
            phase: "Phase 2: Applied Prototype & Portfolio Build",
            skills: selectedRole.requiredSkills.slice(2, 4),
            milestone: selectedRole.exampleProjects[0]?.title || "Develop a public project deliverable.",
            recommendedOpportunities: [selectedRole.relevantOpportunities[1] || "Student Challenge"]
          },
          {
            phase: "Phase 3: Industry Peer Mentorship & Placement",
            skills: selectedRole.requiredSkills.slice(4),
            milestone: selectedRole.keyMilestones[0] || "Present portfolio to industry mentors.",
            recommendedOpportunities: [selectedRole.relevantOpportunities[2] || "Global Grant"]
          }
        ]
      });
    } finally {
      setLoadingRoadmap(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6 font-mono relative">
      
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-900 to-indigo-900 text-purple-100 border border-purple-400/40 shadow-2xl flex items-center gap-2 text-xs font-bold animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hero Header */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#161033] via-[#1E1742] to-[#110C26] border border-indigo-500/40 relative overflow-hidden shadow-2xl space-y-6">
        <div className="aura-orb-1" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-mono font-bold uppercase tracking-wider">
              <Compass className="w-4 h-4 text-indigo-400" />
              <span>AURA Premium Career Explorer • 36 Disciplines</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-syne">
              Explore Career Pathways Without Limits
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
              Discover opportunities across 36 specialized fields—from <strong className="text-purple-300">AI & Deep Tech</strong> to <strong className="text-cyan-300">Law, Philosophy, Agriculture, and Skilled Trades</strong>. Explore what each role involves, alternative entry pathways, sample portfolio projects, and build your custom multi-career roadmap.
            </p>
          </div>

          {/* AI Custom Role Generator Box */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0C091A] border border-purple-500/30 space-y-3 relative z-10 w-full lg:w-80 shrink-0">
            <div className="flex items-center justify-between text-xs font-mono font-bold text-purple-300">
              <span className="flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>AI ROADMAP GENERATOR</span>
              </span>
            </div>
            <p className="text-[11px] text-gray-400 font-sans">
              Enter any career title or hybrid goal:
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={customRoleInput}
                onChange={(e) => setCustomRoleInput(e.target.value)}
                placeholder="e.g. Neurotech AI Researcher"
                className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
              />
              <button
                onClick={() => customRoleInput && handleGenerateRoadmap(customRoleInput)}
                disabled={loadingRoadmap || !customRoleInput}
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs disabled:opacity-50 transition-all flex items-center shrink-0 shadow-lg shadow-indigo-600/30"
              >
                {loadingRoadmap ? <Loader2 className="w-4 h-4 animate-spin" /> : <Zap className="w-4 h-4 fill-white" />}
              </button>
            </div>
          </div>
        </div>

        {/* Multi-Career Saved Pathways Bar */}
        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-2 text-xs text-gray-300">
            <Bookmark className="w-4 h-4 text-amber-400 shrink-0" />
            <span className="font-bold text-white">Your Saved Pathways ({savedCareers.length}):</span>
            <div className="flex flex-wrap gap-1.5 ml-2">
              {savedCareers.map((sc) => (
                <span
                  key={sc.id}
                  onClick={() => setSelectedRole(sc)}
                  className="px-2.5 py-1 rounded-full bg-purple-500/20 hover:bg-purple-500/35 border border-purple-400/30 text-purple-200 text-[11px] font-bold cursor-pointer transition-all flex items-center gap-1"
                >
                  {renderCategoryIcon(sc.category, "w-3 h-3 text-purple-300")}
                  <span>{sc.title.split('&')[0]}</span>
                  <X
                    className="w-3 h-3 hover:text-red-400 ml-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSaveCareer(sc);
                    }}
                  />
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {savedCareers.length >= 2 && (
              <button
                onClick={() => setShowComparisonModal(true)}
                className="px-4 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-200 border border-cyan-400/40 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <GitFork className="w-3.5 h-3.5 text-cyan-300" />
                <span>Compare Saved Careers ({savedCareers.length})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Search & Macro Cluster Navigation */}
      <div className="space-y-4">
        
        {/* Search Bar & Macro Selector */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search across 36 disciplines (e.g. PyTorch, Law, Agriculture, Ethics, Quantum)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-3 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filter Stats */}
          <div className="text-xs text-gray-400 font-sans flex items-center gap-2 self-end md:self-auto">
            <span>Showing <strong className="text-purple-300 font-mono">{filteredRoles.length}</strong> of 36 career pathways</span>
          </div>
        </div>

        {/* Macro Cluster Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {MACRO_CLUSTERS.map((cluster) => {
            const isActive = selectedCluster === cluster.name;
            return (
              <button
                key={cluster.name}
                onClick={() => {
                  setSelectedCluster(cluster.name);
                  setSelectedCategory("All Categories");
                }}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border shrink-0 ${
                  isActive
                    ? 'bg-purple-600 text-white border-purple-400 shadow-lg shadow-purple-600/30'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/10'
                }`}
              >
                {cluster.name}
              </button>
            );
          })}
        </div>

        {/* All 36 Categories Filter Grid / Chips */}
        <div className="p-4 rounded-2xl bg-[#110D24] border border-white/10 space-y-2">
          <div className="text-[11px] text-gray-400 uppercase font-bold tracking-wider flex items-center justify-between">
            <span>Select Discipline (36 Fields):</span>
            {selectedCategory !== "All Categories" && (
              <button
                onClick={() => setSelectedCategory("All Categories")}
                className="text-purple-300 hover:underline text-[10px]"
              >
                Reset Discipline Filter
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1">
            <button
              onClick={() => setSelectedCategory("All Categories")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border ${
                selectedCategory === "All Categories"
                  ? 'bg-indigo-600 text-white border-indigo-400'
                  : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/5'
              }`}
            >
              All 36 Fields
            </button>
            {ALL_CAREER_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] transition-all border flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-indigo-600 text-white border-indigo-400 font-bold'
                      : 'bg-white/5 hover:bg-white/10 text-gray-300 border-white/5'
                  }`}
                >
                  {renderCategoryIcon(cat, "w-3 h-3")}
                  <span>{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* Main Roles Grid View */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRoles.map((role) => {
          const isSelected = selectedRole.id === role.id;
          const saved = isSaved(role.id);
          return (
            <div
              key={role.id}
              onClick={() => {
                setSelectedRole(role);
                setAiRoadmap(null);
              }}
              className={`p-5 rounded-2xl cursor-pointer transition-all space-y-3 border relative group ${
                isSelected
                  ? 'bg-gradient-to-b from-[#251B4B] to-[#150E2F] border-purple-500 shadow-xl shadow-purple-900/30'
                  : 'bg-aura-card hover:bg-[#1A1438] border-white/10'
              }`}
            >
              {/* Category & Growth Badge */}
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="flex items-center gap-1 text-purple-300 font-bold">
                  {renderCategoryIcon(role.category, "w-3.5 h-3.5 text-purple-400")}
                  <span>{role.category}</span>
                </span>
                <span className="text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px]">
                  {role.growthRate}
                </span>
              </div>

              {/* Title & Salary */}
              <div>
                <h3 className="text-base font-bold text-white font-syne group-hover:text-purple-200 transition-colors">
                  {role.title}
                </h3>
                <div className="text-xs font-mono font-bold text-amber-300 mt-1">
                  {role.salaryRange}
                </div>
              </div>

              <p className="text-xs text-gray-300 font-sans line-clamp-2">
                {role.description}
              </p>

              {/* Skills preview */}
              <div className="flex flex-wrap gap-1 pt-1">
                {role.requiredSkills.slice(0, 3).map((sk, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-white/5 text-gray-300 text-[10px]">
                    {sk}
                  </span>
                ))}
                {role.requiredSkills.length > 3 && (
                  <span className="px-1.5 py-0.5 rounded bg-white/5 text-gray-400 text-[10px]">
                    +{role.requiredSkills.length - 3}
                  </span>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleSaveCareer(role);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[10px] font-bold transition-all flex items-center gap-1 ${
                    saved
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                  }`}
                >
                  <Bookmark className={`w-3 h-3 ${saved ? 'fill-amber-400 text-amber-400' : ''}`} />
                  <span>{saved ? 'Saved' : 'Bookmark'}</span>
                </button>

                <div className="flex items-center gap-1 text-purple-300 font-bold text-[11px] group-hover:translate-x-1 transition-transform">
                  <span>Explore Role</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredRoles.length === 0 && (
        <div className="p-12 text-center rounded-3xl bg-aura-card border border-white/10 space-y-3">
          <Search className="w-8 h-8 text-gray-400 mx-auto" />
          <h3 className="text-base font-bold text-white">No career pathways match your current filter.</h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Try resetting your search query or selecting "All 36 Fields" to explore all available career pathways.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All Categories");
              setSelectedCluster("All Categories");
            }}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* AI Roadmap Display Card (If Generated) */}
      {loadingRoadmap && (
        <div className="p-12 rounded-3xl bg-aura-card border border-indigo-500/30 text-center space-y-4">
          <Loader2 className="w-8 h-8 text-indigo-400 animate-spin mx-auto" />
          <h3 className="text-lg font-bold text-white">Synthesizing Career Pathway with Gemini 3.6...</h3>
          <p className="text-xs text-gray-400">Evaluating skill dependencies, grant opportunities, and milestone sequences.</p>
        </div>
      )}

      {aiRoadmap && !loadingRoadmap && (
        <div className="p-8 rounded-3xl bg-gradient-to-b from-[#181233] to-[#0F0B20] border border-indigo-500/40 space-y-8 shadow-2xl relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-mono font-bold border border-indigo-500/30">
                CUSTOM AI GENERATED ROADMAP
              </span>
              <h2 className="text-2xl font-extrabold text-white">{aiRoadmap.targetRole}</h2>
            </div>
            <div className="text-xs font-mono text-cyan-300 bg-cyan-500/10 px-4 py-2 rounded-2xl border border-cyan-500/20">
              Estimated Duration: {aiRoadmap.estimatedTimeframe}
            </div>
          </div>

          {/* Stages Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aiRoadmap.stages.map((stage, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4 relative">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-indigo-300">
                  <span>STEP 0{idx + 1}</span>
                  <span className="text-emerald-400">Milestone</span>
                </div>

                <h3 className="text-base font-bold text-white">{stage.phase}</h3>

                <div className="space-y-2">
                  <span className="text-[11px] font-mono text-gray-400 uppercase">Core Skills to Master</span>
                  <div className="flex flex-wrap gap-1.5">
                    {stage.skills.map((sk, sIdx) => (
                      <span key={sIdx} className="px-2 py-1 rounded-lg bg-indigo-500/15 text-indigo-200 text-[11px] font-semibold">
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-white/5 space-y-1">
                  <span className="text-[10px] font-mono text-amber-400">TARGET MILESTONE</span>
                  <p className="text-xs text-gray-300">{stage.milestone}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setAiRoadmap(null)}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs"
            >
              Back to Full Role Details
            </button>
          </div>
        </div>
      )}

      {/* FULL CAREER PAGE VIEW (Selected Role Detailed Breakdown) */}
      {!aiRoadmap && !loadingRoadmap && selectedRole && (
        <div className="p-6 sm:p-10 rounded-3xl bg-[#130E29] border border-purple-500/40 space-y-10 shadow-2xl relative">
          
          {/* Page Top Banner */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-8">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-400/30 flex items-center gap-1.5">
                  {renderCategoryIcon(selectedRole.category, "w-3.5 h-3.5 text-purple-300")}
                  <span>{selectedRole.category} Pathway</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                  {selectedRole.growthRate}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-syne tracking-tight">
                {selectedRole.title}
              </h2>

              <p className="text-sm text-amber-300 font-bold font-mono">
                Estimated Salary Range: {selectedRole.salaryRange}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => toggleSaveCareer(selectedRole)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center gap-2 ${
                  isSaved(selectedRole.id)
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                    : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved(selectedRole.id) ? 'fill-amber-400 text-amber-400' : ''}`} />
                <span>{isSaved(selectedRole.id) ? 'Saved to Pathways' : 'Save Pathway'}</span>
              </button>

              <button
                onClick={() => setShowBuildPathModal(true)}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:brightness-110 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-purple-600/40 flex items-center gap-2 transition-all"
              >
                <Rocket className="w-4 h-4 text-amber-300" />
                <span>Build Your Path</span>
              </button>
            </div>
          </div>

          {/* Grid Layout of the 9 Required Career Page Sections */}
          <div className="space-y-10">

            {/* 1 & 2: What it Involves & Why it Matters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* What this career involves */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                  <Compass className="w-4 h-4 text-cyan-400" />
                  <span>What This Career Involves</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-sans">
                  {selectedRole.involves || selectedRole.description}
                </p>
              </div>

              {/* Why it matters */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Why It Matters</span>
                </h3>
                <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-sans">
                  {selectedRole.whyItMatters || "This career plays a vital role in advancing innovation, solving critical systemic challenges, and driving global impact."}
                </p>
              </div>

            </div>

            {/* 3: Skills Required */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-400" />
                <span>Skills Required</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {selectedRole.requiredSkills.map((sk, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-black/40 border border-purple-500/20 text-xs text-gray-200 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{sk}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4 & 5: Educational Pathways vs. Alternative Pathways */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Educational pathways */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-indigo-400" />
                  <span>Educational Pathways</span>
                </h3>
                <ul className="space-y-2.5 text-xs text-gray-300 font-sans">
                  {(selectedRole.educationalPathways || [
                    "B.S. or B.A. in relevant university field",
                    "Master's or Post-graduate specialization",
                    "Academic research laboratory assistantships"
                  ]).map((ep, idx) => (
                    <li key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-black/30 border border-white/5">
                      <span className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-300 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{ep}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Alternative pathways */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <h3 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-2">
                  <GitFork className="w-4 h-4 text-emerald-400" />
                  <span>Alternative Pathways</span>
                </h3>
                <ul className="space-y-2.5 text-xs text-gray-300 font-sans">
                  {(selectedRole.alternativePathways || [
                    "Self-taught projects & public portfolio development",
                    "Open-source community contributions and bootcamps",
                    "Apprenticeships, internships, and lateral domain transitions"
                  ]).map((ap, idx) => (
                    <li key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-black/30 border border-white/5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ap}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* 6: Example Projects */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400" />
                <span>Example Portfolio Projects</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(selectedRole.exampleProjects || [
                  {
                    title: "Domain Prototype Project",
                    description: "Develop a working open-source deliverable or research paper.",
                    deliverable: "GitHub Repository & Technical Documentation"
                  }
                ]).map((proj, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-black/40 border border-cyan-500/20 space-y-2">
                    <h4 className="text-xs font-bold text-white font-syne flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />
                      <span>{proj.title}</span>
                    </h4>
                    <p className="text-xs text-gray-300 font-sans">{proj.description}</p>
                    <div className="pt-2 border-t border-white/5 text-[11px] text-amber-300 font-mono">
                      <strong>Deliverable:</strong> {proj.deliverable}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 7 & 8: Relevant Opportunities & People to Learn From */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Relevant opportunities */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-amber-400" />
                  <span>Relevant Opportunities</span>
                </h3>
                <div className="space-y-2 font-mono text-xs">
                  {selectedRole.relevantOpportunities.map((opp, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-black/30 border border-amber-500/20 text-gray-200 flex items-center justify-between">
                      <span className="font-bold">{opp}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                  ))}
                </div>
              </div>

              {/* People to learn from */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <h3 className="text-xs font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-2">
                  <Users className="w-4 h-4 text-indigo-400" />
                  <span>People & Leaders to Learn From</span>
                </h3>
                <div className="space-y-3 font-sans text-xs">
                  {(selectedRole.peopleToLearnFrom || [
                    { name: "Industry Leaders", title: "Thought Leader", organization: "Global Community", note: "Follow key authors and researchers in this domain." }
                  ]).map((person, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-black/30 border border-indigo-500/20 space-y-1">
                      <div className="flex items-center justify-between font-bold text-white">
                        <span>{person.name}</span>
                        <span className="text-[10px] text-indigo-300 font-mono">{person.organization}</span>
                      </div>
                      <p className="text-[11px] text-gray-300">{person.note}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* 9: Suggested Next Steps */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-950/50 via-indigo-950/30 to-black/60 border border-purple-500/30 space-y-4">
              <h3 className="text-xs font-bold text-purple-300 uppercase tracking-wider flex items-center gap-2">
                <Rocket className="w-4 h-4 text-purple-400" />
                <span>Suggested Actionable Next Steps</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(selectedRole.suggestedNextSteps || [
                  { stepNumber: 1, title: "Learn Fundamentals", action: "Complete foundational study modules." },
                  { stepNumber: 2, title: "Build Project", action: "Develop a public project." },
                  { stepNumber: 3, title: "Connect with Mentors", action: "Engage with industry leaders." }
                ]).map((step, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-black/40 border border-purple-500/20 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono font-bold text-[10px]">
                        STEP 0{step.stepNumber}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-white font-syne">{step.title}</h4>
                    <p className="text-xs text-gray-300 font-sans">{step.action}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Prominent "Build Your Path" CTA Footer Banner */}
            <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-black border border-purple-400/50 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider">
                  Ready to explore this possibility?
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white font-syne">
                  Build Your Path in {selectedRole.title}
                </h3>
                <p className="text-xs text-gray-300 font-sans">
                  Set this career goal on your AURA Journey, generate a step-by-step roadmap, or connect with verified mentors.
                </p>
              </div>

              <button
                onClick={() => setShowBuildPathModal(true)}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-purple-500 hover:brightness-110 text-black font-extrabold text-xs uppercase tracking-wider shadow-xl flex items-center gap-2 shrink-0 transition-all hover:scale-105"
              >
                <Rocket className="w-5 h-5 text-black" />
                <span>Build Your Path Now</span>
              </button>
            </div>

          </div>

        </div>
      )}

      {/* BUILD YOUR PATH MODAL */}
      {showBuildPathModal && selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="max-w-xl w-full my-8 p-6 sm:p-8 rounded-3xl bg-[#130E29] border border-purple-500/50 space-y-6 relative shadow-2xl font-mono">
            
            <button
              onClick={() => setShowBuildPathModal(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold uppercase">
                <Rocket className="w-4 h-4 text-purple-400" />
                <span>Build Your Path • Career Goal Setup</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-syne">
                Path Blueprint for "{selectedRole.title}"
              </h2>
              <p className="text-xs text-gray-300 font-sans">
                You are adding this pathway to your flexible exploration goal stack. You can explore multiple careers simultaneously on AURA.
              </p>
            </div>

            {/* Quick Options */}
            <div className="space-y-3 font-sans">
              <div 
                onClick={() => {
                  handleGenerateRoadmap(selectedRole.title);
                  setShowBuildPathModal(false);
                }}
                className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-purple-500/30 cursor-pointer space-y-1 transition-all"
              >
                <div className="flex items-center justify-between text-xs font-mono font-bold text-purple-300">
                  <span className="flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>Option 1: Synthesize Gemini 3.6 AI Step-by-Step Roadmap</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-purple-400" />
                </div>
                <p className="text-xs text-gray-300">
                  Generate a customized milestone sequence based on your current AURA Passport verified skills.
                </p>
              </div>

              <div 
                onClick={() => {
                  toggleSaveCareer(selectedRole);
                  showToast(`Added "${selectedRole.title}" as active target goal on My Journey tab!`);
                  setShowBuildPathModal(false);
                }}
                className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-cyan-500/30 cursor-pointer space-y-1 transition-all"
              >
                <div className="flex items-center justify-between text-xs font-mono font-bold text-cyan-300">
                  <span className="flex items-center gap-1.5">
                    <Target className="w-4 h-4 text-cyan-400" />
                    <span>Option 2: Add to AURA Journey Goal Tracker</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-cyan-400" />
                </div>
                <p className="text-xs text-gray-300">
                  Track skill dependencies, recommended opportunities, and milestone deadlines on your main Journey tab.
                </p>
              </div>
            </div>

            {/* Close */}
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowBuildPathModal(false)}
                className="px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MULTI-CAREER COMPARISON MODAL */}
      {showComparisonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="max-w-5xl w-full my-8 p-6 sm:p-8 rounded-3xl bg-[#130E29] border border-cyan-500/50 space-y-6 relative shadow-2xl font-mono">
            
            <button
              onClick={() => setShowComparisonModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 text-xs font-bold uppercase">
                <GitFork className="w-4 h-4 text-cyan-400" />
                <span>Multi-Career Exploration & Side-by-Side Comparison</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-syne">
                Compare {savedCareers.length} Saved Career Pathways
              </h2>
              <p className="text-xs text-gray-300 font-sans">
                AURA encourages students to explore multiple fields without locking themselves into one narrow path. Compare skills, salary ranges, and example projects side-by-side.
              </p>
            </div>

            {/* Comparison Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-x-auto">
              {savedCareers.map((sc) => (
                <div key={sc.id} className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">
                      {sc.category}
                    </span>
                    <h3 className="text-base font-bold text-white font-syne">{sc.title}</h3>
                    <div className="text-xs font-bold text-amber-300">{sc.salaryRange}</div>
                    <div className="text-[11px] text-emerald-400 font-bold">{sc.growthRate}</div>
                  </div>

                  <div className="space-y-1 text-xs">
                    <strong className="text-purple-300 uppercase text-[10px]">Required Skills:</strong>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {sc.requiredSkills.map((sk, sIdx) => (
                        <span key={sIdx} className="px-2 py-0.5 rounded bg-white/5 text-gray-300 text-[10px]">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1 text-xs font-sans">
                    <strong className="text-cyan-300 uppercase font-mono text-[10px]">Example Project:</strong>
                    <p className="text-gray-300 text-[11px]">
                      {sc.exampleProjects[0]?.title || sc.description}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setSelectedRole(sc);
                      setShowComparisonModal(false);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs"
                  >
                    Select Full Detail Page
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setShowComparisonModal(false)}
                className="px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs"
              >
                Close Comparison View
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
