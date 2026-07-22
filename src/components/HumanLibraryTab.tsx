import React, { useState } from 'react';
import { Mentor, PassportData, HumanCategory } from '../types';
import { 
  BookOpen, 
  Search, 
  Star, 
  Calendar, 
  Clock, 
  Zap, 
  ShieldCheck, 
  CheckCircle2, 
  MessageSquare,
  Sparkles,
  AlertTriangle,
  EyeOff,
  Filter,
  User,
  GraduationCap,
  Briefcase,
  Lightbulb,
  AlertCircle,
  HelpCircle,
  Heart,
  Share2,
  X,
  Compass,
  Lock,
  ChevronRight,
  Bookmark,
  Award,
  Layers,
  FileText,
  Building,
  Check
} from 'lucide-react';

interface HumanLibraryTabProps {
  mentors: Mentor[];
  passport: PassportData;
}

const ALL_CATEGORIES: (HumanCategory | 'All')[] = [
  'All',
  'Students',
  'Alumni',
  'Teachers',
  'Professors',
  'Researchers',
  'Scientists',
  'Engineers',
  'Doctors',
  'Lawyers',
  'Economists',
  'Management Professionals',
  'Entrepreneurs',
  'Designers',
  'Industry Experts'
];

export const HumanLibraryTab: React.FC<HumanLibraryTabProps> = ({ mentors, passport }) => {
  // Discovery & Filtering States
  const [selectedCategory, setSelectedCategory] = useState<HumanCategory | 'All'>('All');
  const [search, setSearch] = useState('');
  const [selectedSkillTag, setSelectedSkillTag] = useState<string>('All');
  const [selectedEducationFilter, setSelectedEducationFilter] = useState<string>('All');
  const [selectedExperienceFilter, setSelectedExperienceFilter] = useState<string>('All');
  const [selectedInterestFilter, setSelectedInterestFilter] = useState<string>('All');
  
  // Modals & Safety States
  const [selectedProfile, setSelectedProfile] = useState<Mentor | null>(null);
  const [bookingMentor, setBookingMentor] = useState<Mentor | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [askingMentor, setAskingMentor] = useState<Mentor | null>(null);
  const [questionText, setQuestionText] = useState('');
  const [selectedTopicForQuestion, setSelectedTopicForQuestion] = useState('');
  const [questionSent, setQuestionSent] = useState(false);

  // Safety & Privacy Controls
  const [safeModeActive, setSafeModeActive] = useState<boolean>(true);
  const [blockedMentorIds, setBlockedMentorIds] = useState<string[]>([]);
  const [reportingMentor, setReportingMentor] = useState<Mentor | null>(null);
  const [reportReason, setReportReason] = useState<string>('Inappropriate Conduct');
  const [reportDetails, setReportDetails] = useState<string>('');
  const [reportSuccess, setReportSuccess] = useState<boolean>(false);
  const [showSafetyGuide, setShowSafetyGuide] = useState<boolean>(false);
  const [savedProfileIds, setSavedProfileIds] = useState<string[]>([]);

  // Derived lists for filters
  const allSkillTags = Array.from(
    new Set(mentors.flatMap(m => m.expertiseTags || []))
  ).slice(0, 10);

  const allEducations = Array.from(
    new Set(mentors.map(m => {
      if (m.education?.includes('MIT')) return 'MIT';
      if (m.education?.includes('Stanford')) return 'Stanford';
      if (m.education?.includes('Oxford')) return 'Oxford';
      if (m.education?.includes('Harvard')) return 'Harvard';
      if (m.education?.includes('Berkeley')) return 'UC Berkeley';
      if (m.education?.includes('ETH')) return 'ETH Zurich';
      if (m.education?.includes('LSE')) return 'LSE';
      if (m.education?.includes('Hopkins')) return 'Johns Hopkins';
      if (m.education?.includes('RISD')) return 'RISD';
      return 'Global Universities';
    }))
  );

  const allInterests = Array.from(
    new Set(mentors.flatMap(m => m.interests || []))
  ).slice(0, 8);

  // Filtering Logic across all 7 discovery dimensions
  const filteredMentors = mentors.filter(m => {
    // Hide blocked profiles
    if (blockedMentorIds.includes(m.id)) return false;

    // Category filter
    if (selectedCategory !== 'All' && m.category !== selectedCategory) return false;

    // Skill Tag filter
    if (selectedSkillTag !== 'All' && !(m.expertiseTags || []).includes(selectedSkillTag)) return false;

    // Education filter
    if (selectedEducationFilter !== 'All') {
      if (!m.education?.toLowerCase().includes(selectedEducationFilter.toLowerCase())) return false;
    }

    // Experience filter
    if (selectedExperienceFilter !== 'All') {
      if (!m.experienceLevel?.toLowerCase().includes(selectedExperienceFilter.toLowerCase())) return false;
    }

    // Interest filter
    if (selectedInterestFilter !== 'All') {
      if (!(m.interests || []).includes(selectedInterestFilter)) return false;
    }

    // Free text search matching all profile fields
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = m.name?.toLowerCase().includes(q);
      const matchTitle = m.title?.toLowerCase().includes(q);
      const matchOrg = m.organization?.toLowerCase().includes(q);
      const matchBio = m.bio?.toLowerCase().includes(q);
      const matchCareer = m.careerField?.toLowerCase().includes(q);
      const matchEdu = m.education?.toLowerCase().includes(q);
      const matchResearch = m.researchFocus?.toLowerCase().includes(q);
      const matchStudied = m.whatIStudied?.toLowerCase().includes(q);
      const matchDoNow = m.whatIDoNow?.toLowerCase().includes(q);
      const matchWish = m.whatIWishIKnewEarlier?.toLowerCase().includes(q);
      const matchRecommend = m.whatIRecommendToStudents?.toLowerCase().includes(q);
      const matchMistakes = m.mistakesIMade?.toLowerCase().includes(q);
      const matchTopics = (m.topicsICanHelpWith || []).some(t => t.toLowerCase().includes(q));
      const matchProjects = (m.keyProjects || []).some(p => p.toLowerCase().includes(q));

      if (!(matchName || matchTitle || matchOrg || matchBio || matchCareer || matchEdu || matchResearch || matchStudied || matchDoNow || matchWish || matchRecommend || matchMistakes || matchTopics || matchProjects)) {
        return false;
      }
    }

    return true;
  });

  const toggleSaveProfile = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedProfileIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleBlockProfile = (id: string, name: string) => {
    if (confirm(`Mute and block ${name} from your Human Library view? You can unblock anytime.`)) {
      setBlockedMentorIds(prev => [...prev, id]);
      if (selectedProfile?.id === id) setSelectedProfile(null);
    }
  };

  const handleConfirmBooking = () => {
    if (!selectedSlot || !bookingMentor) return;
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setBookingMentor(null);
      setSelectedSlot('');
      alert(`1:1 Guidance Session requested with ${bookingMentor.name}! A calendar invitation and moderated chat room link have been generated.`);
    }, 1200);
  };

  const handleSendQuestion = () => {
    if (!questionText.trim() || !askingMentor) return;
    setQuestionSent(true);
    setTimeout(() => {
      setQuestionSent(false);
      setAskingMentor(null);
      setQuestionText('');
      setSelectedTopicForQuestion('');
      alert(`Your guidance question was sent securely to ${askingMentor.name}. Answers are monitored under AURA's Safe Student Communication mode.`);
    }, 1200);
  };

  const handleSubmitReport = () => {
    if (!reportingMentor) return;
    setReportSuccess(true);
    setTimeout(() => {
      setReportSuccess(false);
      setBlockedMentorIds(prev => [...prev, reportingMentor.id]);
      setReportingMentor(null);
      setReportDetails('');
      alert(`Report submitted for ${reportingMentor.name}. Profile has been muted from your feed while our safety team reviews the report.`);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      
      {/* Title Header - Anti-LinkedIn Human Focus */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-8 rounded-3xl bg-gradient-to-r from-[#170E28] via-[#221038] to-[#110A1F] border border-purple-500/30 relative overflow-hidden shadow-2xl">
        <div className="space-y-3 relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/40 text-purple-200 text-[11px] font-mono uppercase tracking-widest font-bold">
              <BookOpen className="w-3.5 h-3.5 text-purple-400" />
              AURA'S HUMAN LIBRARY
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              NO VANITY METRICS • HONEST GUIDANCE
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase font-syne">
            PEOPLE WHO WALKED THE PATH
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Borrow a human story. Explore honest failures, retrospective wisdom, and real career footprints from verified students, scientists, engineers, doctors, and leaders — designed for genuine learning, not corporate posturing.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              onClick={() => setShowSafetyGuide(true)}
              className="inline-flex items-center gap-1.5 text-xs text-purple-300 hover:text-purple-100 underline decoration-purple-500/50 underline-offset-4 font-mono transition-colors"
            >
              <Lock className="w-3.5 h-3.5 text-purple-400" />
              Student Safety & Privacy Protocols →
            </button>
          </div>
        </div>

        {/* Right Balance & Safety Mode Widget */}
        <div className="space-y-3 relative z-10 shrink-0">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1.5 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-[10px] text-gray-400 font-mono uppercase block">IMPACT BALANCE</span>
              <span className="text-[10px] text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-full font-mono">1:1 Credit</span>
            </div>
            <div className="flex items-center gap-2 text-amber-400 font-bold font-mono text-2xl">
              <Zap className="w-6 h-6 text-amber-400 fill-amber-400" />
              <span>{passport.impactPoints.toLocaleString()} PTS</span>
            </div>
          </div>

          {/* Safe Mode Toggle */}
          <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <div className="flex flex-col">
                <span className="text-[11px] font-bold text-white leading-tight">Safe Student Mode</span>
                <span className="text-[9px] text-emerald-300 font-mono">Moderated Messaging</span>
              </div>
            </div>
            <button
              onClick={() => setSafeModeActive(!safeModeActive)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                safeModeActive ? 'bg-emerald-500' : 'bg-gray-600'
              }`}
            >
              <span className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                safeModeActive ? 'translate-x-4' : 'translate-x-0'
              }`} />
            </button>
          </div>
        </div>
      </div>

      {/* 14 Category Tabs Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono uppercase text-gray-400">
          <span className="flex items-center gap-1.5 font-bold text-white">
            <Layers className="w-4 h-4 text-purple-400" />
            Discover By Category (14 Roles)
          </span>
          <span className="text-purple-300">Showing {filteredMentors.length} Profiles</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {ALL_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 font-bold border border-purple-400/50'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Multi-Dimensional Discovery Bar */}
      <div className="p-5 rounded-3xl bg-[#140E24] border border-white/10 space-y-4 shadow-xl">
        
        {/* Main Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by career, skills, education, research, projects, or what they wish they knew earlier..."
            className="w-full pl-11 pr-24 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none focus:border-purple-500 transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white bg-white/10 px-2 py-1 rounded-lg"
            >
              Clear
            </button>
          )}
        </div>

        {/* 6 Discovery Dimensions Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          
          {/* Dimension: Skills */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-gray-400 uppercase font-bold block">
              Skill & Topic
            </label>
            <select
              value={selectedSkillTag}
              onChange={(e) => setSelectedSkillTag(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              <option value="All" className="bg-[#140E24] text-white">All Skills & Topics</option>
              {allSkillTags.map(tag => (
                <option key={tag} value={tag} className="bg-[#140E24] text-white">{tag}</option>
              ))}
            </select>
          </div>

          {/* Dimension: Education */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-gray-400 uppercase font-bold block">
              Education & University
            </label>
            <select
              value={selectedEducationFilter}
              onChange={(e) => setSelectedEducationFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              <option value="All" className="bg-[#140E24] text-white">All Universities</option>
              {allEducations.map(edu => (
                <option key={edu} value={edu} className="bg-[#140E24] text-white">{edu}</option>
              ))}
            </select>
          </div>

          {/* Dimension: Experience Level */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-gray-400 uppercase font-bold block">
              Experience Level
            </label>
            <select
              value={selectedExperienceFilter}
              onChange={(e) => setSelectedExperienceFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              <option value="All" className="bg-[#140E24] text-white">All Stages</option>
              <option value="Undergrad" className="bg-[#140E24] text-white">Undergraduate</option>
              <option value="Early Career" className="bg-[#140E24] text-white">Early Career (1-3 yrs)</option>
              <option value="Mid-Career" className="bg-[#140E24] text-white">Mid-Career (4-9 yrs)</option>
              <option value="Senior" className="bg-[#140E24] text-white">Senior / Lead (10+ yrs)</option>
            </select>
          </div>

          {/* Dimension: Cause / Interest */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-gray-400 uppercase font-bold block">
              Passion & Cause Interest
            </label>
            <select
              value={selectedInterestFilter}
              onChange={(e) => setSelectedInterestFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-purple-500"
            >
              <option value="All" className="bg-[#140E24] text-white">All Causes & Interests</option>
              {allInterests.map(interest => (
                <option key={interest} value={interest} className="bg-[#140E24] text-white">{interest}</option>
              ))}
            </select>
          </div>

        </div>

      </div>

      {/* Human Library Catalog Grid */}
      {filteredMentors.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-[#140E24] border border-white/10 space-y-4">
          <BookOpen className="w-12 h-12 text-purple-400/50 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Profiles Found</h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Try adjusting your category tabs or clearing filter selections to view more human stories in the library.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSelectedSkillTag('All');
              setSelectedEducationFilter('All');
              setSelectedExperienceFilter('All');
              setSelectedInterestFilter('All');
              setSearch('');
            }}
            className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs hover:bg-purple-500 transition-all"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMentors.map((m) => {
            const isSaved = savedProfileIds.includes(m.id);
            return (
              <div
                key={m.id}
                className="p-6 rounded-3xl bg-[#130D22] hover:bg-[#1A122E] border border-white/10 hover:border-purple-500/40 transition-all flex flex-col justify-between space-y-5 relative group shadow-lg"
              >
                {/* Header & Badges */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img 
                        src={m.avatarUrl} 
                        alt={m.name} 
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-purple-400/50 group-hover:border-purple-400 transition-colors shrink-0" 
                      />
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h3 className="text-base font-bold text-white">{m.name}</h3>
                          {m.verifiedIdentity && (
                            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" title="AURA Verified Identity" />
                          )}
                        </div>
                        <span className="inline-block px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 text-[10px] font-mono font-semibold my-1">
                          {m.category}
                        </span>
                        <p className="text-xs text-gray-300 font-medium leading-tight">{m.title}</p>
                        <p className="text-[11px] text-gray-400">{m.organization}</p>
                      </div>
                    </div>

                    <button
                      onClick={(e) => toggleSaveProfile(m.id, e)}
                      className={`p-2 rounded-xl transition-colors ${
                        isSaved ? 'text-amber-400 bg-amber-400/10' : 'text-gray-400 hover:text-white bg-white/5'
                      }`}
                      title={isSaved ? "Saved to your list" : "Save Profile"}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400' : ''}`} />
                    </button>
                  </div>

                  {/* Education & Career line */}
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 text-[11px] space-y-1">
                    <div className="flex items-center gap-1.5 text-purple-300 font-mono">
                      <GraduationCap className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span className="truncate">{m.education}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-300">
                      <Briefcase className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span className="truncate">{m.careerField}</span>
                    </div>
                  </div>

                  {/* Anti-LinkedIn "Retrospective Wisdom Preview" */}
                  <div className="p-3 rounded-2xl bg-purple-950/30 border border-purple-500/20 space-y-1">
                    <span className="text-[9px] text-purple-300 font-mono uppercase font-bold block flex items-center gap-1">
                      <Lightbulb className="w-3 h-3 text-amber-400" />
                      WHAT I WISH I KNEW EARLIER
                    </span>
                    <p className="text-xs text-gray-200 line-clamp-3 italic leading-relaxed">
                      "{m.whatIWishIKnewEarlier}"
                    </p>
                  </div>

                  {/* Topics I can help with badges */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-gray-400 font-mono uppercase font-bold block">
                      TOPICS I CAN HELP WITH
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(m.topicsICanHelpWith || []).slice(0, 3).map((topic, tIdx) => (
                        <span 
                          key={tIdx} 
                          className="px-2 py-0.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] font-mono"
                        >
                          ✓ {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions: Open Full Book vs Book 1:1 */}
                <div className="pt-4 border-t border-white/5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1 font-mono text-gray-400 text-[11px]">
                      <Heart className="w-3.5 h-3.5 text-pink-400 fill-pink-400/20" />
                      <span>{m.studentsGuidedCount || m.payItForwardCount} Students Guided</span>
                    </div>
                    <div className="flex items-center gap-1 font-mono font-bold text-amber-400">
                      <Zap className="w-3.5 h-3.5 fill-amber-400" />
                      <span>{m.hourlyPoints} Pts</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedProfile(m)}
                      className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 border border-white/10"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-purple-300" />
                      <span>Read Profile</span>
                    </button>

                    <button
                      onClick={() => {
                        setBookingMentor(m);
                        setSelectedSlot(m.availableSlots[0] || '');
                      }}
                      className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-md shadow-purple-600/20"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>1:1 Session</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* FULL "HUMAN BOOK" PROFILE MODAL */}
      {selectedProfile && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="max-w-3xl w-full my-8 p-6 sm:p-8 rounded-3xl bg-[#140E26] border border-purple-500/40 space-y-6 relative shadow-2xl text-left max-h-[90vh] overflow-y-auto no-scrollbar">
            
            {/* Top Close & Safety Controls */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-mono text-xs font-bold uppercase">
                  AURA HUMAN PROFILE • {selectedProfile.category}
                </span>
                {selectedProfile.verifiedIdentity && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                    Verified Identity
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setReportingMentor(selectedProfile)}
                  className="px-2.5 py-1 rounded-lg bg-red-500/10 text-red-300 hover:bg-red-500/20 border border-red-500/30 text-xs font-mono transition-colors flex items-center gap-1"
                  title="Report Profile"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Report</span>
                </button>

                <button
                  onClick={() => handleBlockProfile(selectedProfile.id, selectedProfile.name)}
                  className="px-2.5 py-1 rounded-lg bg-white/5 text-gray-400 hover:text-white text-xs font-mono transition-colors flex items-center gap-1"
                  title="Mute Profile"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Mute</span>
                </button>

                <button
                  onClick={() => setSelectedProfile(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm font-bold"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Profile Overview Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <img 
                src={selectedProfile.avatarUrl} 
                alt={selectedProfile.name} 
                className="w-20 h-20 rounded-3xl object-cover border-2 border-purple-400 shrink-0" 
              />
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-white">{selectedProfile.name}</h2>
                <p className="text-sm text-purple-300 font-medium">{selectedProfile.title}</p>
                <p className="text-xs text-gray-400">{selectedProfile.organization} • {selectedProfile.location}</p>
                
                <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono text-gray-300">
                  <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10">🎓 {selectedProfile.education}</span>
                  <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10">💼 {selectedProfile.experienceLevel}</span>
                </div>
              </div>
            </div>

            {/* Bio summary */}
            <p className="text-xs text-gray-300 leading-relaxed italic p-4 rounded-2xl bg-white/5 border border-white/5">
              "{selectedProfile.bio}"
            </p>

            {/* MANDATORY 6 CORE HUMAN REFLECTION SECTIONS */}
            <div className="space-y-4">
              
              {/* Section 1: What I Studied */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-purple-300 uppercase">
                  <GraduationCap className="w-4 h-4 text-purple-400" />
                  <span>1. WHAT I STUDIED</span>
                </div>
                <p className="text-xs text-gray-200 leading-relaxed">
                  {selectedProfile.whatIStudied}
                </p>
              </div>

              {/* Section 2: What I Do Now */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-cyan-300 uppercase">
                  <Briefcase className="w-4 h-4 text-cyan-400" />
                  <span>2. WHAT I DO NOW</span>
                </div>
                <p className="text-xs text-gray-200 leading-relaxed">
                  {selectedProfile.whatIDoNow}
                </p>
              </div>

              {/* Section 3: What I Wish I Knew Earlier */}
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300 uppercase">
                  <Lightbulb className="w-4 h-4 text-amber-400" />
                  <span>3. WHAT I WISH I KNEW EARLIER</span>
                </div>
                <p className="text-xs text-amber-100 leading-relaxed">
                  {selectedProfile.whatIWishIKnewEarlier}
                </p>
              </div>

              {/* Section 4: What I Recommend to Students */}
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-300 uppercase">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>4. WHAT I RECOMMEND TO STUDENTS</span>
                </div>
                <p className="text-xs text-emerald-100 leading-relaxed">
                  {selectedProfile.whatIRecommendToStudents}
                </p>
              </div>

              {/* Section 5: Mistakes I Made (Honest Failure Log) */}
              <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-rose-300 uppercase">
                  <AlertCircle className="w-4 h-4 text-rose-400" />
                  <span>5. MISTAKES I MADE (FAILURE LOG)</span>
                </div>
                <p className="text-xs text-rose-100 leading-relaxed">
                  {selectedProfile.mistakesIMade}
                </p>
              </div>

              {/* Section 6: Topics I Can Help With */}
              <div className="p-4 rounded-2xl bg-purple-500/10 border border-purple-500/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-purple-300 uppercase">
                  <HelpCircle className="w-4 h-4 text-purple-400" />
                  <span>6. TOPICS I CAN HELP WITH</span>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  {(selectedProfile.topicsICanHelpWith || []).map((topic, tIdx) => (
                    <button
                      key={tIdx}
                      onClick={() => {
                        setSelectedTopicForQuestion(topic);
                        setAskingMentor(selectedProfile);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-purple-600/30 hover:bg-purple-600/50 border border-purple-400/40 text-purple-200 text-xs font-mono transition-all flex items-center gap-1.5"
                    >
                      <span>{topic}</span>
                      <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Research & Projects Footprint */}
            {(selectedProfile.researchFocus || (selectedProfile.keyProjects && selectedProfile.keyProjects.length > 0)) && (
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <span className="text-[10px] text-gray-400 font-mono uppercase font-bold block">
                  RESEARCH & KEY PROJECTS
                </span>
                {selectedProfile.researchFocus && (
                  <p className="text-xs text-gray-300">
                    <strong className="text-white">Research Focus:</strong> {selectedProfile.researchFocus}
                  </p>
                )}
                {selectedProfile.keyProjects && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedProfile.keyProjects.map((p, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-white/10 text-gray-200 text-[11px] font-mono">
                        ⚙ {p}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Bottom Action Footer */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={() => setAskingMentor(selectedProfile)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 border border-white/10"
              >
                <MessageSquare className="w-4 h-4 text-purple-300" />
                <span>Ask a Guidance Question</span>
              </button>

              <button
                onClick={() => {
                  setBookingMentor(selectedProfile);
                  setSelectedSlot(selectedProfile.availableSlots[0] || '');
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
              >
                <Calendar className="w-4 h-4" />
                <span>Borrow This Human (1:1 Session)</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 1:1 BOOKING SESSION MODAL */}
      {bookingMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-3xl bg-[#140E26] border border-purple-500/40 space-y-6 relative shadow-2xl text-left">
            <button
              onClick={() => setBookingMentor(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="flex items-center gap-3">
              <img src={bookingMentor.avatarUrl} alt={bookingMentor.name} className="w-12 h-12 rounded-2xl object-cover border-2 border-purple-400 shrink-0" />
              <div>
                <h3 className="text-lg font-bold text-white">{bookingMentor.name}</h3>
                <p className="text-xs text-purple-300">{bookingMentor.title}</p>
                <span className="text-[10px] text-gray-400 font-mono">{bookingMentor.organization}</span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-300 uppercase font-bold block">
                Select Available Office Hour Slot
              </label>
              <div className="space-y-2">
                {bookingMentor.availableSlots.map((slot, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedSlot(slot)}
                    className={`w-full p-3 rounded-2xl text-xs font-semibold text-left transition-all flex items-center justify-between border ${
                      selectedSlot === slot
                        ? 'bg-purple-600/30 border-purple-500 text-white font-bold'
                        : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
                    }`}
                  >
                    <span>{slot}</span>
                    <Clock className="w-3.5 h-3.5 text-purple-400" />
                  </button>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
              <span className="text-gray-400 font-mono">1:1 Session Redemption:</span>
              <span className="font-mono font-bold text-amber-400">{bookingMentor.hourlyPoints} AURA Points</span>
            </div>

            <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-[11px] text-emerald-200 font-mono flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Session room is created under AURA Safe Student Communication protocols.</span>
            </div>

            <button
              onClick={handleConfirmBooking}
              disabled={bookingSuccess || !selectedSlot}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs hover:brightness-110 transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
            >
              {bookingSuccess ? "Confirming Session..." : "Confirm & Book 1:1 Session"}
            </button>
          </div>
        </div>
      )}

      {/* ASK GUIDANCE QUESTION MODAL */}
      {askingMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-3xl bg-[#140E26] border border-purple-500/40 space-y-5 relative shadow-2xl text-left">
            <button
              onClick={() => setAskingMentor(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white">Ask {askingMentor.name}</h3>
              <p className="text-xs text-purple-300">Ask for advice on decisions, research paths, or failures to avoid.</p>
            </div>

            {selectedTopicForQuestion && (
              <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs text-purple-200 font-mono">
                Topic Focus: <strong>{selectedTopicForQuestion}</strong>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-300 uppercase font-bold block">
                Your Question
              </label>
              <textarea
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                rows={4}
                placeholder="E.g., I'm stuck deciding between a master's program and taking a gap year for research. How did you decide when you were in my shoes?"
                className="w-full p-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <button
              onClick={handleSendQuestion}
              disabled={questionSent || !questionText.trim()}
              className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30 disabled:opacity-50"
            >
              {questionSent ? "Sending Question..." : "Send Guidance Question"}
            </button>
          </div>
        </div>
      )}

      {/* REPORT PROFILE MODAL */}
      {reportingMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-3xl bg-[#1A0C16] border border-red-500/40 space-y-5 relative shadow-2xl text-left">
            <button
              onClick={() => setReportingMentor(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-500/20 text-red-300 text-[10px] font-mono font-bold">
                <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                STUDENT SAFETY REPORT
              </div>
              <h3 className="text-lg font-bold text-white">Report Profile for {reportingMentor.name}</h3>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-300 uppercase font-bold block">
                Select Concern Category
              </label>
              <select
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="w-full p-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-red-500"
              >
                <option value="Inappropriate Conduct" className="bg-[#1A0C16] text-white">Inappropriate Conduct or Language</option>
                <option value="Unsolicited Commercial Pitch" className="bg-[#1A0C16] text-white">Unsolicited Commercial Pitch or Spam</option>
                <option value="Misleading Information" className="bg-[#1A0C16] text-white">Misleading Credentials or Background</option>
                <option value="Boundary Concern" className="bg-[#1A0C16] text-white">Boundary / Contact Protocol Violation</option>
                <option value="Other" className="bg-[#1A0C16] text-white">Other Safety Concern</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-300 uppercase font-bold block">
                Details (Optional)
              </label>
              <textarea
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                rows={3}
                placeholder="Describe what occurred. Reports are strictly confidential."
                className="w-full p-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-red-500"
              />
            </div>

            <button
              onClick={handleSubmitReport}
              disabled={reportSuccess}
              className="w-full py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-600/30"
            >
              {reportSuccess ? "Submitting Report..." : "Submit Confidential Report & Mute Profile"}
            </button>
          </div>
        </div>
      )}

      {/* STUDENT SAFETY GUIDELINES MODAL */}
      {showSafetyGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="max-w-xl w-full p-6 sm:p-8 rounded-3xl bg-[#140E26] border border-purple-500/40 space-y-5 relative shadow-2xl text-left max-h-[85vh] overflow-y-auto no-scrollbar">
            <button
              onClick={() => setShowSafetyGuide(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase">
              <ShieldCheck className="w-5 h-5" />
              <span>AURA Student Safety & Protection Framework</span>
            </div>

            <h3 className="text-xl font-bold text-white">Safe Mentorship & Privacy Rules</h3>

            <div className="space-y-3 text-xs text-gray-300 leading-relaxed">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <strong className="text-white block font-mono">1. Moderated Communication Channel</strong>
                <p>All guidance questions and 1:1 sessions take place within AURA's secure platform. Never share personal home addresses, financial credentials, or private messaging accounts.</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <strong className="text-white block font-mono">2. Anti-Commercial Guarantee</strong>
                <p>AURA Human Library is strictly for non-commercial learning and mentorship. Mentors are prohibited from selling paid courses or products to students.</p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                <strong className="text-white block font-mono">3. One-Click Reporting & Instant Mute</strong>
                <p>If any profile behaves unprofessionally, click "Report Profile". The user will immediately be muted from your environment and reviewed by our safety board.</p>
              </div>
            </div>

            <button
              onClick={() => setShowSafetyGuide(false)}
              className="w-full py-3 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-all"
            >
              I Understand & Agree
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
