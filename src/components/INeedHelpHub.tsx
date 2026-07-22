import React, { useState } from 'react';
import { 
  PassportData, 
  HelpRequestItem, 
  HelpResponse, 
  HelpCategory, 
  EducationLevel, 
  ExpectedHelpType 
} from '../types';
import { initialHelpRequests } from '../data/helpRequestsData';
import { 
  HelpCircle, 
  Plus, 
  Sparkles, 
  CheckCircle2, 
  Award, 
  Search, 
  Filter, 
  Flag, 
  ShieldAlert, 
  UserX, 
  Send, 
  Code, 
  Link as LinkIcon, 
  MessageSquare, 
  ArrowRight, 
  GraduationCap, 
  Briefcase, 
  BookOpen, 
  Compass, 
  FileText, 
  Globe, 
  Trophy, 
  Zap, 
  X, 
  Check, 
  ThumbsUp, 
  AlertTriangle,
  UserCheck,
  HeartHandshake,
  Lightbulb
} from 'lucide-react';

interface INeedHelpHubProps {
  passport: PassportData;
  showToast: (msg: string) => void;
  myMetrics: {
    studentsHelped: number;
    helpfulAnswers: number;
    projectsContributed: number;
    mentorshipSessions: number;
  };
  setMyMetrics: React.Dispatch<React.SetStateAction<{
    studentsHelped: number;
    helpfulAnswers: number;
    projectsContributed: number;
    mentorshipSessions: number;
  }>>;
}

const HELP_CATEGORIES: { name: HelpCategory; icon: React.ReactNode; color: string }[] = [
  { name: 'Career Decision', icon: <Compass className="w-4 h-4" />, color: 'from-blue-500/20 to-indigo-500/20 text-blue-300 border-blue-500/30' },
  { name: 'Exam Preparation', icon: <BookOpen className="w-4 h-4" />, color: 'from-amber-500/20 to-yellow-500/20 text-amber-300 border-amber-500/30' },
  { name: 'University Application', icon: <GraduationCap className="w-4 h-4" />, color: 'from-purple-500/20 to-indigo-500/20 text-purple-300 border-purple-500/30' },
  { name: 'Scholarship', icon: <Trophy className="w-4 h-4" />, color: 'from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-500/30' },
  { name: 'Research', icon: <Sparkles className="w-4 h-4" />, color: 'from-cyan-500/20 to-blue-500/20 text-cyan-300 border-cyan-500/30' },
  { name: 'Project', icon: <Code className="w-4 h-4" />, color: 'from-rose-500/20 to-pink-500/20 text-rose-300 border-rose-500/30' },
  { name: 'Resume', icon: <FileText className="w-4 h-4" />, color: 'from-indigo-500/20 to-violet-500/20 text-indigo-300 border-indigo-500/30' },
  { name: 'Interview', icon: <Briefcase className="w-4 h-4" />, color: 'from-sky-500/20 to-cyan-500/20 text-sky-300 border-sky-500/30' },
  { name: 'Study Abroad', icon: <Globe className="w-4 h-4" />, color: 'from-teal-500/20 to-emerald-500/20 text-teal-300 border-teal-500/30' },
  { name: 'Competition', icon: <Award className="w-4 h-4" />, color: 'from-orange-500/20 to-amber-500/20 text-orange-300 border-orange-500/30' },
  { name: 'Technical Problem', icon: <Zap className="w-4 h-4" />, color: 'from-violet-500/20 to-purple-500/20 text-violet-300 border-violet-500/30' }
];

const EDUCATION_LEVELS: EducationLevel[] = [
  'High School',
  'Undergraduate (Yr 1-2)',
  'Undergraduate (Yr 3-4)',
  'Master\'s Student',
  'PhD Candidate',
  'Self-Taught / Bootcamp'
];

const EXPECTED_HELP_TYPES: ExpectedHelpType[] = [
  '1:1 Advice & Mentorship',
  'Code & Technical Review',
  'Resume & SOP Review',
  'Resource & Textbook Recommendation',
  'Study Roadmap',
  'Mock Interview Practice'
];

