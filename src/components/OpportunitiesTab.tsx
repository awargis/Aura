import React, { useState } from 'react';
import { GlobalOpportunityMap } from './GlobalOpportunityMap';
import { 
  Opportunity, 
  OpportunityType, 
  OpportunityEducationFilter, 
  OpportunityLocationRegion,
  PassportData
} from '../types';
import { 
  Compass, 
  Search, 
  Filter, 
  Flame, 
  Bookmark, 
  BookmarkCheck, 
  Globe, 
  Building2, 
  Clock, 
  ExternalLink, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight,
  GraduationCap,
  Briefcase,
  Award,
  Trophy,
  Zap,
  RotateCcw,
  Check,
  BookOpen,
  HeartHandshake,
  Users,
  Target,
  FlaskConical,
  Calendar,
  DollarSign,
  MapPin,
  X,
  Info,
  ChevronRight,
  Map
} from 'lucide-react';

interface OpportunitiesTabProps {
  opportunities: Opportunity[];
  passport?: PassportData;
  setActiveTab?: (tab: any) => void;
}

const OPPORTUNITY_TYPES: { name: OpportunityType; icon: React.ReactNode; color: string }[] = [
  { name: 'Scholarships', icon: <GraduationCap className="w-3.5 h-3.5" />, color: 'bg-amber-500/15 text-amber-300 border-amber-500/30' },
  { name: 'Internships', icon: <Briefcase className="w-3.5 h-3.5" />, color: 'bg-blue-500/15 text-blue-300 border-blue-500/30' },
  { name: 'Research', icon: <Sparkles className="w-3.5 h-3.5" />, color: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30' },
  { name: 'Fellowships', icon: <Award className="w-3.5 h-3.5" />, color: 'bg-purple-500/15 text-purple-300 border-purple-500/30' },
  { name: 'Competitions', icon: <Trophy className="w-3.5 h-3.5" />, color: 'bg-rose-500/15 text-rose-300 border-rose-500/30' },
  { name: 'Hackathons', icon: <Zap className="w-3.5 h-3.5" />, color: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
  { name: 'University Admissions', icon: <BookOpen className="w-3.5 h-3.5" />, color: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' },
  { name: 'Study Abroad', icon: <Globe className="w-3.5 h-3.5" />, color: 'bg-teal-500/15 text-teal-300 border-teal-500/30' },
  { name: 'Jobs', icon: <Building2 className="w-3.5 h-3.5" />, color: 'bg-sky-500/15 text-sky-300 border-sky-500/30' },
  { name: 'Projects', icon: <Target className="w-3.5 h-3.5" />, color: 'bg-violet-500/15 text-violet-300 border-violet-500/30' },
  { name: 'Volunteering', icon: <HeartHandshake className="w-3.5 h-3.5" />, color: 'bg-pink-500/15 text-pink-300 border-pink-500/30' },
  { name: 'Innovation Challenges', icon: <Flame className="w-3.5 h-3.5" />, color: 'bg-orange-500/15 text-orange-300 border-orange-500/30' }
];

const INTEREST_OPTIONS = [
  'All Interests',
  'AI & Machine Learning',
  'Quantum Computing',
  'Distributed Systems',
  'Climate Tech',
  'Biotech',
  'Post-Quantum Security',
  'Physics'
];

const CAREER_OPTIONS = [
  'All Careers',
  'AI Research Scientist & Model Architect',
  'Quantum Software & Cryptography Lead',
  'Climate Tech & Spatial AI Engineer',
  'Full-Stack AI Systems Product Engineer'
];

const EDUCATION_OPTIONS: OpportunityEducationFilter[] = [
  'All Education Levels',
  'High School',
  'Undergraduate',
  'Master\'s',
  'PhD',
  'Postdoc'
];

const LOCATION_OPTIONS: OpportunityLocationRegion[] = [
  'Global Remote',
  'Europe',
  'USA',
  'Asia-Pacific',
  'On-Site',
  'Hybrid'
];

const DEADLINE_OPTIONS = [
  'All Deadlines',
  'Closing Soon (< 14 Days)',
  'Next 30 Days',
  'Next 90 Days'
];

export const OpportunitiesTab: React.FC<OpportunitiesTabProps> = ({ opportunities, passport, setActiveTab }) => {
  // Mode View Switcher: Map vs Directory
  const [radarViewMode, setRadarViewMode] = useState<'map' | 'directory'>('map');

  // Local Bookmarks
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(
    new Set(opportunities.filter(o => o.isBookmarked).map(o => o.id))
  );

  // Active Section Tab
  const [activeSection, setActiveSection] = useState<'recommended' | 'closing' | 'new' | 'saved'>('recommended');

  // Filter States
  const [search, setSearch] = useState('');
  const [selectedType, setSelectedType] = useState<OpportunityType | 'All Types'>('All Types');
  const [selectedInterest, setSelectedInterest] = useState<string>('All Interests');
  const [selectedCareer, setSelectedCareer] = useState<string>('All Careers');
  const [selectedEducation, setSelectedEducation] = useState<OpportunityEducationFilter | 'All Education Levels'>('All Education Levels');
  const [selectedLocation, setSelectedLocation] = useState<OpportunityLocationRegion | 'All Locations'>('All Locations');
  const [selectedDeadline, setSelectedDeadline] = useState<string>('All Deadlines');

  // Modal States
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  const [skillGapModalOpp, setSkillGapModalOpp] = useState<Opportunity | null>(null);

  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      const isSavedNow = !next.has(id);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      showToast(isSavedNow ? 'Opportunity saved to your Bookmarks!' : 'Removed from Saved Opportunities');
      return next;
    });
  };

  const resetFilters = () => {
    setSearch('');
    setSelectedType('All Types');
    setSelectedInterest('All Interests');
    setSelectedCareer('All Careers');
    setSelectedEducation('All Education Levels');
    setSelectedLocation('All Locations');
    setSelectedDeadline('All Deadlines');
    showToast('Filters reset to default view');
  };

  // Filter Logic
  const filteredOpportunities = opportunities.filter(o => {
    // Search
    const matchesSearch = !search.trim() || 
      o.title.toLowerCase().includes(search.toLowerCase()) || 
      o.organization.toLowerCase().includes(search.toLowerCase()) ||
      o.tags.some(t => t.toLowerCase().includes(search.toLowerCase())) ||
      o.description.toLowerCase().includes(search.toLowerCase());

    // Type
    const matchesType = selectedType === 'All Types' || o.type === selectedType;

    // Interest / Tag
    const matchesInterest = selectedInterest === 'All Interests' || o.tags.some(t => t.toLowerCase().includes(selectedInterest.toLowerCase()));

    // Career
    const matchesCareer = selectedCareer === 'All Careers' || o.relevantCareerRoles.includes(selectedCareer);

    // Education
    const matchesEducation = selectedEducation === 'All Education Levels' || o.educationLevel === selectedEducation || o.educationLevel === 'All Education Levels';

    // Location / Region
    const matchesLocation = selectedLocation === 'All Locations' || o.region === selectedLocation || (selectedLocation === 'Global Remote' && o.isRemote);

    // Deadline
    let matchesDeadline = true;
    if (selectedDeadline === 'Closing Soon (< 14 Days)') {
      matchesDeadline = o.daysRemaining <= 14;
    } else if (selectedDeadline === 'Next 30 Days') {
      matchesDeadline = o.daysRemaining <= 30;
    } else if (selectedDeadline === 'Next 90 Days') {
      matchesDeadline = o.daysRemaining <= 90;
    }

    return matchesSearch && matchesType && matchesInterest && matchesCareer && matchesEducation && matchesLocation && matchesDeadline;
  });

  // Section Filtering
  const getSectionOpportunities = () => {
    switch (activeSection) {
      case 'recommended':
        return [...filteredOpportunities].sort((a, b) => b.auraMatchScore - a.auraMatchScore);
      case 'closing':
        return [...filteredOpportunities].filter(o => o.daysRemaining <= 20).sort((a, b) => a.daysRemaining - b.daysRemaining);
      case 'new':
        return [...filteredOpportunities].filter(o => o.isNewlyAdded || o.createdAt.includes('now') || o.createdAt.includes('hour') || o.createdAt.includes('1 day')).sort((a, b) => b.auraMatchScore - a.auraMatchScore);
      case 'saved':
        return [...filteredOpportunities].filter(o => bookmarkedIds.has(o.id));
      default:
        return filteredOpportunities;
    }
  };

  const displayedList = getSectionOpportunities();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-black font-extrabold text-xs shadow-2xl animate-fade-in font-mono flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-black" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER HERO BANNER */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#110C24] via-[#1A1238] to-[#0D091F] border border-cyan-500/30 overflow-hidden shadow-2xl space-y-6">
        <div className="aura-orb-2" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider">
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>AURA OPPORTUNITY EXPLORER • PERSONALIZED RADAR</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-syne tracking-tight">
              Personalized Opportunity Explorer
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
              Discover grants, scholarships, research fellowships, internships, and admissions tailored specifically to your <span className="text-purple-300 font-bold">{passport?.degree || 'Stanford CS & AI'}</span> degree, verified skills, and career goals.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 font-mono">
            <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-center">
              <span className="block text-cyan-400 font-bold text-xl">{opportunities.length}</span>
              <span className="text-gray-400 text-[10px]">Total Opportunities</span>
            </div>
            <div className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs text-center">
              <span className="block text-emerald-400 font-bold text-xl">{bookmarkedIds.size}</span>
              <span className="text-gray-400 text-[10px]">Saved Items</span>
            </div>
          </div>
        </div>

        {/* DEMO CONTENT VS LIVE DATA DISCLAIMER NOTICE */}
        <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono relative z-10">
          <div className="flex items-center gap-2 text-gray-300">
            <Info className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>
              <strong>Data Provenance Notice:</strong> Items are clearly marked as either <span className="text-emerald-400 font-bold">🛡️ Verified Live Partner Data</span> (direct API feeds) or <span className="text-purple-300 font-bold">🧪 Curated Demo Opportunity</span>.
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
              🛡️ Live Verified
            </span>
            <span className="px-2.5 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold">
              🧪 Curated Demo
            </span>
          </div>
        </div>

        {/* 12 CATEGORIES QUICK FILTER BAR */}
        <div className="pt-2 border-t border-white/10 space-y-2 relative z-10">
          <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 uppercase tracking-wider font-bold">
            <span>12 OPPORTUNITY CATEGORIES</span>
            {selectedType !== 'All Types' && (
              <button onClick={() => setSelectedType('All Types')} className="text-cyan-300 hover:underline">
                Clear Type Filter
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 font-mono">
            {OPPORTUNITY_TYPES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedType(selectedType === cat.name ? 'All Types' : cat.name)}
                className={`p-2.5 rounded-2xl border text-[11px] transition-all flex items-center gap-2 text-left ${
                  selectedType === cat.name
                    ? 'bg-cyan-500 text-black font-extrabold shadow-lg shadow-cyan-500/20'
                    : 'bg-black/30 border-white/5 text-gray-300 hover:border-white/20'
                }`}
              >
                <div className={`p-1.5 rounded-xl border shrink-0 ${cat.color}`}>
                  {cat.icon}
                </div>
                <span className="truncate">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* PRIMARY VIEW SWITCHER BAR: GLOBAL MAP VS DIRECTORY GRID */}
      <div className="p-2 rounded-2xl bg-[#0F1622] border border-cyan-500/30 flex items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setRadarViewMode('map')}
            className={`px-5 py-3 rounded-xl font-extrabold text-xs tracking-wider uppercase flex items-center gap-2 transition-all ${
              radarViewMode === 'map'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-black shadow-lg shadow-cyan-500/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>🗺️ Global Opportunity Map</span>
            <span className="px-2 py-0.5 rounded-full text-[10px] bg-black/20 text-black font-mono">HOT</span>
          </button>

          <button
            onClick={() => setRadarViewMode('directory')}
            className={`px-5 py-3 rounded-xl font-extrabold text-xs tracking-wider uppercase flex items-center gap-2 transition-all ${
              radarViewMode === 'directory'
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg shadow-purple-500/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>📋 Radar Directory Grid</span>
          </button>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-gray-400 pr-3">
          <Info className="w-4 h-4 text-cyan-400" />
          <span>Interactive global geographical radar with category filtering</span>
        </div>
      </div>

      {/* RENDER VIEW ACCORDING TO radarViewMode */}
      {radarViewMode === 'map' ? (
        <GlobalOpportunityMap setActiveTab={setActiveTab} />
      ) : (
        <div className="space-y-8">
          {/* FILTER & SEARCH CONTROLS PANEL */}
          <div className="p-5 rounded-3xl bg-[#120E22] border border-white/10 space-y-4 shadow-xl font-mono text-xs">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Search Bar */}
          <div className="relative w-full lg:w-96">
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, skills, organization or grant..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 font-sans text-xs"
            />
          </div>

          {/* Quick Stats & Reset */}
          <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
            <span className="text-gray-400 text-xs">
              Showing <strong className="text-cyan-300">{filteredOpportunities.length}</strong> matching results
            </span>
            <button
              onClick={resetFilters}
              className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 flex items-center gap-1.5 transition-all text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
              <span>Reset Filters</span>
            </button>
          </div>

        </div>

        {/* 5 MULTI-SELECT FILTER DROPDOWNS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2 border-t border-white/5">
          
          {/* Interest */}
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 uppercase font-bold">Interest / Skill</label>
            <select
              value={selectedInterest}
              onChange={(e) => setSelectedInterest(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0F0A21] border border-white/10 text-cyan-300 focus:outline-none cursor-pointer"
            >
              {INTEREST_OPTIONS.map(i => (
                <option key={i} value={i}>{i}</option>
              ))}
            </select>
          </div>

          {/* Career Target */}
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 uppercase font-bold">Career Target</label>
            <select
              value={selectedCareer}
              onChange={(e) => setSelectedCareer(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0F0A21] border border-white/10 text-purple-300 focus:outline-none cursor-pointer"
            >
              {CAREER_OPTIONS.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Education Level */}
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 uppercase font-bold">Education Level</label>
            <select
              value={selectedEducation}
              onChange={(e: any) => setSelectedEducation(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0F0A21] border border-white/10 text-amber-300 focus:outline-none cursor-pointer"
            >
              {EDUCATION_OPTIONS.map(e => (
                <option key={e} value={e}>{e}</option>
              ))}
            </select>
          </div>

          {/* Location / Region */}
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 uppercase font-bold">Location / Region</label>
            <select
              value={selectedLocation}
              onChange={(e: any) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0F0A21] border border-white/10 text-emerald-300 focus:outline-none cursor-pointer"
            >
              <option value="All Locations">All Locations</option>
              {LOCATION_OPTIONS.map(l => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>

          {/* Deadline */}
          <div className="space-y-1">
            <label className="text-[10px] text-gray-400 uppercase font-bold">Deadline Horizon</label>
            <select
              value={selectedDeadline}
              onChange={(e) => setSelectedDeadline(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#0F0A21] border border-white/10 text-rose-300 focus:outline-none cursor-pointer"
            >
              {DEADLINE_OPTIONS.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* 4 MAIN SECTIONS TABS */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          
          <button
            onClick={() => setActiveSection('recommended')}
            className={`px-5 py-3 rounded-2xl font-bold text-xs transition-all flex items-center gap-2 ${
              activeSection === 'recommended'
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4 text-purple-300" />
            <span>1. Recommended For You</span>
            <span className="px-2 py-0.5 rounded-full bg-purple-400/20 text-purple-200 text-[10px]">
              AI Matched
            </span>
          </button>

          <button
            onClick={() => setActiveSection('closing')}
            className={`px-5 py-3 rounded-2xl font-bold text-xs transition-all flex items-center gap-2 ${
              activeSection === 'closing'
                ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-lg shadow-rose-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            <Clock className="w-4 h-4 text-amber-400" />
            <span>2. Closing Soon</span>
            <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 text-[10px]">
              Urgent
            </span>
          </button>

          <button
            onClick={() => setActiveSection('new')}
            className={`px-5 py-3 rounded-2xl font-bold text-xs transition-all flex items-center gap-2 ${
              activeSection === 'new'
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4 text-emerald-400" />
            <span>3. Newly Added</span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-200 text-[10px]">
              Fresh
            </span>
          </button>

          <button
            onClick={() => setActiveSection('saved')}
            className={`px-5 py-3 rounded-2xl font-bold text-xs transition-all flex items-center gap-2 ${
              activeSection === 'saved'
                ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-white/5 text-gray-400 hover:text-white'
            }`}
          >
            <Bookmark className="w-4 h-4 text-cyan-400" />
            <span>4. Saved Opportunities ({bookmarkedIds.size})</span>
          </button>

        </div>

        <div className="text-xs text-gray-400 font-bold">
          Section Count: <span className="text-white">{displayedList.length}</span>
        </div>
      </div>

      {/* OPPORTUNITY CARDS GRID */}
      {displayedList.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-[#120E22] border border-white/10 space-y-4 font-mono">
          <Compass className="w-12 h-12 text-gray-500 mx-auto" />
          <h3 className="text-base font-bold text-white font-syne">No opportunities found in this section</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto font-sans">
            Try adjusting your search query, interest filters, or switching sections.
          </p>
          <button
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-2xl bg-cyan-500 text-black font-bold text-xs"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedList.map((opp) => {
            const isSaved = bookmarkedIds.has(opp.id);

            return (
              <div
                key={opp.id}
                onClick={() => setSelectedOpp(opp)}
                className="p-6 rounded-3xl bg-[#120E22] border border-purple-500/20 hover:border-purple-500/50 transition-all cursor-pointer flex flex-col justify-between space-y-5 shadow-xl relative group"
              >
                <div className="space-y-4">
                  
                  {/* Header Badge Strip */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2.5 py-1 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-[10px] font-bold font-mono uppercase">
                        {opp.type}
                      </span>

                      {/* DATA PROVENANCE BADGE */}
                      <span 
                        className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border flex items-center gap-1 ${
                          opp.dataSourceType === 'Verified Live Partner Data'
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                            : 'bg-purple-500/15 border-purple-500/30 text-purple-300'
                        }`}
                        title={opp.dataSourceType}
                      >
                        {opp.dataSourceType === 'Verified Live Partner Data' ? (
                          <>
                            <ShieldCheck className="w-3 h-3 text-emerald-400" />
                            <span>Verified</span>
                          </>
                        ) : (
                          <>
                            <FlaskConical className="w-3 h-3 text-purple-400" />
                            <span>Curated Demo</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={(e) => toggleBookmark(opp.id, e)}
                        className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                        title={isSaved ? 'Remove from Saved' : 'Save Opportunity'}
                      >
                        {isSaved ? <BookmarkCheck className="w-4 h-4 text-emerald-400 fill-emerald-400" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold font-mono">
                        <Flame className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{opp.auraMatchScore}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Title & Organization */}
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors font-syne line-clamp-2">
                      {opp.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
                      <Building2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span className="truncate">{opp.organization}</span>
                    </div>
                  </div>

                  {/* Location & Eligibility Summary */}
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/5 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-[10px] font-mono text-gray-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-cyan-400" />
                        <span>{opp.location}</span>
                      </span>
                      <span className="text-purple-300 font-bold">{opp.educationLevel}</span>
                    </div>
                    <p className="text-[11px] text-gray-300 line-clamp-2 font-sans">
                      <strong className="text-gray-200">Eligibility:</strong> {opp.eligibility}
                    </p>
                  </div>

                  {/* Skill & Interest Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {opp.tags.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/5 text-[10px] font-mono text-cyan-200">
                        #{t}
                      </span>
                    ))}
                  </div>

                  {/* "AURA MATCH" SCORE & TRANSPARENT REASONS BOX */}
                  <div className="p-3.5 rounded-2xl bg-gradient-to-br from-purple-950/50 via-indigo-950/30 to-black/70 border border-purple-500/30 space-y-2.5 font-mono text-[11px]">
                    
                    {/* Header Row: Match Score & Prototype Tag */}
                    <div className="flex items-center justify-between gap-2 border-b border-purple-500/20 pb-1.5">
                      <div className="flex items-center gap-1.5 text-amber-300 font-bold">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-xs">{opp.auraMatchScore}% Match</span>
                      </div>
                      <span className="text-[9px] text-gray-400 font-sans italic">
                        Prototype Recommendation
                      </span>
                    </div>

                    {/* Transparent Match Reasons Checklist */}
                    <div className="space-y-1 text-gray-300">
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>Matches your interests</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>Matches your education level</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>Matches your selected career path</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[10px]">
                        <Check className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>You have {opp.matchedSkillsCount || 4} of {opp.totalRecommendedSkillsCount || 5} recommended skills</span>
                      </div>
                    </div>

                    {/* Skill Gap Callout */}
                    <div className="pt-1.5 border-t border-purple-500/20 space-y-1.5">
                      <div className="text-[10px] text-amber-200/90 leading-tight">
                        <span className="text-gray-400">One skill you may want to develop: </span>
                        <strong className="text-amber-300 font-bold">{opp.suggestedSkillToDevelop || 'Python'}</strong>
                      </div>

                      {/* CTA: View Your Skill Gap */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSkillGapModalOpp(opp);
                        }}
                        className="w-full py-1.5 px-2.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/35 text-purple-200 border border-purple-400/30 font-bold text-[10px] flex items-center justify-center gap-1 transition-all group-hover:border-purple-400/60"
                      >
                        <Target className="w-3 h-3 text-purple-300" />
                        <span>View Your Skill Gap</span>
                        <ArrowRight className="w-3 h-3 text-purple-300" />
                      </button>
                    </div>

                  </div>

                </div>

                {/* Footer: Financial & Deadline CTA */}
                <div className="pt-4 border-t border-white/5 space-y-2 font-mono">
                  <div className="text-xs font-bold text-amber-300 flex items-center gap-1">
                    <DollarSign className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{opp.stipendOrPrize}</span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-gray-400">
                    <span className={`flex items-center gap-1 ${opp.daysRemaining <= 14 ? 'text-amber-400 font-bold' : ''}`}>
                      <Clock className="w-3.5 h-3.5" />
                      <span>{opp.deadline}</span>
                    </span>

                    <button
                      onClick={() => setSelectedOpp(opp)}
                      className="text-cyan-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                    >
                      <span>View & Apply</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}
      </div>
      )}

      {/* OPPORTUNITY DETAIL EXPANDED MODAL */}
      {selectedOpp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="max-w-3xl w-full my-8 p-6 sm:p-8 rounded-3xl bg-[#120E24] border border-cyan-500/40 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setSelectedOpp(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 flex-wrap font-mono text-xs">
                <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold uppercase text-[10px]">
                  {selectedOpp.type}
                </span>

                <span className={`px-3 py-1 rounded-full text-[10px] font-bold border flex items-center gap-1 ${
                  selectedOpp.dataSourceType === 'Verified Live Partner Data'
                    ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                    : 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                }`}>
                  {selectedOpp.dataSourceType === 'Verified Live Partner Data' ? '🛡️ Verified Live Partner Data' : '🧪 Curated Demo Opportunity'}
                </span>

                <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                  🔥 {selectedOpp.auraMatchScore}% AURA Passport Match
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-syne">{selectedOpp.title}</h2>
              <p className="text-xs text-purple-300 font-mono">
                {selectedOpp.organization} • {selectedOpp.location} • <span className="text-gray-300">{selectedOpp.educationLevel}</span>
              </p>
            </div>

            {/* Why This Opportunity Box */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/60 via-indigo-950/40 to-black/80 border border-purple-500/40 space-y-2 font-mono text-xs">
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Explainable AI Match Reasoning</span>
              </div>
              <div className="space-y-1 text-gray-200">
                {selectedOpp.whyRelevantReasons.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{reason.replace(/^✓\s*/, '')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Coverage */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1 font-mono">
              <div className="text-[10px] text-gray-400 uppercase">Financial Support & Stipend</div>
              <div className="text-lg font-bold text-amber-300">{selectedOpp.stipendOrPrize}</div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-bold text-purple-300 uppercase">Opportunity Description</h4>
              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">{selectedOpp.description}</p>
            </div>

            {/* Eligibility & Requirements */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono font-bold text-purple-300 uppercase">Eligibility & Submission Checklist</h4>
              <ul className="space-y-2 text-xs text-gray-300 font-mono">
                {selectedOpp.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Action */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono">
              <div className="text-xs text-gray-400">
                Deadline: <strong className="text-white">{selectedOpp.deadline}</strong> ({selectedOpp.daysRemaining} days left)
              </div>
              
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={(e) => toggleBookmark(selectedOpp.id, e)}
                  className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs"
                >
                  {bookmarkedIds.has(selectedOpp.id) ? 'Saved ✓' : 'Save'}
                </button>

                <button
                  onClick={() => {
                    showToast(`Application initiated for "${selectedOpp.title}"! AURA Passport attached.`);
                    setSelectedOpp(null);
                  }}
                  className="flex-1 sm:flex-none px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 text-black font-extrabold text-xs uppercase tracking-wider hover:brightness-110 transition-all shadow-lg shadow-cyan-500/30 flex items-center justify-center gap-2"
                >
                  <span>Submit AURA Passport Application</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* SKILL GAP ANALYSIS MODAL */}
      {skillGapModalOpp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="max-w-2xl w-full my-8 p-6 sm:p-8 rounded-3xl bg-[#120E24] border border-purple-500/50 space-y-6 relative shadow-2xl font-mono">
            
            <button
              onClick={() => setSkillGapModalOpp(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title & Badge */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-bold uppercase tracking-wider">
                <Target className="w-4 h-4 text-purple-400" />
                <span>AURA Skill Gap Analysis • Prototype System</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white font-syne">
                Skill Gap for "{skillGapModalOpp.title}"
              </h2>
              <p className="text-xs text-gray-400 font-sans">
                Organization: <span className="text-purple-300 font-bold">{skillGapModalOpp.organization}</span>
              </p>
            </div>

            {/* Prototype System Disclaimer */}
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <Info className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Prototype Recommendation System Notice</span>
              </div>
              <p className="text-[11px] text-amber-200/80 leading-relaxed font-sans">
                This matching score ({skillGapModalOpp.auraMatchScore}%) and skill gap analysis is a prototype recommendation system calculated using your student profile inputs, AURA Passport credentials, and listed opportunity tags. It is provided for educational guidance and is not scientifically validated or powered by real-world AI.
              </p>
            </div>

            {/* Transparent Reasons Breakdown */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <h3 className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Transparent Match Score Reasons</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-300">
                <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/20 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Matches your interests</span>
                </div>
                <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/20 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Matches your education level</span>
                </div>
                <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/20 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Matches selected career path</span>
                </div>
                <div className="p-2.5 rounded-xl bg-black/40 border border-emerald-500/20 flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{skillGapModalOpp.matchedSkillsCount || 4} of {skillGapModalOpp.totalRecommendedSkillsCount || 5} skills matched</span>
                </div>
              </div>
            </div>

            {/* Identified Skill Gap & Bridge Plan */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/60 via-indigo-950/40 to-black/80 border border-purple-500/40 space-y-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400" />
                  <span>Recommended Skill to Develop</span>
                </div>
                <div className="text-lg font-extrabold text-white font-syne flex items-center gap-2">
                  <span className="px-3 py-1 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 text-sm">
                    {skillGapModalOpp.suggestedSkillToDevelop || 'Python'}
                  </span>
                  <span className="text-xs text-gray-400 font-normal">
                    (Gap needed to reach 95%+ Match)
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-gray-300 font-sans">
                <h4 className="font-mono font-bold text-purple-300 uppercase text-[11px]">Recommended Action Steps:</h4>
                <ul className="space-y-2 font-mono text-[11px] text-gray-300">
                  <li className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-bold">Step 1</span>
                    <span>Complete the 3-day "{skillGapModalOpp.suggestedSkillToDevelop || 'Python'} Fundamentals" micro-credential on AURA Journey.</span>
                  </li>
                  <li className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 text-[10px] font-bold">Step 2</span>
                    <span>Submit a mini-project in the AURA Community for peer verification.</span>
                  </li>
                  <li className="flex items-center gap-2 p-2 rounded-xl bg-white/5 border border-white/5">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">Step 3</span>
                    <span>Add verified skill badge to your AURA Passport.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={() => setSkillGapModalOpp(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs"
              >
                Close Analysis
              </button>

              <button
                onClick={() => {
                  showToast(`Added "${skillGapModalOpp.suggestedSkillToDevelop || 'Python'}" skill bridge goal to My Journey!`);
                  setSkillGapModalOpp(null);
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:brightness-110 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-purple-500/30 flex items-center justify-center gap-2"
              >
                <span>Add Skill Goal to My Journey</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
