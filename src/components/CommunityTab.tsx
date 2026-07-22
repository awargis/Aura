import React, { useState } from 'react';
import { INeedHelpHub } from './INeedHelpHub';
import { 
  PassportData, 
  NavigationTab, 
  CommunityPost, 
  CommunityAnswer, 
  CommunityCategory, 
  CommunitySection 
} from '../types';
import { initialCommunityPosts } from '../data/communityData';
import { 
  MessageSquare, 
  Heart, 
  Bookmark, 
  Share2, 
  Flag, 
  Plus, 
  Search, 
  Sparkles, 
  Users, 
  CheckCircle2, 
  Award, 
  Zap, 
  Filter, 
  ShieldCheck, 
  Code, 
  ArrowRight, 
  Send, 
  ThumbsUp, 
  Eye, 
  Flame, 
  BookOpen, 
  Target, 
  HelpCircle, 
  TrendingUp, 
  UserPlus, 
  AlertTriangle,
  X,
  Check,
  Briefcase,
  GraduationCap
} from 'lucide-react';

interface CommunityTabProps {
  passport: PassportData;
  setActiveTab: (tab: NavigationTab) => void;
}

const SECTIONS_LIST: (CommunitySection | 'All Sections')[] = [
  'All Sections',
  'Trending Questions',
  'Students Helping Students',
  'Collaboration Requests',
  'Opportunity Discussions',
  'Success Stories',
  'Help Needed',
  'Project Discussions'
];

const CATEGORIES_LIST: CommunityCategory[] = [
  'Ask for Help',
  'Share Knowledge',
  'Share Success',
  'Find Collaborators',
  'Find a Mentor',
  'Discuss Career',
  'Discuss Exams',
  'Discuss Research',
  'Share Opportunity',
  'Share Project'
];