export const INeedHelpHub: React.FC<INeedHelpHubProps> = ({
  passport,
  showToast,
  myMetrics,
  setMyMetrics
}) => {
  // Main Requests List
  const [helpRequests, setHelpRequests] = useState<HelpRequestItem[]>(initialHelpRequests);
  const [selectedCategory, setSelectedCategory] = useState<HelpCategory | 'All Categories'>('All Categories');
  const [selectedEducation, setSelectedEducation] = useState<EducationLevel | 'All Levels'>('All Levels');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyUnanswered, setOnlyUnanswered] = useState<boolean>(false);

  // Expanded Active Request Detail View Modal
  const [activeRequestId, setActiveRequestId] = useState<string | null>(null);

  // Form Modal State
  const [showAskModal, setShowAskModal] = useState<boolean>(false);
  const [formTitle, setFormTitle] = useState<string>('');
  const [formContent, setFormContent] = useState<string>('');
  const [formCategory, setFormCategory] = useState<HelpCategory>('Career Decision');
  const [formEducationLevel, setFormEducationLevel] = useState<EducationLevel>('Undergraduate (Yr 3-4)');
  const [formExpectedHelpType, setFormExpectedHelpType] = useState<ExpectedHelpType>('1:1 Advice & Mentorship');
  const [formSkillsInput, setFormSkillsInput] = useState<string>('');

  // Safety Moderation States
  const [blockedAuthors, setBlockedAuthors] = useState<string[]>([]);
  const [reportingRequestId, setReportingRequestId] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState<string>('Plagiarism / Low Effort AI Slop');
  const [reportSuccess, setReportSuccess] = useState<boolean>(false);

  // Response Form inside Request Detail
  const [newResponseText, setNewResponseText] = useState<string>('');
  const [newResponseCode, setNewResponseCode] = useState<string>('');
  const [newResourceLink, setNewResourceLink] = useState<string>('');

  // Submit New Help Request
  const handleSubmitHelpRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) return;

    const skills = formSkillsInput.split(',').map(s => s.trim()).filter(Boolean);

    const newRequest: HelpRequestItem = {
      id: `help-${Date.now()}`,
      title: formTitle,
      content: formContent,
      category: formCategory,
      educationLevel: formEducationLevel,
      expectedHelpType: formExpectedHelpType,
      skillsOrInterests: skills.length > 0 ? skills : [formCategory, formEducationLevel],
      authorName: passport.name,
      authorAvatar: passport.avatarUrl,
      authorUniversity: `${passport.university} • ${passport.degree}`,
      authorStudentsHelped: myMetrics.studentsHelped,
      createdAt: 'Just now',
      status: 'Open for Help',
      viewsCount: 1,
      responses: []
    };

    setHelpRequests([newRequest, ...helpRequests]);
    setFormTitle('');
    setFormContent('');
    setFormSkillsInput('');
    setShowAskModal(false);
    showToast('Published help request! Peer mentors and students have been notified.');
  };

  // Submit Response to Help Request
  const handleAddResponse = (requestId: string) => {
    if (!newResponseText.trim()) return;

    const newResponse: HelpResponse = {
      id: `resp-${Date.now()}`,
      authorName: passport.name,
      authorAvatar: passport.avatarUrl,
      authorUniversity: passport.university,
      authorStudentsHelped: myMetrics.studentsHelped,
      authorBadge: 'AURA Peer Mentor',
      content: newResponseText,
      createdAt: 'Just now',
      helpfulCount: 0,
      codeSnippet: newResponseCode.trim() ? newResponseCode : undefined,
      resourcesAttached: newResourceLink.trim() ? [newResourceLink] : undefined
    };

    setHelpRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        return {
          ...req,
          status: 'Help Provided',
          responses: [...req.responses, newResponse]
        };
      }
      return req;
    }));

    setMyMetrics(m => ({
      ...m,
      helpfulAnswers: m.helpfulAnswers + 1
    }));

    setNewResponseText('');
    setNewResponseCode('');
    setNewResourceLink('');
    showToast('Submitted response! +25 Impact Points awarded to your Passport.');
  };

  // Mark Most Helpful Answer
  const handleSetMostHelpfulAnswer = (requestId: string, responseId: string) => {
    setHelpRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        const updatedResponses = req.responses.map(resp => {
          const isTarget = resp.id === responseId;
          return {
            ...resp,
            isMostHelpful: isTarget,
            helpfulCount: isTarget ? resp.helpfulCount + 1 : resp.helpfulCount
          };
        });
        return {
          ...req,
          status: 'Solved',
          responses: updatedResponses
        };
      }
      return req;
    }));

    setMyMetrics(m => ({
      ...m,
      studentsHelped: m.studentsHelped + 1
    }));

    showToast('🏆 Marked as Most Helpful Answer! +100 Impact Points awarded to solver.');
  };

  // Block User Safety Function
  const handleBlockUser = (authorName: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (!blockedAuthors.includes(authorName)) {
      setBlockedAuthors([...blockedAuthors, authorName]);
      showToast(`Blocked content from ${authorName}. Feed updated.`);
    }
  };

  // Submit Moderation Report
  const handleConfirmReport = () => {
    if (!reportingRequestId) return;
    setHelpRequests(prev => prev.map(req => {
      if (req.id === reportingRequestId) {
        return { ...req, isReported: true };
      }
      return req;
    }));

    setReportSuccess(true);
    setTimeout(() => {
      setReportingRequestId(null);
      setReportSuccess(false);
      showToast('Report filed with Safety Committee. Response expected < 2 hours.');
    }, 2000);
  };

  // Filtering Logic
  const filteredRequests = helpRequests.filter(req => {
    if (req.isReported) return false;
    if (blockedAuthors.includes(req.authorName)) return false;

    const matchesCategory = selectedCategory === 'All Categories' || req.category === selectedCategory;
    const matchesEducation = selectedEducation === 'All Levels' || req.educationLevel === selectedEducation;
    const matchesUnanswered = !onlyUnanswered || req.responses.length === 0;
    const matchesSearch = !searchQuery.trim() || 
      req.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      req.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      req.skillsOrInterests.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesEducation && matchesUnanswered && matchesSearch;
  });

  const activeRequest = helpRequests.find(r => r.id === activeRequestId);

  return (
    <div className="space-y-8">
      
      {/* HUB HERO & PHILOSOPHY BANNER */}
      <div className="relative rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-[#180E2B] via-[#1E1238] to-[#100B21] border border-purple-500/30 overflow-hidden shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider">
              <HeartHandshake className="w-3.5 h-3.5 text-emerald-400" />
              <span>DEDICATED PEER-TO-PEER HELP NETWORK</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-syne">
              I Need Help Hub
            </h2>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Ask specific questions regarding careers, university SOPs, code bugs, scholarships, or research papers. High-leverage peer guidance rewarded with verified AURA Passport Impact Points.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => {
                setOnlyUnanswered(!onlyUnanswered);
                showToast(onlyUnanswered ? 'Showing all help requests' : 'Filtered to unanswered requests only');
              }}
              className={`px-4 py-3 rounded-2xl font-mono text-xs font-bold transition-all border flex items-center gap-2 ${
                onlyUnanswered
                  ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                  : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10'
              }`}
            >
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <span>{onlyUnanswered ? 'Showing Unanswered Only' : 'Find Unanswered Peers'}</span>
            </button>

            <button
              onClick={() => setShowAskModal(true)}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-600 to-emerald-600 hover:from-emerald-400 hover:to-teal-500 text-black font-extrabold text-xs uppercase tracking-widest shadow-xl shadow-emerald-950/40 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <Plus className="w-4 h-4 text-black stroke-[3]" />
              <span>Ask for Help</span>
            </button>
          </div>
        </div>

        {/* 11 CATEGORY CARDS PREVIEW */}
        <div className="pt-2 border-t border-white/10 space-y-2 relative z-10">
          <div className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest flex items-center justify-between">
            <span>FILTER BY HELP CATEGORY (11 DOMAINS)</span>
            <button
              onClick={() => setSelectedCategory('All Categories')}
              className="text-purple-300 hover:underline"
            >
              Reset Category
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 font-mono">
            {HELP_CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`p-2.5 rounded-2xl border text-[11px] transition-all flex items-center gap-2 text-left ${
                  selectedCategory === cat.name
                    ? 'bg-purple-600 border-purple-400 text-white font-bold shadow-lg'
                    : `bg-black/30 border-white/5 text-gray-300 hover:border-white/20`
                }`}
              >
                <div className={`p-1.5 rounded-xl bg-gradient-to-br ${cat.color} shrink-0`}>
                  {cat.icon}
                </div>
                <span className="truncate">{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SEARCH AND FILTERS ROW */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative w-full sm:w-2/3">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search help topics, skills, universities or keywords (e.g. PyTorch, GSoC, Stanford, DAAD)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#120E22] border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono"
          />
        </div>

        {/* Education Filter */}
        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 font-mono text-xs">
          <span className="text-gray-400 uppercase text-[10px]">Education:</span>
          <select
            value={selectedEducation}
            onChange={(e: any) => setSelectedEducation(e.target.value)}
            className="px-3 py-3 rounded-2xl bg-[#120E22] border border-white/10 text-purple-300 focus:outline-none cursor-pointer"
          >
            <option value="All Levels">All Education Levels</option>
            {EDUCATION_LEVELS.map(lvl => (
              <option key={lvl} value={lvl}>{lvl}</option>
            ))}
          </select>
        </div>
      </div>

      {/* HELP REQUESTS FEED */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs font-mono text-gray-400 border-b border-white/10 pb-2">
          <span>{filteredRequests.length} ACTIVE HELP REQUESTS</span>
          <span className="text-emerald-400 font-bold">ALL RESPONSES VERIFIED BY PEERS</span>
        </div>

        {filteredRequests.length === 0 ? (
          <div className="p-12 text-center rounded-3xl bg-[#120E22] border border-white/10 space-y-4">
            <HelpCircle className="w-12 h-12 text-gray-500 mx-auto" />
            <h3 className="text-base font-bold text-white font-syne">No help requests matched your filter</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              Be the first student to ask for guidance in this category!
            </p>
            <button
              onClick={() => setShowAskModal(true)}
              className="px-5 py-2.5 rounded-xl bg-emerald-500 text-black font-mono text-xs font-bold"
            >
              + Ask for Help Now
            </button>
          </div>
        ) : (
          filteredRequests.map((req) => {
            const mostHelpful = req.responses.find(r => r.isMostHelpful);

            return (
              <div
                key={req.id}
                onClick={() => setActiveRequestId(req.id)}
                className="p-6 rounded-3xl bg-[#120E22] border border-purple-500/20 hover:border-purple-500/50 transition-all space-y-4 cursor-pointer shadow-xl relative group"
              >
                {/* Header Badge Strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 font-bold uppercase text-[10px]">
                      {req.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-gray-300 text-[10px]">
                      🎓 {req.educationLevel}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[10px]">
                      🎯 Needed: {req.expectedHelpType}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                      req.status === 'Solved' 
                        ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300' 
                        : req.status === 'Help Provided'
                        ? 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                        : 'bg-cyan-500/20 border-cyan-500/40 text-cyan-300'
                    }`}>
                      {req.status === 'Solved' ? '✓ Solved' : req.status === 'Help Provided' ? '💬 Answered' : '🆘 Open for Help'}
                    </span>
                    <span className="text-gray-400">{req.createdAt}</span>
                  </div>
                </div>

                {/* Title & Body */}
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-bold text-white font-syne group-hover:text-purple-300 transition-colors">
                    {req.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 line-clamp-3 leading-relaxed">
                    {req.content}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {req.skillsOrInterests.map((s, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] font-mono text-gray-400">
                      #{s}
                    </span>
                  ))}
                </div>

                {/* MOST HELPFUL ANSWER HIGHLIGHT BOX */}
                {mostHelpful && (
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/50 via-teal-950/30 to-black/60 border border-emerald-500/40 space-y-2 relative overflow-hidden">
                    <div className="flex items-center justify-between text-[10px] font-mono">
                      <span className="text-emerald-400 font-extrabold flex items-center gap-1.5 uppercase tracking-wider">
                        <Trophy className="w-3.5 h-3.5 text-amber-400" />
                        <span>MOST HELPFUL ANSWER BY {mostHelpful.authorName}</span>
                      </span>
                      <span className="text-amber-400 font-bold">+{mostHelpful.helpfulCount} Helpful Votes</span>
                    </div>

                    <p className="text-xs text-gray-200 line-clamp-2 italic font-sans">
                      "{mostHelpful.content}"
                    </p>
                  </div>
                )}

                {/* Author Info & Actions */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs">
                  <div className="flex items-center gap-3">
                    <img 
                      src={req.authorAvatar} 
                      alt={req.authorName} 
                      className="w-8 h-8 rounded-full border border-purple-400 object-cover" 
                    />
                    <div>
                      <div className="font-bold text-white text-xs">{req.authorName}</div>
                      <div className="text-[10px] font-mono text-gray-400">
                        {req.authorUniversity} • <span className="text-emerald-400 font-bold">{req.authorStudentsHelped} Helped</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="text-purple-300 font-bold flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{req.responses.length} Peer Responses</span>
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setReportingRequestId(req.id);
                      }}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/20 text-gray-400 hover:text-rose-300"
                      title="Report Violation"
                    >
                      <Flag className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={(e) => handleBlockUser(req.authorName, e)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-gray-700 text-gray-400 hover:text-gray-200"
                      title="Block User"
                    >
                      <UserX className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

      {/* DEDICATED ASK FOR HELP FORM MODAL */}
      {showAskModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#140E2A] border border-emerald-500/40 rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl relative my-8">
            <button
              onClick={() => setShowAskModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold uppercase">
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>ASK FOR PEER GUIDANCE</span>
              </div>
              <h2 className="text-2xl font-bold text-white font-syne">Ask the Student Community</h2>
              <p className="text-xs text-gray-300 font-sans">
                Be specific about your current roadblock, what you have already tried, and what guidance you need.
              </p>
            </div>

            <form onSubmit={handleSubmitHelpRequest} className="space-y-4 font-mono text-xs">
              
              {/* Field 1: Title */}
              <div className="space-y-1">
                <label className="text-gray-300 uppercase text-[10px] font-bold">1. Title / Specific Roadblock</label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. Choosing between PhD in Quantum vs ML Role at OpenAI..."
                  className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-emerald-400 font-sans text-xs"
                  required
                />
              </div>

              {/* Field 2: What do you need help with? */}
              <div className="space-y-1">
                <label className="text-gray-300 uppercase text-[10px] font-bold">2. What do you need help with? (Detailed Explanation)</label>
                <textarea
                  rows={4}
                  value={formContent}
                  onChange={(e) => setFormContent(e.target.value)}
                  placeholder="Provide complete context, what you have already tried, deadline constraints, and key questions..."
                  className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-emerald-400 font-sans text-xs"
                  required
                />
              </div>

              {/* Field 3 & 4: Category & Education Level */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-gray-300 uppercase text-[10px] font-bold">3. Category</label>
                  <select
                    value={formCategory}
                    onChange={(e: any) => setFormCategory(e.target.value)}
                    className="w-full px-3 py-3 rounded-2xl bg-[#0F0A21] border border-white/10 text-white focus:outline-none focus:border-emerald-400"
                  >
                    {HELP_CATEGORIES.map(c => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-300 uppercase text-[10px] font-bold">4. Education Level</label>
                  <select
                    value={formEducationLevel}
                    onChange={(e: any) => setFormEducationLevel(e.target.value)}
                    className="w-full px-3 py-3 rounded-2xl bg-[#0F0A21] border border-white/10 text-white focus:outline-none focus:border-emerald-400"
                  >
                    {EDUCATION_LEVELS.map(lvl => (
                      <option key={lvl} value={lvl}>{lvl}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Field 5 & 6: Expected Type of Help & Optional Skills/Interests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-gray-300 uppercase text-[10px] font-bold">5. Expected Type of Help</label>
                  <select
                    value={formExpectedHelpType}
                    onChange={(e: any) => setFormExpectedHelpType(e.target.value)}
                    className="w-full px-3 py-3 rounded-2xl bg-[#0F0A21] border border-white/10 text-white focus:outline-none focus:border-emerald-400"
                  >
                    {EXPECTED_HELP_TYPES.map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-300 uppercase text-[10px] font-bold">6. Optional Skills / Tags</label>
                  <input
                    type="text"
                    value={formSkillsInput}
                    onChange={(e) => setFormSkillsInput(e.target.value)}
                    placeholder="e.g. PyTorch, GSoC, Quantum, MIT"
                    className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAskModal(false)}
                  className="flex-1 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 text-gray-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold uppercase tracking-wider shadow-lg"
                >
                  Publish Request
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* EXPANDED HELP REQUEST DETAIL MODAL & RESPONSES */}
      {activeRequest && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#120D26] border border-purple-500/40 rounded-3xl p-6 sm:p-8 max-w-3xl w-full space-y-6 shadow-2xl relative my-8">
            <button
              onClick={() => setActiveRequestId(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400 text-purple-300 font-bold uppercase text-[10px]">
                  {activeRequest.category}
                </span>
                <span className="text-gray-400">🎓 {activeRequest.educationLevel}</span>
                <span className="text-indigo-300">🎯 Needed: {activeRequest.expectedHelpType}</span>
              </div>

              <h2 className="text-2xl font-bold text-white font-syne">{activeRequest.title}</h2>

              <div className="flex items-center gap-3 pt-1 border-b border-white/10 pb-4 text-xs">
                <img src={activeRequest.authorAvatar} alt={activeRequest.authorName} className="w-9 h-9 rounded-full border border-purple-400 object-cover" />
                <div>
                  <div className="font-bold text-white">{activeRequest.authorName}</div>
                  <div className="text-[10px] text-gray-400 font-mono">
                    {activeRequest.authorUniversity} • <span className="text-emerald-400 font-bold">{activeRequest.authorStudentsHelped} Students Helped</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Body */}
            <div className="space-y-4 text-sm text-gray-200 leading-relaxed font-sans">
              <p className="whitespace-pre-line">{activeRequest.content}</p>
            </div>

            {/* Community Responses List with "Most Helpful Answer" State */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <h3 className="text-base font-bold text-white font-syne flex items-center justify-between">
                <span>Community Responses ({activeRequest.responses.length})</span>
                <span className="text-xs font-mono text-emerald-400">Marked Most Helpful earns +100 PTS</span>
              </h3>

              <div className="space-y-4">
                {activeRequest.responses.map((resp) => (
                  <div
                    key={resp.id}
                    className={`p-5 rounded-2xl border space-y-3 transition-all ${
                      resp.isMostHelpful
                        ? 'bg-gradient-to-r from-emerald-950/60 via-teal-950/40 to-black/80 border-emerald-500 shadow-xl shadow-emerald-950/30'
                        : 'bg-white/5 border-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <img src={resp.authorAvatar} alt={resp.authorName} className="w-8 h-8 rounded-full border border-white/30 object-cover" />
                        <div>
                          <div className="font-bold text-white flex items-center gap-1.5">
                            <span>{resp.authorName}</span>
                            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20">
                              {resp.authorBadge}
                            </span>
                          </div>
                          <div className="text-[10px] text-gray-400 font-mono">{resp.authorUniversity}</div>
                        </div>
                      </div>

                      {/* MOST HELPFUL ANSWER BUTTON & BADGE */}
                      <button
                        onClick={() => handleSetMostHelpfulAnswer(activeRequest.id, resp.id)}
                        className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] font-bold transition-all flex items-center gap-1.5 ${
                          resp.isMostHelpful
                            ? 'bg-emerald-500 text-black shadow-lg font-extrabold'
                            : 'bg-white/10 text-gray-300 hover:bg-emerald-500/20 hover:text-emerald-300'
                        }`}
                      >
                        <Trophy className={`w-3.5 h-3.5 ${resp.isMostHelpful ? 'text-black' : 'text-amber-400'}`} />
                        <span>{resp.isMostHelpful ? '🏆 MOST HELPFUL ANSWER' : 'Mark as Most Helpful'}</span>
                      </button>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-200 leading-relaxed font-sans">{resp.content}</p>

                    {resp.codeSnippet && (
                      <div className="p-3 rounded-xl bg-black/80 border border-white/10 text-[11px] font-mono text-purple-200 overflow-x-auto">
                        <pre><code>{resp.codeSnippet}</code></pre>
                      </div>
                    )}

                    {resp.resourcesAttached && resp.resourcesAttached.length > 0 && (
                      <div className="space-y-1 pt-1">
                        <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">Attached Resources:</span>
                        {resp.resourcesAttached.map((res, i) => (
                          <a 
                            key={i} 
                            href={res} 
                            target="_blank" 
                            rel="noreferrer" 
                            className="block text-xs font-mono text-cyan-300 hover:underline truncate"
                          >
                            🔗 {res}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Write Response Box */}
              <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-3 pt-3">
                <div className="text-xs font-mono font-bold text-emerald-400 uppercase">Provide Helpful Response</div>
                <textarea
                  rows={3}
                  value={newResponseText}
                  onChange={(e) => setNewResponseText(e.target.value)}
                  placeholder="Share constructive guidance, roadmap steps, or code solution..."
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-emerald-400 font-sans"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={newResponseCode}
                    onChange={(e) => setNewResponseCode(e.target.value)}
                    placeholder="Optional code snippet or formula..."
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-purple-200 placeholder-gray-500 focus:outline-none focus:border-emerald-400 font-mono"
                  />
                  <input
                    type="text"
                    value={newResourceLink}
                    onChange={(e) => setNewResourceLink(e.target.value)}
                    placeholder="Optional resource URL / link..."
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-cyan-200 placeholder-gray-500 focus:outline-none focus:border-emerald-400 font-mono"
                  />
                </div>
                <button
                  onClick={() => handleAddResponse(activeRequest.id)}
                  className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-mono font-bold text-xs transition-all flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Answer</span>
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* REPORTING MODAL */}
      {reportingRequestId && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#180E24] border border-rose-500/40 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl relative">
            <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-bold">
              <AlertTriangle className="w-5 h-5" />
              <span>SAFETY REPORT</span>
            </div>

            <h3 className="text-lg font-bold text-white font-syne">Report Violation</h3>

            {reportSuccess ? (
              <div className="p-4 rounded-2xl bg-emerald-500/20 text-emerald-300 text-xs font-mono">
                Report logged securely. Response SLA &lt; 2 Hours.
              </div>
            ) : (
              <div className="space-y-3 font-mono text-xs">
                {['Plagiarism / AI Slop', 'Misleading Technical Advice', 'Spam / Promo', 'Harassment', 'Academic Dishonesty'].map((r) => (
                  <label 
                    key={r} 
                    onClick={() => setReportReason(r)}
                    className={`p-3 rounded-xl border flex items-center gap-2 cursor-pointer ${
                      reportReason === r ? 'bg-rose-500/20 border-rose-500 text-white' : 'bg-white/5 border-white/5 text-gray-400'
                    }`}
                  >
                    <input type="radio" checked={reportReason === r} onChange={() => {}} />
                    <span>{r}</span>
                  </label>
                ))}

                <div className="flex items-center gap-2 pt-2">
                  <button onClick={() => setReportingRequestId(null)} className="flex-1 py-2 rounded-xl bg-white/5 text-gray-300">Cancel</button>
                  <button onClick={handleConfirmReport} className="flex-1 py-2 rounded-xl bg-rose-600 text-white font-bold">Submit</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