export const CommunityTab: React.FC<CommunityTabProps> = ({ passport, setActiveTab }) => {
  // Navigation Subtab State inside Community
  const [activeCommunitySubTab, setActiveCommunitySubTab] = useState<'feed' | 'help_hub'>('feed');

  // Posts State
  const [posts, setPosts] = useState<CommunityPost[]>(initialCommunityPosts);
  const [selectedSection, setSelectedSection] = useState<CommunitySection | 'All Sections'>('All Sections');
  const [selectedCategory, setSelectedCategory] = useState<CommunityCategory | 'All Categories'>('All Categories');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // User Personal Contribution Metrics (Contribution over Followers)
  const [myMetrics, setMyMetrics] = useState({
    studentsHelped: 38,
    helpfulAnswers: 24,
    projectsContributed: 5,
    mentorshipSessions: 12
  });

  // Selected Expanded Post Modal / View
  const [activePostId, setActivePostId] = useState<string | null>(null);

  // Post Creation Modal State
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newContent, setNewContent] = useState<string>('');
  const [newCategory, setNewCategory] = useState<CommunityCategory>('Ask for Help');
  const [newSection, setNewSection] = useState<CommunitySection>('Trending Questions');
  const [newCodeSnippet, setNewCodeSnippet] = useState<string>('');
  const [newTagsString, setNewTagsString] = useState<string>('');

  // Reporting Moderation Modal State
  const [reportingPostId, setReportingPostId] = useState<string | null>(null);
  const [reportReason, setReportReason] = useState<string>('Plagiarism / Unverified AI Slop');
  const [reportSuccessMessage, setReportSuccessMessage] = useState<string | null>(null);

  // New Answer Input State inside Post Detail View
  const [newAnswerText, setNewAnswerText] = useState<string>('');
  const [newAnswerCode, setNewAnswerCode] = useState<string>('');

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Toggle Save Post
  const handleToggleSave = (postId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const nextSaved = !p.isSaved;
        showToast(nextSaved ? 'Saved post to your AURA Passport library' : 'Removed post from saved library');
        return { ...p, isSaved: nextSaved };
      }
      return p;
    }));
  };

  // Toggle Follow Discussion
  const handleToggleFollow = (postId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const nextFollowing = !p.isFollowing;
        showToast(nextFollowing ? 'Following discussion • Notifications enabled' : 'Unfollowed discussion');
        return { ...p, isFollowing: nextFollowing };
      }
      return p;
    }));
  };

  // Toggle Helpful Answer
  const handleToggleHelpfulAnswer = (postId: string, answerId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const updatedAnswers = p.answers.map(ans => {
          if (ans.id === answerId) {
            const isMarked = !ans.isMarkedHelpful;
            if (isMarked) {
              setMyMetrics(m => ({ ...m, studentsHelped: m.studentsHelped + 1 }));
              showToast('Marked as Helpful! +50 Impact Points awarded to contributor.');
            }
            return {
              ...ans,
              isMarkedHelpful: isMarked,
              helpfulCount: isMarked ? ans.helpfulCount + 1 : ans.helpfulCount - 1
            };
          }
          return ans;
        });
        return { ...p, answers: updatedAnswers };
      }
      return p;
    }));
  };

  // Submit New Post
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const tags = newTagsString.split(',').map(t => t.trim()).filter(Boolean);
    const createdPost: CommunityPost = {
      id: `post-${Date.now()}`,
      title: newTitle,
      content: newContent,
      category: newCategory,
      section: newSection,
      authorName: passport.name,
      authorAvatar: passport.avatarUrl,
      authorUniversity: `${passport.university} • ${passport.degree}`,
      authorStudentsHelped: myMetrics.studentsHelped,
      authorHelpfulAnswers: myMetrics.helpfulAnswers,
      authorBadge: 'AURA Active Scholar',
      createdAt: 'Just now',
      tags: tags.length > 0 ? tags : ['Community', newCategory],
      helpfulAnswersCount: 0,
      viewsCount: 1,
      codeSnippet: newCodeSnippet.trim() ? newCodeSnippet : undefined,
      answers: []
    };

    setPosts([createdPost, ...posts]);
    setNewTitle('');
    setNewContent('');
    setNewCodeSnippet('');
    setNewTagsString('');
    setShowCreateModal(false);
    showToast('Published community post! Contribution recorded on Passport.');
  };

  // Submit Answer to Active Post
  const handleAddAnswer = (postId: string) => {
    if (!newAnswerText.trim()) return;

    const newAnswer: CommunityAnswer = {
      id: `ans-${Date.now()}`,
      authorName: passport.name,
      authorAvatar: passport.avatarUrl,
      authorUniversity: passport.university,
      authorStudentsHelped: myMetrics.studentsHelped,
      authorBadge: 'AURA Scholar Contributor',
      content: newAnswerText,
      createdAt: 'Just now',
      helpfulCount: 0,
      codeSnippet: newAnswerCode.trim() ? newAnswerCode : undefined
    };

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          helpfulAnswersCount: p.helpfulAnswersCount + 1,
          answers: [...p.answers, newAnswer]
        };
      }
      return p;
    }));

    setMyMetrics(m => ({ ...m, helpfulAnswers: m.helpfulAnswers + 1 }));
    setNewAnswerText('');
    setNewAnswerCode('');
    showToast('Posted helpful response! +25 Impact Points awarded.');
  };

  // Submit Moderation Report
  const handleConfirmReport = () => {
    if (!reportingPostId) return;
    setPosts(prev => prev.map(p => {
      if (p.id === reportingPostId) {
        return { ...p, isReported: true };
      }
      return p;
    }));

    setReportSuccessMessage(`Report received for violation: "${reportReason}". Safety team review SLA: <2 Hours.`);
    setTimeout(() => {
      setReportingPostId(null);
      setReportSuccessMessage(null);
      showToast('Report filed securely. Thank you for maintaining AURA community standards.');
    }, 2000);
  };

  // Filter Posts Logic
  const filteredPosts = posts.filter(p => {
    if (p.isReported) return false;
    const matchesSection = selectedSection === 'All Sections' || p.section === selectedSection;
    const matchesCategory = selectedCategory === 'All Categories' || p.category === selectedCategory;
    const matchesSearch = !searchQuery.trim() || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesSection && matchesCategory && matchesSearch;
  });

  const activePost = posts.find(p => p.id === activePostId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      
      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-purple-600 text-white px-5 py-3 rounded-2xl shadow-2xl font-mono text-xs border border-purple-400 flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 fill-white" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* SUB-NAV SWITCHER: ALL COMMUNITY FEED VS "I NEED HELP" HUB */}
      <div className="flex items-center gap-3 p-1.5 rounded-2xl bg-[#120E22] border border-white/10 w-fit font-mono text-xs font-bold shadow-xl">
        <button
          onClick={() => setActiveCommunitySubTab('feed')}
          className={`px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
            activeCommunitySubTab === 'feed'
              ? 'bg-purple-600 text-white shadow-lg'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>🌐 Community Feed</span>
        </button>

        <button
          onClick={() => setActiveCommunitySubTab('help_hub')}
          className={`px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 ${
            activeCommunitySubTab === 'help_hub'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-black font-extrabold shadow-lg'
              : 'text-emerald-400 hover:text-emerald-300'
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>🆘 "I Need Help" Hub</span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 text-[10px] border border-emerald-400/30 font-bold">
            NEW
          </span>
        </button>
      </div>

      {/* CONDITIONAL SUBTAB RENDER */}
      {activeCommunitySubTab === 'help_hub' ? (
        <INeedHelpHub
          passport={passport}
          showToast={showToast}
          myMetrics={myMetrics}
          setMyMetrics={setMyMetrics}
        />
      ) : (
        <>
      {/* TOP COMMUNITY HEADER & PHILOSOPHY BANNER */}
      <div className="relative rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#120B29] via-[#1A103C] to-[#0D091F] border border-purple-500/30 overflow-hidden shadow-2xl space-y-8">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 text-xs font-mono font-bold uppercase tracking-wider">
              <Users className="w-3.5 h-3.5 text-purple-400" />
              <span>AURA COMMUNITY • GLOBAL STUDENT ECOSYSTEM</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-syne">
              Contribution Over Clout
            </h1>

            <p className="text-sm text-gray-300 leading-relaxed">
              A peer-driven knowledge network where impact is measured by how many students you lift up—not arbitrary follower counts. Ask questions, share breakthrough solutions, find co-builders, and accelerate your career.
            </p>
          </div>

          <button
            onClick={() => setShowCreateModal(true)}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-purple-500 via-indigo-600 to-purple-600 hover:from-purple-400 hover:to-indigo-500 text-white font-extrabold text-xs uppercase tracking-widest shadow-xl shadow-purple-950/50 transition-all flex items-center justify-center gap-2 shrink-0 active:scale-95"
          >
            <Plus className="w-4 h-4" />
            <span>Create Contribution</span>
          </button>
        </div>

        {/* CONTRIBUTION-FIRST METRICS BAR (How many people did I help?) */}
        <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10 font-mono">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
            <div className="text-[10px] text-gray-400 uppercase flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Students Helped</span>
            </div>
            <div className="text-2xl font-extrabold text-emerald-400">{myMetrics.studentsHelped}</div>
            <div className="text-[9px] text-gray-400">Verified peer acknowledgments</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
            <div className="text-[10px] text-gray-400 uppercase flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-purple-400" />
              <span>Helpful Answers</span>
            </div>
            <div className="text-2xl font-extrabold text-purple-300">{myMetrics.helpfulAnswers}</div>
            <div className="text-[9px] text-gray-400">Rated helpful by OP</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
            <div className="text-[10px] text-gray-400 uppercase flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-cyan-400" />
              <span>Projects Contributed</span>
            </div>
            <div className="text-2xl font-extrabold text-cyan-300">{myMetrics.projectsContributed}</div>
            <div className="text-[9px] text-gray-400">Active Co-Lab squads</div>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
            <div className="text-[10px] text-gray-400 uppercase flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>Mentorship Impact</span>
            </div>
            <div className="text-2xl font-extrabold text-amber-300">{myMetrics.mentorshipSessions}</div>
            <div className="text-[9px] text-gray-400">1:1 peer advice sessions</div>
          </div>
        </div>
      </div>

      {/* SEARCH BAR & CATEGORY/SECTION FILTER RIBBON */}
      <div className="space-y-4">
        
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search discussions, questions, code snippets, or tags (e.g. PyTorch, CERN, Calculus, SOP)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#120E22] border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono"
          />
        </div>

        {/* 7 Core Product Sections Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest shrink-0 pr-1">
            SECTIONS:
          </span>
          {SECTIONS_LIST.map((sec) => (
            <button
              key={sec}
              onClick={() => setSelectedSection(sec)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold whitespace-nowrap transition-all border ${
                selectedSection === sec
                  ? 'bg-purple-600 border-purple-400 text-white shadow-lg shadow-purple-900/30'
                  : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {sec}
            </button>
          ))}
        </div>

        {/* 10 Post Categories Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          <span className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-widest shrink-0 pr-1">
            CATEGORIES:
          </span>
          <button
            onClick={() => setSelectedCategory('All Categories')}
            className={`px-3 py-1 rounded-xl text-[11px] font-mono whitespace-nowrap transition-all border ${
              selectedCategory === 'All Categories'
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 font-bold'
                : 'bg-black/30 border-white/5 text-gray-400 hover:text-white'
            }`}
          >
            All Categories
          </button>
          {CATEGORIES_LIST.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-xl text-[11px] font-mono whitespace-nowrap transition-all border ${
                selectedCategory === cat
                  ? 'bg-purple-500/20 border-purple-400 text-purple-200 font-bold'
                  : 'bg-black/30 border-white/5 text-gray-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* MAIN CONTENT GRID: POSTS FEED & COMMUNITY SIDEBAR */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* DISCUSSIONS FEED (8 COLS) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400 border-b border-white/10 pb-3">
            <span>SHOWING {filteredPosts.length} COMMUNITY CONTRIBUTIONS</span>
            <span className="text-purple-300 font-bold">SORT BY MOST HELPFUL</span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="p-12 text-center rounded-3xl bg-[#120E22] border border-white/10 space-y-4">
              <HelpCircle className="w-10 h-10 text-gray-500 mx-auto" />
              <h3 className="text-base font-bold text-white font-syne">No posts found in this section</h3>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                Be the first student to start a discussion or post a question in this category!
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-5 py-2.5 rounded-xl bg-purple-600 text-white font-mono text-xs font-bold"
              >
                + Post Question or Discussion
              </button>
            </div>
          ) : (
            filteredPosts.map((post) => {
              const topHelpfulAnswer = post.answers.find(a => a.isMarkedHelpful) || post.answers[0];

              return (
                <div 
                  key={post.id}
                  onClick={() => setActivePostId(post.id)}
                  className="p-6 rounded-3xl bg-[#120E22] border border-purple-500/20 hover:border-purple-500/50 transition-all space-y-4 cursor-pointer shadow-xl relative group"
                >
                  {/* Category & Section Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold uppercase">
                        {post.category}
                      </span>
                      <span className="text-xs text-gray-400 font-mono">• {post.section}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                      <span>{post.createdAt}</span>
                    </div>
                  </div>

                  {/* Post Title & Excerpt */}
                  <div className="space-y-2">
                    <h2 className="text-lg sm:text-xl font-bold text-white font-syne group-hover:text-purple-300 transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-300 line-clamp-2 leading-relaxed">
                      {post.content}
                    </p>
                  </div>

                  {/* Code Snippet Preview if present */}
                  {post.codeSnippet && (
                    <div className="p-3 rounded-xl bg-black/60 border border-white/5 text-[11px] font-mono text-purple-200 overflow-x-auto max-h-24 no-scrollbar">
                      <pre><code>{post.codeSnippet}</code></pre>
                    </div>
                  )}

                  {/* Linked Project or Opportunity if attached */}
                  {post.linkedProjectTitle && (
                    <div className="p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/20 text-xs font-mono text-cyan-300 flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-cyan-400" />
                        <span>Attached Co-Lab: {post.linkedProjectTitle}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}

                  {post.linkedOpportunityTitle && (
                    <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-xs font-mono text-emerald-300 flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                        <span>Attached Opportunity: {post.linkedOpportunityTitle}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  )}

                  {/* Author Spotlight (Contribution metrics over follower count) */}
                  <div className="flex items-center justify-between pt-3 border-t border-white/5 text-xs">
                    <div className="flex items-center gap-3">
                      <img 
                        src={post.authorAvatar} 
                        alt={post.authorName} 
                        className="w-8 h-8 rounded-full border border-purple-400 object-cover"
                      />
                      <div>
                        <div className="font-bold text-white flex items-center gap-1.5">
                          <span>{post.authorName}</span>
                          <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20">
                            {post.authorBadge}
                          </span>
                        </div>
                        <div className="text-[10px] text-gray-400 font-mono">
                          {post.authorUniversity} • <span className="text-purple-300 font-bold">{post.authorStudentsHelped} Students Helped</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Bar (Helpful Answers, Save, Follow, Report) */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={(e) => handleToggleSave(post.id, e)}
                        className={`p-2 rounded-xl border text-xs font-mono transition-all flex items-center gap-1 ${
                          post.isSaved 
                            ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' 
                            : 'bg-white/5 border-white/5 text-gray-400 hover:text-white'
                        }`}
                        title="Save Discussion"
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${post.isSaved ? 'fill-amber-300' : ''}`} />
                      </button>

                      <button
                        onClick={(e) => handleToggleFollow(post.id, e)}
                        className={`p-2 rounded-xl border text-xs font-mono transition-all flex items-center gap-1 ${
                          post.isFollowing 
                            ? 'bg-purple-500/20 border-purple-400 text-purple-300' 
                            : 'bg-white/5 border-white/5 text-gray-400 hover:text-white'
                        }`}
                        title="Follow Discussion"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">{post.isFollowing ? 'Following' : 'Follow'}</span>
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setReportingPostId(post.id);
                        }}
                        className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 border border-white/5 hover:border-rose-500/30 text-gray-400 hover:text-rose-300 transition-all"
                        title="Report Violation"
                      >
                        <Flag className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Top Helpful Answer Card Teaser */}
                  {topHelpfulAnswer && (
                    <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5 text-xs space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono">
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>TOP HELPFUL RESPONSE by {topHelpfulAnswer.authorName} ({topHelpfulAnswer.authorStudentsHelped} Helped)</span>
                        </span>
                        <span className="text-amber-400 font-bold">+{topHelpfulAnswer.helpfulCount} Helpful Votes</span>
                      </div>
                      <p className="text-gray-300 line-clamp-2 text-[11px] italic">
                        "{topHelpfulAnswer.content}"
                      </p>
                    </div>
                  )}

                  {/* Footer Stats Bar */}
                  <div className="flex items-center justify-between text-xs font-mono text-gray-400 pt-1">
                    <span className="flex items-center gap-1 text-purple-300 font-bold">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{post.answers.length} Helpful Answers</span>
                    </span>
                    <span>{post.viewsCount} Views</span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* COMMUNITY SIDEBAR (4 COLS) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Top Peer Contributors Leaderboard (Contribution over Followers) */}
          <div className="p-6 rounded-3xl bg-[#120E22] border border-purple-500/20 space-y-5 shadow-xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-wider block">COMMUNITY IMPACT</span>
                <h3 className="text-sm font-bold text-white font-syne">Top Peer Contributors</h3>
              </div>
              <Award className="w-5 h-5 text-amber-400" />
            </div>

            <p className="text-[11px] text-gray-400 leading-snug">
              Ranked strictly by verified student help marks and peer mentorship contributions.
            </p>

            <div className="space-y-3">
              {[
                { name: 'Dr. Marcus Vance', helped: 184, university: 'Stanford AI Lab', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', badge: '#1 Peer Guide' },
                { name: 'Elena Rostova', helped: 156, university: 'CERN & MIT', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200', badge: '#2 Peer Guide' },
                { name: 'David Kalu', helped: 112, university: 'Imperial College', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200', badge: '#3 Peer Guide' },
                { name: 'Kovacs Zoltan', helped: 89, university: 'TU Munich', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200', badge: '#4 Peer Guide' }
              ].map((c, i) => (
                <div key={i} className="p-3 rounded-2xl bg-white/5 border border-white/5 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-3">
                    <img src={c.avatar} alt={c.name} className="w-8 h-8 rounded-full border border-purple-400 object-cover" />
                    <div>
                      <div className="font-bold text-white font-sans text-xs">{c.name}</div>
                      <div className="text-[10px] text-gray-400">{c.university}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-extrabold text-emerald-400 block">{c.helped}</span>
                    <span className="text-[9px] text-gray-400">Helped</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guidelines & Integrity Card */}
          <div className="p-6 rounded-3xl bg-[#120E22] border border-emerald-500/20 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>AURA COMMUNITY GUIDELINES</span>
            </div>
            <ul className="text-xs text-gray-300 space-y-2 font-mono list-disc list-inside">
              <li>No AI-generated slop or unverified hallucinated code.</li>
              <li>Always give constructive, actionable feedback to peers.</li>
              <li>Respect academic integrity and copyright.</li>
              <li>Moderation response time guaranteed under 2 hours.</li>
            </ul>
          </div>

        </div>

      </div>

      {/* EXPANDED POST DETAIL MODAL */}
      {activePost && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#120E26] border border-purple-500/40 rounded-3xl p-6 sm:p-8 max-w-3xl w-full space-y-6 shadow-2xl relative my-8">
            
            <button
              onClick={() => setActivePostId(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white p-2 rounded-full bg-white/5 hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Post Header */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-400 text-purple-300 text-[10px] font-mono font-bold uppercase">
                  {activePost.category}
                </span>
                <span className="text-xs font-mono text-gray-400">• {activePost.section}</span>
              </div>

              <h2 className="text-2xl font-bold text-white font-syne">{activePost.title}</h2>

              <div className="flex items-center gap-3 pt-1 border-b border-white/10 pb-4 text-xs">
                <img src={activePost.authorAvatar} alt={activePost.authorName} className="w-9 h-9 rounded-full border border-purple-400 object-cover" />
                <div>
                  <div className="font-bold text-white">{activePost.authorName}</div>
                  <div className="text-[10px] text-gray-400 font-mono">
                    {activePost.authorUniversity} • <span className="text-emerald-400 font-bold">{activePost.authorStudentsHelped} Students Helped</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Post Content Body */}
            <div className="space-y-4 text-sm text-gray-200 leading-relaxed font-sans">
              <p className="whitespace-pre-line">{activePost.content}</p>

              {activePost.codeSnippet && (
                <div className="p-4 rounded-2xl bg-black/80 border border-white/10 text-xs font-mono text-purple-200 overflow-x-auto">
                  <pre><code>{activePost.codeSnippet}</code></pre>
                </div>
              )}
            </div>

            {/* Helpful Answers Section */}
            <div className="space-y-4 pt-4 border-t border-white/10">
              <h3 className="text-base font-bold text-white font-syne flex items-center justify-between">
                <span>Helpful Responses ({activePost.answers.length})</span>
                <span className="text-xs font-mono text-gray-400">Marked as helpful by peers</span>
              </h3>

              <div className="space-y-4">
                {activePost.answers.map((ans) => (
                  <div 
                    key={ans.id} 
                    className={`p-4 rounded-2xl border space-y-3 ${
                      ans.isMarkedHelpful 
                        ? 'bg-emerald-500/10 border-emerald-500/40' 
                        : 'bg-white/5 border-white/5'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2.5">
                        <img src={ans.authorAvatar} alt={ans.authorName} className="w-7 h-7 rounded-full border border-white/30 object-cover" />
                        <div>
                          <span className="font-bold text-white font-sans">{ans.authorName}</span>
                          <span className="text-[9px] font-mono text-gray-400 ml-2">{ans.authorUniversity}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleToggleHelpfulAnswer(activePost.id, ans.id)}
                        className={`px-3 py-1 rounded-full font-mono text-[10px] font-bold transition-all flex items-center gap-1.5 ${
                          ans.isMarkedHelpful
                            ? 'bg-emerald-500 text-black shadow-md'
                            : 'bg-white/10 text-gray-300 hover:bg-white/20'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{ans.isMarkedHelpful ? 'Helpful Answer Verified' : 'Mark as Helpful'}</span>
                      </button>
                    </div>

                    <p className="text-xs text-gray-200 leading-relaxed font-sans">{ans.content}</p>

                    {ans.codeSnippet && (
                      <div className="p-3 rounded-xl bg-black/80 border border-white/5 text-[11px] font-mono text-emerald-300 overflow-x-auto">
                        <pre><code>{ans.codeSnippet}</code></pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Add Answer Box */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3 pt-3">
                <div className="text-xs font-mono font-bold text-purple-300 uppercase">Write a Helpful Answer to Peer</div>
                <textarea
                  rows={3}
                  value={newAnswerText}
                  onChange={(e) => setNewAnswerText(e.target.value)}
                  placeholder="Share clear, constructive guidance or code solution..."
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 font-sans"
                />
                <input
                  type="text"
                  value={newAnswerCode}
                  onChange={(e) => setNewAnswerCode(e.target.value)}
                  placeholder="Optional code snippet or formula..."
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-purple-200 placeholder-gray-500 focus:outline-none focus:border-purple-500 font-mono"
                />
                <button
                  onClick={() => handleAddAnswer(activePost.id)}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono font-bold text-xs transition-all flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post Helpful Answer</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* CREATE CONTRIBUTION MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#140F2A] border border-purple-500/40 rounded-3xl p-6 sm:p-8 max-w-xl w-full space-y-5 shadow-2xl relative">
            
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white font-syne">Create Community Contribution</h2>
              <p className="text-xs text-gray-300">
                Share a question, study resource, success story, or collaboration request with the global student community.
              </p>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-4 font-mono text-xs">
              <div className="space-y-1">
                <label className="text-gray-400 uppercase text-[10px]">Title / Main Question</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. How to optimize multi-agent LLM routing latency in Python?"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-gray-400 uppercase text-[10px]">Category (10 Options)</label>
                  <select
                    value={newCategory}
                    onChange={(e: any) => setNewCategory(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0F0A21] border border-white/10 text-white focus:outline-none focus:border-purple-500"
                  >
                    {CATEGORIES_LIST.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-400 uppercase text-[10px]">Section (7 Options)</label>
                  <select
                    value={newSection}
                    onChange={(e: any) => setNewSection(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#0F0A21] border border-white/10 text-white focus:outline-none focus:border-purple-500"
                  >
                    {SECTIONS_LIST.filter(s => s !== 'All Sections').map(sec => (
                      <option key={sec} value={sec}>{sec}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-gray-400 uppercase text-[10px]">Detailed Explanation / Context</label>
                <textarea
                  rows={4}
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  placeholder="Provide complete context, what you have already tried, and exact details..."
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500 font-sans"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-400 uppercase text-[10px]">Optional Code Snippet</label>
                <textarea
                  rows={2}
                  value={newCodeSnippet}
                  onChange={(e) => setNewCodeSnippet(e.target.value)}
                  placeholder="Paste relevant code snippet or formula here..."
                  className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-purple-200 focus:outline-none focus:border-purple-500 font-mono text-[11px]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-400 uppercase text-[10px]">Tags (Comma Separated)</label>
                <input
                  type="text"
                  value={newTagsString}
                  onChange={(e) => setNewTagsString(e.target.value)}
                  placeholder="e.g. PyTorch, Quantum, Calculus, Career"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold"
                >
                  Publish Contribution
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* REPORTING MODAL */}
      {reportingPostId && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#180E24] border border-rose-500/40 rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-5 shadow-2xl relative">
            <div className="flex items-center gap-2 text-rose-400 font-mono text-xs font-bold">
              <AlertTriangle className="w-5 h-5" />
              <span>AURA COMMUNITY MODERATION REPORT</span>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-white font-syne">Report Content Violation</h3>
              <p className="text-xs text-gray-300">
                Help maintain high quality across AURA. Select the rule violation below:
              </p>
            </div>

            {reportSuccessMessage ? (
              <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono">
                {reportSuccessMessage}
              </div>
            ) : (
              <div className="space-y-4 font-mono text-xs">
                <div className="space-y-2">
                  {[
                    'Plagiarism / Unverified AI Slop',
                    'Incorrect or Misleading Technical Advice',
                    'Spam, Promotion or Affiliate Link',
                    'Harassment or Disrespectful Behavior',
                    'Academic Dishonesty / Exam Leak'
                  ].map((r) => (
                    <label 
                      key={r} 
                      onClick={() => setReportReason(r)}
                      className={`p-3 rounded-xl border flex items-center gap-3 cursor-pointer ${
                        reportReason === r 
                          ? 'bg-rose-500/20 border-rose-500 text-white' 
                          : 'bg-white/5 border-white/5 text-gray-400'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="reason" 
                        checked={reportReason === r} 
                        onChange={() => {}} 
                        className="text-rose-500 focus:ring-0"
                      />
                      <span>{r}</span>
                    </label>
                  ))}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => setReportingPostId(null)}
                    className="flex-1 py-2.5 rounded-xl bg-white/5 text-gray-300 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleConfirmReport}
                    className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold"
                  >
                    Submit Report
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
        </>
      )}

    </div>
  );
};
