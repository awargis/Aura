import React, { useState } from 'react';
import { 
  PassportData, 
  PrivacySetting, 
  EducationItem, 
  PassportSkillItem, 
  PassportProjectItem, 
  AchievementItem, 
  CompetitionItem, 
  ResearchItem, 
  CertificationItem, 
  ExperienceItem, 
  CommunityContributionItem, 
  CareerGoalItem 
} from '../types';
import { 
  ShieldCheck, 
  Award, 
  Zap, 
  Share2, 
  Check, 
  ExternalLink, 
  QrCode, 
  Building2, 
  MapPin, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  Lock, 
  Eye, 
  Globe, 
  Users, 
  UserCheck, 
  Plus, 
  Target, 
  Compass, 
  Code2, 
  Trophy, 
  FlaskConical, 
  Briefcase, 
  HeartHandshake, 
  Lightbulb, 
  Layers, 
  ShieldAlert, 
  Info, 
  Clock, 
  X, 
  AlertCircle, 
  ChevronRight,
  TrendingUp,
  FileCheck
} from 'lucide-react';

interface PassportTabProps {
  passport: PassportData;
}

type ViewMode = 'dimensions' | 'sections';
type VerificationFilter = 'all' | 'verified' | 'unverified';

const PRIVACY_OPTIONS: { level: PrivacySetting; label: string; icon: React.ReactNode; desc: string }[] = [
  { level: 'Public', label: 'Public', icon: <Globe className="w-3.5 h-3.5 text-emerald-400" />, desc: 'Visible to anyone on the web and external recruiters' },
  { level: 'Community', label: 'Community', icon: <Building2 className="w-3.5 h-3.5 text-cyan-400" />, desc: 'Visible to verified university students across the AURA network' },
  { level: 'Connections', label: 'Connections', icon: <Users className="w-3.5 h-3.5 text-purple-400" />, desc: 'Visible only to accepted student peers and mentors' },
  { level: 'Private', label: 'Private', icon: <Lock className="w-3.5 h-3.5 text-amber-400" />, desc: 'Visible exclusively to you' },
];

export const PassportTab: React.FC<PassportTabProps> = ({ passport: initialPassport }) => {
  const [passport, setPassport] = useState<PassportData>(initialPassport);
  
  // Navigation & Filtering
  const [viewMode, setViewMode] = useState<ViewMode>('dimensions');
  const [selectedDimension, setSelectedDimension] = useState<string>('know');
  const [activeSectionJump, setActiveSectionJump] = useState<string>('all');
  const [verificationFilter, setVerificationFilter] = useState<VerificationFilter>('all');

  // Privacy preview switcher
  const [previewAudience, setPreviewAudience] = useState<PrivacySetting>('Public');
  const [isEditingPrivacy, setIsEditingPrivacy] = useState(false);

  // Modals
  const [showQRModal, setShowQRModal] = useState(false);
  const [showAddEntryModal, setShowAddEntryModal] = useState(false);
  const [addEntryCategory, setAddEntryCategory] = useState<string>('skill');
  const [requestVerifyModalItem, setRequestVerifyModalItem] = useState<{ title: string; category: string } | null>(null);
  const [copied, setCopied] = useState(false);

  // Add entry form state
  const [newTitle, setNewTitle] = useState('');
  const [newOrg, setNewOrg] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newIsVerified, setNewIsVerified] = useState(false);
  const [newVerifyHash, setNewVerifyHash] = useState('');
  const [newPrivacy, setNewPrivacy] = useState<PrivacySetting>('Public');

  // Verification helper function checking if an item is visible for current preview audience
  const isVisibleForAudience = (itemPrivacy: PrivacySetting) => {
    const hierarchy: Record<PrivacySetting, number> = {
      'Public': 1,
      'Community': 2,
      'Connections': 3,
      'Private': 4
    };
    return hierarchy[itemPrivacy] <= hierarchy[previewAudience];
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://aura.ecosystem/passport/${passport.studentId}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleGlobalPrivacyChange = (newPrivacy: PrivacySetting) => {
    setPassport(prev => ({
      ...prev,
      defaultPrivacy: newPrivacy
    }));
  };

  const handleAddEntrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    if (addEntryCategory === 'skill') {
      const newSkillItem: PassportSkillItem = {
        id: `sk-${Date.now()}`,
        skill: newTitle,
        category: 'AI & Data Science',
        level: 'Proficient',
        isVerified: newIsVerified,
        verifiedBy: newIsVerified ? (newOrg || 'Peer Verification') : undefined,
        verifyHash: newIsVerified ? (newVerifyHash || `0x${Math.random().toString(16).slice(2, 10)}`) : undefined,
        endorsementsCount: 1,
        privacy: newPrivacy
      };
      setPassport(prev => ({
        ...prev,
        skills: [newSkillItem, ...(prev.skills || [])]
      }));
    } else if (addEntryCategory === 'project') {
      const newProjectItem: PassportProjectItem = {
        id: `proj-${Date.now()}`,
        title: newTitle,
        role: newOrg || 'Lead Builder',
        problemStatement: newDesc || 'Solving key student challenges.',
        description: newDesc,
        techStack: ['TypeScript', 'Python'],
        isVerified: newIsVerified,
        verifiedBy: newIsVerified ? 'AURA Co-Lab Review' : undefined,
        verifyHash: newIsVerified ? `0x${Math.random().toString(16).slice(2, 10)}` : undefined,
        privacy: newPrivacy
      };
      setPassport(prev => ({
        ...prev,
        projects: [newProjectItem, ...(prev.projects || [])]
      }));
    } else if (addEntryCategory === 'achievement') {
      const newAch: AchievementItem = {
        id: `ach-${Date.now()}`,
        title: newTitle,
        organization: newOrg || 'AURA Platform',
        date: '2026',
        description: newDesc,
        isVerified: newIsVerified,
        verifyHash: newIsVerified ? `0x${Math.random().toString(16).slice(2, 10)}` : undefined,
        privacy: newPrivacy
      };
      setPassport(prev => ({
        ...prev,
        achievements: [newAch, ...(prev.achievements || [])]
      }));
    }

    setShowAddEntryModal(false);
    setNewTitle('');
    setNewOrg('');
    setNewDesc('');
    setNewIsVerified(false);
    setNewVerifyHash('');
    alert(`New entry added to your living AURA Passport under ${addEntryCategory.toUpperCase()}!`);
  };

  // Helper stats
  const totalItemsCount = 
    (passport.skills?.length || 0) +
    (passport.projects?.length || 0) +
    (passport.achievements?.length || 0) +
    (passport.competitions?.length || 0) +
    (passport.research?.length || 0) +
    (passport.certifications?.length || 0) +
    (passport.experience?.length || 0) +
    (passport.education?.length || 0) +
    (passport.communityContributions?.length || 0);

  const verifiedItemsCount = 
    (passport.skills?.filter(s => s.isVerified).length || 0) +
    (passport.projects?.filter(p => p.isVerified).length || 0) +
    (passport.achievements?.filter(a => a.isVerified).length || 0) +
    (passport.competitions?.filter(c => c.isVerified).length || 0) +
    (passport.research?.filter(r => r.isVerified).length || 0) +
    (passport.certifications?.filter(c => c.isVerified).length || 0) +
    (passport.experience?.filter(e => e.isVerified).length || 0) +
    (passport.education?.filter(ed => ed.isVerified).length || 0) +
    (passport.communityContributions?.filter(cc => cc.isVerified).length || 0);

  const verificationRatio = totalItemsCount > 0 ? Math.round((verifiedItemsCount / totalItemsCount) * 100) : 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      
      {/* Top Banner: Living Identity Passport Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#17102D] via-[#211642] to-[#110D26] border border-purple-500/30 relative overflow-hidden shadow-2xl space-y-6">
        <div className="aura-orb-1 opacity-25" />

        {/* Top Controls: Privacy Mode & Preview Audience */}
        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-[11px] font-mono font-bold uppercase flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              EVOLVING DIGITAL IDENTITY
            </span>
            <span className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono font-bold">
              ID: {passport.studentId}
            </span>
          </div>

          {/* Privacy Level Selector & Preview Mode */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-white/5 border border-white/10">
              <Eye className="w-3.5 h-3.5 text-amber-400" />
              <span className="text-gray-400 font-mono text-[11px]">Preview As:</span>
              <select
                value={previewAudience}
                onChange={(e) => setPreviewAudience(e.target.value as PrivacySetting)}
                className="bg-transparent text-white font-bold font-mono text-xs focus:outline-none cursor-pointer"
              >
                <option value="Public" className="bg-[#17102D] text-white">Public Visitor 🌐</option>
                <option value="Community" className="bg-[#17102D] text-white">University Community 🏛️</option>
                <option value="Connections" className="bg-[#17102D] text-white">Connected Peers 🤝</option>
                <option value="Private" className="bg-[#17102D] text-white">Owner View (Private) 🔒</option>
              </select>
            </div>

            <button
              onClick={() => setIsEditingPrivacy(!isEditingPrivacy)}
              className="px-3.5 py-1.5 rounded-2xl bg-purple-500/20 hover:bg-purple-500/30 text-purple-300 border border-purple-500/40 font-mono font-bold text-xs transition-all flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-purple-400" />
              <span>Privacy Settings</span>
            </button>
          </div>
        </div>

        {/* Passport Profile Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative shrink-0">
              <img 
                src={passport.avatarUrl} 
                alt={passport.name} 
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl object-cover border-2 border-purple-400 shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 p-1.5 rounded-xl bg-cyan-400 text-black shadow-lg" title="AURA Verified Student Identity">
                <ShieldCheck className="w-4 h-4 stroke-[3]" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{passport.name}</h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  VERIFIED STUDENT
                </span>
              </div>

              <p className="text-xs text-purple-300 font-mono font-medium">
                {passport.handle} • {passport.aboutMe?.headline || passport.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-300 pt-1 font-mono">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-purple-400" />
                  {passport.university}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  {passport.location}
                </span>
                <span>•</span>
                <span className="text-amber-300 font-bold">
                  {passport.degree} ({passport.gradYear})
                </span>
              </div>
            </div>
          </div>

          {/* Impact Score & Quick Actions */}
          <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-3 shrink-0">
            <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-purple-500/20 to-cyan-500/20 border border-amber-500/40 text-amber-300 shadow-xl">
              <Zap className="w-6 h-6 text-amber-400 fill-amber-400 shrink-0" />
              <div>
                <div className="text-2xl font-extrabold font-mono leading-none">{passport.impactPoints.toLocaleString()}</div>
                <div className="text-[10px] text-amber-200/90 font-mono uppercase tracking-wider">AURA Impact Score • Top #{passport.globalRank}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowAddEntryModal(true)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-black font-extrabold text-xs transition-all flex items-center gap-1.5 shadow-lg shadow-amber-500/20"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Add Entry</span>
              </button>

              <button
                onClick={() => setShowQRModal(true)}
                className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-all flex items-center gap-1.5"
              >
                <QrCode className="w-4 h-4 text-cyan-400" />
                <span>QR Pass</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-all flex items-center gap-1.5 shadow-lg shadow-purple-600/30"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Share2 className="w-4 h-4" />}
                <span>{copied ? "Copied!" : "Share"}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Global Privacy Control Panel (Expandable) */}
        {isEditingPrivacy && (
          <div className="p-5 rounded-2xl bg-black/40 border border-purple-500/30 space-y-4 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                <Lock className="w-4 h-4 text-amber-400" />
                GLOBAL PASSPORT PRIVACY CONTROLS
              </h3>
              <button onClick={() => setIsEditingPrivacy(false)} className="text-xs text-gray-400 hover:text-white">Close ✕</button>
            </div>

            <p className="text-xs text-gray-300">
              Set default visibility for your student passport. Individual sections and items can also have custom privacy levels.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PRIVACY_OPTIONS.map((opt) => (
                <button
                  key={opt.level}
                  onClick={() => handleGlobalPrivacyChange(opt.level)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    passport.defaultPrivacy === opt.level
                      ? 'bg-purple-600/30 border-purple-400 text-white font-bold'
                      : 'bg-white/5 border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center gap-2 font-mono text-xs mb-1">
                    {opt.icon}
                    <span>{opt.label}</span>
                  </div>
                  <p className="text-[10px] text-gray-400 font-sans leading-tight">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Verification Integrity Notice & Growth Pulse Bar */}
      <div className="p-5 rounded-3xl bg-[#140E24] border border-cyan-500/30 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 shrink-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                CRYPTOGRAPHIC CREDENTIAL INTEGRITY
              </h3>
              <p className="text-xs text-gray-300">
                AURA strictly distinguishes verified credentials from self-reported claims. Unverified entries require proof hashes or peer attestations.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0 font-mono text-xs">
            <div className="text-center p-2 rounded-xl bg-white/5 border border-white/5">
              <span className="text-emerald-400 font-bold block">{verificationRatio}% Verified</span>
              <span className="text-[9px] text-gray-400 uppercase">Verification Index</span>
            </div>
            <div className="text-center p-2 rounded-xl bg-white/5 border border-white/5">
              <span className="text-cyan-300 font-bold block">{verifiedItemsCount} of {totalItemsCount}</span>
              <span className="text-[9px] text-gray-400 uppercase">Attested Claims</span>
            </div>
          </div>

        </div>

        {/* Verification Filter Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-gray-400 font-mono text-[11px] font-bold">Filter Items:</span>
            <button
              onClick={() => setVerificationFilter('all')}
              className={`px-3 py-1 rounded-xl font-mono text-xs transition-all ${
                verificationFilter === 'all'
                  ? 'bg-purple-600 text-white font-bold'
                  : 'bg-white/5 text-gray-400 hover:text-white'
              }`}
            >
              All Items ({totalItemsCount})
            </button>
            <button
              onClick={() => setVerificationFilter('verified')}
              className={`px-3 py-1 rounded-xl font-mono text-xs transition-all flex items-center gap-1 ${
                verificationFilter === 'verified'
                  ? 'bg-emerald-500 text-black font-extrabold'
                  : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Verified Only ({verifiedItemsCount})</span>
            </button>
            <button
              onClick={() => setVerificationFilter('unverified')}
              className={`px-3 py-1 rounded-xl font-mono text-xs transition-all flex items-center gap-1 ${
                verificationFilter === 'unverified'
                  ? 'bg-amber-500 text-black font-extrabold'
                  : 'bg-amber-500/10 text-amber-300 border border-amber-500/20'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              <span>Self-Reported ({totalItemsCount - verifiedItemsCount})</span>
            </button>
          </div>

          {/* View Mode Switcher: Growth Dimensions vs 12 Complete Sections */}
          <div className="flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/10">
            <button
              onClick={() => setViewMode('dimensions')}
              className={`px-3.5 py-1.5 rounded-xl font-mono text-xs transition-all flex items-center gap-1.5 ${
                viewMode === 'dimensions'
                  ? 'bg-amber-500 text-black font-extrabold shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>5 Growth Dimensions</span>
            </button>
            <button
              onClick={() => setViewMode('sections')}
              className={`px-3.5 py-1.5 rounded-xl font-mono text-xs transition-all flex items-center gap-1.5 ${
                viewMode === 'sections'
                  ? 'bg-purple-600 text-white font-bold shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>12 Complete Sections</span>
            </button>
          </div>
        </div>

      </div>

      {/* VIEW MODE A: 5 CORE GROWTH DIMENSIONS */}
      {viewMode === 'dimensions' && (
        <div className="space-y-8">
          
          {/* Dimension Selector Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { id: 'know', title: "What I Know", icon: <Lightbulb className="w-4 h-4 text-amber-400" />, desc: "Skills, Education & Certs" },
              { id: 'built', title: "What I've Built", icon: <Code2 className="w-4 h-4 text-cyan-400" />, desc: "Projects & Research" },
              { id: 'achieved', title: "What I've Achieved", icon: <Trophy className="w-4 h-4 text-amber-300" />, desc: "Competitions & Honors" },
              { id: 'contributed', title: "What I've Contributed", icon: <HeartHandshake className="w-4 h-4 text-emerald-400" />, desc: "Mentorship & Open Source" },
              { id: 'exploring', title: "What I'm Exploring", icon: <Compass className="w-4 h-4 text-purple-400" />, desc: "Research Radar & Goals" },
            ].map((dim) => {
              const isActive = selectedDimension === dim.id;
              return (
                <button
                  key={dim.id}
                  onClick={() => setSelectedDimension(dim.id)}
                  className={`p-4 rounded-2xl text-left transition-all border ${
                    isActive
                      ? 'bg-gradient-to-br from-purple-900/40 via-purple-800/30 to-[#140E26] border-purple-400 text-white shadow-xl'
                      : 'bg-[#120D22] border-white/10 text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    {dim.icon}
                    <span className="font-mono text-xs font-bold text-white">{dim.title}</span>
                  </div>
                  <p className="text-[10px] text-gray-400 font-sans">{dim.desc}</p>
                </button>
              );
            })}
          </div>

          {/* Dimension Content Panels */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-purple-500/30 space-y-8">
            
            {/* DIMENSION 1: WHAT I KNOW */}
            {selectedDimension === 'know' && (
              <div className="space-y-8 animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-amber-400" />
                      WHAT I KNOW — Mastery & Credentials
                    </h3>
                    <p className="text-xs text-gray-300">Verified domain knowledge, verified skill graphs, academic foundations, and certifications.</p>
                  </div>
                </div>

                {/* Verified Skills Grid */}
                <div className="space-y-4">
                  <h4 className="text-xs font-mono uppercase font-bold text-cyan-300 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    Skills & Mastered Domains
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(passport.skills || [])
                      .filter(s => verificationFilter === 'all' || (verificationFilter === 'verified' ? s.isVerified : !s.isVerified))
                      .filter(s => isVisibleForAudience(s.privacy))
                      .map((sk) => (
                        <div 
                          key={sk.id} 
                          className={`p-4 rounded-2xl border transition-all ${
                            sk.isVerified 
                              ? 'bg-gradient-to-r from-[#17112E] to-[#120E24] border-cyan-500/30 shadow-lg' 
                              : 'bg-white/5 border-amber-500/30 border-dashed'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-white">{sk.skill}</span>
                                <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold">
                                  {sk.level}
                                </span>
                              </div>
                              <span className="text-[10px] text-gray-400 font-mono block mt-0.5">{sk.category}</span>
                            </div>

                            {/* Verification Badge */}
                            {sk.isVerified ? (
                              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono font-bold flex items-center gap-1 shrink-0">
                                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                                Verified
                              </span>
                            ) : (
                              <button 
                                onClick={() => setRequestVerifyModalItem({ title: sk.skill, category: 'Skill' })}
                                className="px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-mono font-bold flex items-center gap-1 shrink-0 hover:bg-amber-500/25"
                              >
                                <Info className="w-3 h-3 text-amber-400" />
                                Self-Reported (Add Proof)
                              </button>
                            )}
                          </div>

                          {sk.isVerified && sk.verifiedBy && (
                            <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-400">
                              <span className="text-purple-300">Verified by: {sk.verifiedBy}</span>
                              <span className="text-cyan-400 text-[10px]">{sk.verifyHash || '0x88F2...'}</span>
                            </div>
                          )}
                        </div>
                      ))}
                  </div>
                </div>

                {/* Education & Certifications */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  
                  {/* Education */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase font-bold text-purple-300 flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      Education & Academics
                    </h4>

                    {(passport.education || []).map((edu) => (
                      <div key={edu.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="text-sm font-bold text-white">{edu.institution}</h5>
                            <p className="text-xs text-purple-300 font-mono">{edu.degree} in {edu.fieldOfStudy}</p>
                          </div>
                          <span className="text-[10px] font-mono text-gray-400">{edu.startYear} - {edu.endYear}</span>
                        </div>
                        {edu.gpa && <p className="text-xs text-emerald-300 font-mono">GPA: {edu.gpa}</p>}
                        {edu.isVerified && (
                          <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 pt-1">
                            <CheckCircle2 className="w-3 h-3" />
                            Verified by {edu.verifiedBy}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Certifications */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase font-bold text-amber-300 flex items-center gap-2">
                      <Award className="w-4 h-4" />
                      Certifications
                    </h4>

                    {(passport.certifications || []).map((cert) => (
                      <div key={cert.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="text-sm font-bold text-white">{cert.title}</h5>
                            <p className="text-xs text-amber-300 font-mono">{cert.issuer}</p>
                          </div>
                          <span className="text-[10px] font-mono text-gray-400">{cert.date}</span>
                        </div>
                        <div className="text-[10px] font-mono text-cyan-300 pt-1 flex items-center justify-between">
                          <span>Hash: {cert.verifyHash}</span>
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            )}

            {/* DIMENSION 2: WHAT I'VE BUILT */}
            {selectedDimension === 'built' && (
              <div className="space-y-8 animate-in fade-in">
                <div>
                  <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-cyan-400" />
                    WHAT I'VE BUILT — Code, Research & Prototypes
                  </h3>
                  <p className="text-xs text-gray-300">Functional systems, open-source repositories, preprints, and research papers.</p>
                </div>

                {/* Projects */}
                <div className="space-y-4">
                  <h4 className="text-xs font-mono uppercase font-bold text-cyan-300 flex items-center gap-2">
                    <Code2 className="w-4 h-4" />
                    Projects & Systems
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(passport.projects || [])
                      .filter(p => verificationFilter === 'all' || (verificationFilter === 'verified' ? p.isVerified : !p.isVerified))
                      .filter(p => isVisibleForAudience(p.privacy))
                      .map((proj) => (
                        <div key={proj.id} className={`p-5 rounded-2xl border space-y-3 ${
                          proj.isVerified ? 'bg-[#16102A] border-cyan-500/30' : 'bg-white/5 border-amber-500/30 border-dashed'
                        }`}>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <h5 className="text-sm font-bold text-white">{proj.title}</h5>
                              <span className="text-xs text-purple-300 font-mono">{proj.role}</span>
                            </div>
                            {proj.isVerified ? (
                              <span className="px-2.5 py-1 rounded-xl bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold flex items-center gap-1">
                                <ShieldCheck className="w-3 h-3" /> Verified
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-xl bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold">
                                Self-Reported
                              </span>
                            )}
                          </div>

                          <p className="text-xs text-gray-300 line-clamp-3">{proj.problemStatement || proj.description}</p>

                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {proj.techStack.map((tech, tIdx) => (
                              <span key={tIdx} className="px-2 py-0.5 rounded-md bg-white/10 text-cyan-200 text-[10px] font-mono">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Research Papers */}
                <div className="space-y-4 pt-4">
                  <h4 className="text-xs font-mono uppercase font-bold text-purple-300 flex items-center gap-2">
                    <FlaskConical className="w-4 h-4" />
                    Research Papers & Publications
                  </h4>

                  <div className="space-y-3">
                    {(passport.research || []).map((res) => (
                      <div key={res.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h5 className="text-sm font-bold text-white">{res.title}</h5>
                            <p className="text-xs text-purple-300 font-mono">{res.role} • {res.venue}</p>
                          </div>
                          <span className="text-xs font-mono text-gray-400">{res.date}</span>
                        </div>
                        <p className="text-xs text-gray-300 italic">"{res.abstract}"</p>
                        {res.doiOrArxiv && (
                          <div className="text-[10px] font-mono text-cyan-300 pt-1 flex items-center justify-between">
                            <span>Identifier: {res.doiOrArxiv}</span>
                            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* DIMENSION 3: WHAT I'VE ACHIEVED */}
            {selectedDimension === 'achieved' && (
              <div className="space-y-8 animate-in fade-in">
                <div>
                  <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-amber-400" />
                    WHAT I'VE ACHIEVED — Competitions, Awards & Honors
                  </h3>
                  <p className="text-xs text-gray-300">Hackathons won, global honors, awards, and rank distinctions.</p>
                </div>

                {/* Competitions */}
                <div className="space-y-4">
                  <h4 className="text-xs font-mono uppercase font-bold text-amber-300 flex items-center gap-2">
                    <Trophy className="w-4 h-4" />
                    Hackathons & Competitions
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(passport.competitions || []).map((comp) => (
                      <div key={comp.id} className="p-5 rounded-2xl bg-gradient-to-br from-amber-950/30 to-[#120E24] border border-amber-500/30 space-y-2">
                        <div className="flex justify-between items-start">
                          <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold">
                            {comp.placement}
                          </span>
                          <span className="text-[10px] font-mono text-gray-400">{comp.date}</span>
                        </div>
                        <h5 className="text-sm font-bold text-white">{comp.competitionName}</h5>
                        <p className="text-xs text-gray-300 font-mono">Organized by {comp.organizer}</p>
                        {comp.prize && <p className="text-xs text-emerald-300 font-bold font-mono">Prize: {comp.prize}</p>}
                        {comp.isVerified && (
                          <div className="text-[10px] font-mono text-cyan-300 pt-1 flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                            Verified Competition Result
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div className="space-y-4 pt-4">
                  <h4 className="text-xs font-mono uppercase font-bold text-purple-300 flex items-center gap-2">
                    <Award className="w-4 h-4" />
                    Honors & Distinction Badges
                  </h4>

                  <div className="space-y-3">
                    {(passport.achievements || []).map((ach) => (
                      <div key={ach.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                        <div className="flex items-center justify-between">
                          <h5 className="text-sm font-bold text-white">{ach.title}</h5>
                          <span className="text-xs font-mono text-gray-400">{ach.date}</span>
                        </div>
                        <p className="text-xs text-purple-300">{ach.organization}</p>
                        <p className="text-xs text-gray-300">{ach.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* DIMENSION 4: WHAT I'VE CONTRIBUTED */}
            {selectedDimension === 'contributed' && (
              <div className="space-y-8 animate-in fade-in">
                <div>
                  <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <HeartHandshake className="w-5 h-5 text-emerald-400" />
                    WHAT I'VE CONTRIBUTED — Mentorship, Open Source & Impact
                  </h3>
                  <p className="text-xs text-gray-300">Peer teaching, open datasets, community leadership, and impact points ledger.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Community Contributions */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase font-bold text-emerald-300 flex items-center gap-2">
                      <HeartHandshake className="w-4 h-4" />
                      Contributions Ledger
                    </h4>

                    {(passport.communityContributions || []).map((cc) => (
                      <div key={cc.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 text-[10px] font-mono uppercase font-bold">
                              {cc.category}
                            </span>
                            <h5 className="text-xs font-bold text-white mt-1">{cc.activity}</h5>
                          </div>
                          <span className="px-2.5 py-1 rounded-xl bg-amber-500/20 text-amber-300 text-xs font-mono font-bold">
                            +{cc.points} Points
                          </span>
                        </div>
                        <div className="text-[10px] font-mono text-gray-400 flex items-center justify-between pt-1">
                          <span>{cc.date}</span>
                          {cc.isVerified && <span className="text-emerald-400 flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Verified</span>}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Leadership & Experience */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase font-bold text-purple-300 flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      Leadership & Experience
                    </h4>

                    {(passport.experience || []).map((exp) => (
                      <div key={exp.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h5 className="text-sm font-bold text-white">{exp.role}</h5>
                            <p className="text-xs text-purple-300 font-mono">{exp.organization}</p>
                          </div>
                          <span className="text-[10px] font-mono text-gray-400">{exp.period}</span>
                        </div>
                        <p className="text-xs text-gray-300">{exp.description}</p>
                        {exp.keyDeliverables && (
                          <ul className="list-disc list-inside text-[11px] text-gray-400 space-y-0.5 pt-1">
                            {exp.keyDeliverables.map((d, dIdx) => (
                              <li key={dIdx}>{d}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            )}

            {/* DIMENSION 5: WHAT I'M EXPLORING */}
            {selectedDimension === 'exploring' && (
              <div className="space-y-8 animate-in fade-in">
                <div>
                  <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <Compass className="w-5 h-5 text-purple-400" />
                    WHAT I'M EXPLORING — Research Radar & Career Goals
                  </h3>
                  <p className="text-xs text-gray-300">Active learning domains, future aspirations, and career roadmap.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Interests & Research Radar */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase font-bold text-cyan-300 flex items-center gap-2">
                      <Compass className="w-4 h-4" />
                      Topics of Exploration
                    </h4>

                    <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                      <div>
                        <span className="text-[10px] font-mono uppercase font-bold text-gray-400 block mb-2">Core Domains</span>
                        <div className="flex flex-wrap gap-1.5">
                          {(passport.interests?.domains || []).map((d, dIdx) => (
                            <span key={dIdx} className="px-3 py-1 rounded-xl bg-purple-500/20 text-purple-200 text-xs font-mono">
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] font-mono uppercase font-bold text-gray-400 block mb-2">Learning Radar</span>
                        <div className="flex flex-wrap gap-1.5">
                          {(passport.interests?.learningRadar || []).map((lr, lIdx) => (
                            <span key={lIdx} className="px-3 py-1 rounded-xl bg-cyan-500/20 text-cyan-200 text-xs font-mono">
                              {lr}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Career Goals */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono uppercase font-bold text-amber-300 flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      Career Goals & Vision
                    </h4>

                    {(passport.careerGoals || []).map((cg) => (
                      <div key={cg.id} className="p-5 rounded-2xl bg-gradient-to-br from-purple-950/30 to-[#120E24] border border-purple-500/30 space-y-3">
                        <div>
                          <span className="text-[10px] font-mono text-amber-300 uppercase block font-bold">{cg.timeline} Target</span>
                          <h5 className="text-base font-bold text-white">{cg.targetRole}</h5>
                          <p className="text-xs text-purple-300 font-mono">{cg.preferredIndustry}</p>
                        </div>

                        <div className="p-3 rounded-xl bg-black/30 border border-white/5">
                          <span className="text-[10px] font-mono text-gray-400 uppercase block">Mission Statement</span>
                          <p className="text-xs text-gray-200 italic">"{cg.missionStatement}"</p>
                        </div>

                        {cg.milestones && (
                          <div className="space-y-1">
                            <span className="text-[10px] font-mono text-gray-400 uppercase block font-bold">Milestones</span>
                            <ul className="space-y-1 text-xs text-gray-300 font-mono">
                              {cg.milestones.map((m, mIdx) => (
                                <li key={mIdx} className="flex items-center gap-2">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                                  <span>{m}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            )}

          </div>
        </div>
      )}

      {/* VIEW MODE B: 12 COMPLETE SECTIONS BREAKDOWN */}
      {viewMode === 'sections' && (
        <div className="space-y-8">
          
          {/* Section Jump Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            {[
              "About Me", "Education", "Skills", "Projects", "Achievements", 
              "Competitions", "Research", "Certifications", "Experience", 
              "Interests", "Career Goals", "Community Contributions"
            ].map((sec) => (
              <button
                key={sec}
                onClick={() => {
                  const elem = document.getElementById(`sec-${sec.toLowerCase().replace(/\s+/g, '-')}`);
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-gray-300 whitespace-nowrap"
              >
                {sec}
              </button>
            ))}
          </div>

          {/* 12 Detailed Sections Stack */}
          <div className="space-y-8">
            
            {/* 1. About Me */}
            <div id="sec-about-me" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                1. ABOUT ME & ACADEMIC PHILOSOPHY
              </h3>
              <p className="text-sm text-gray-200 leading-relaxed">{passport.aboutMe?.bio || passport.bio}</p>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-1">
                <span className="text-[10px] font-mono text-purple-300 uppercase font-bold block">Academic Philosophy</span>
                <p className="text-xs text-gray-300 italic">"{passport.aboutMe?.academicPhilosophy}"</p>
              </div>
            </div>

            {/* 2. Education */}
            <div id="sec-education" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-purple-300 uppercase tracking-wider flex items-center gap-2">
                <Building2 className="w-4 h-4 text-purple-400" />
                2. EDUCATION & ACADEMIC CREDENTIALS
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(passport.education || []).map((edu) => (
                  <div key={edu.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                    <h4 className="text-sm font-bold text-white">{edu.institution}</h4>
                    <p className="text-xs text-purple-300 font-mono">{edu.degree} in {edu.fieldOfStudy}</p>
                    {edu.gpa && <p className="text-xs text-emerald-300 font-mono">GPA: {edu.gpa}</p>}
                    {edu.isVerified && <p className="text-[10px] text-emerald-400 font-mono">Verified by {edu.verifiedBy}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Skills */}
            <div id="sec-skills" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                3. SKILLS & PROFICIENCY GRAPH
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(passport.skills || []).map((sk) => (
                  <div key={sk.id} className={`p-4 rounded-2xl border ${sk.isVerified ? 'bg-white/5 border-cyan-500/30' : 'bg-white/5 border-amber-500/30 border-dashed'}`}>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold text-white">{sk.skill}</span>
                      <span className="text-xs font-mono text-purple-300">{sk.level}</span>
                    </div>
                    {sk.isVerified ? (
                      <span className="text-[10px] font-mono text-emerald-400 block mt-1">Verified: {sk.verifiedBy}</span>
                    ) : (
                      <span className="text-[10px] font-mono text-amber-300 block mt-1">Self-Reported Claim</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Projects */}
            <div id="sec-projects" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                <Code2 className="w-4 h-4 text-cyan-400" />
                4. PROJECTS & REPOSITORIES
              </h3>
              <div className="space-y-3">
                {(passport.projects || []).map((proj) => (
                  <div key={proj.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                    <h4 className="text-sm font-bold text-white">{proj.title}</h4>
                    <p className="text-xs text-purple-300 font-mono">{proj.role}</p>
                    <p className="text-xs text-gray-300">{proj.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. Achievements */}
            <div id="sec-achievements" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                5. ACHIEVEMENTS & HONORS
              </h3>
              <div className="space-y-3">
                {(passport.achievements || []).map((ach) => (
                  <div key={ach.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                    <h4 className="text-sm font-bold text-white">{ach.title}</h4>
                    <p className="text-xs text-gray-300">{ach.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. Competitions */}
            <div id="sec-competitions" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                6. COMPETITIONS & HACKATHONS
              </h3>
              <div className="space-y-3">
                {(passport.competitions || []).map((comp) => (
                  <div key={comp.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                    <span className="text-xs font-mono text-amber-300 font-bold">{comp.placement}</span>
                    <h4 className="text-sm font-bold text-white">{comp.competitionName}</h4>
                  </div>
                ))}
              </div>
            </div>

            {/* 7. Research */}
            <div id="sec-research" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-purple-300 uppercase tracking-wider flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-purple-400" />
                7. RESEARCH & PAPERS
              </h3>
              <div className="space-y-3">
                {(passport.research || []).map((res) => (
                  <div key={res.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                    <h4 className="text-sm font-bold text-white">{res.title}</h4>
                    <p className="text-xs text-purple-300 font-mono">{res.venue}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 8. Certifications */}
            <div id="sec-certifications" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                8. CERTIFICATIONS
              </h3>
              <div className="space-y-3">
                {(passport.certifications || []).map((cert) => (
                  <div key={cert.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                    <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                    <p className="text-xs text-amber-300 font-mono">{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 9. Experience */}
            <div id="sec-experience" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-purple-300 uppercase tracking-wider flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-purple-400" />
                9. EXPERIENCE & LEADERSHIP
              </h3>
              <div className="space-y-3">
                {(passport.experience || []).map((exp) => (
                  <div key={exp.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                    <h4 className="text-sm font-bold text-white">{exp.role}</h4>
                    <p className="text-xs text-purple-300 font-mono">{exp.organization}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 10. Interests */}
            <div id="sec-interests" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-2">
                <Compass className="w-4 h-4 text-cyan-400" />
                10. INTERESTS & RADAR
              </h3>
              <div className="flex flex-wrap gap-2">
                {(passport.interests?.domains || []).map((d, dIdx) => (
                  <span key={dIdx} className="px-3 py-1 rounded-xl bg-purple-500/20 text-purple-200 text-xs font-mono">
                    {d}
                  </span>
                ))}
              </div>
            </div>

            {/* 11. Career Goals */}
            <div id="sec-career-goals" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                <Target className="w-4 h-4 text-amber-400" />
                11. CAREER GOALS
              </h3>
              {(passport.careerGoals || []).map((cg) => (
                <div key={cg.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <h4 className="text-sm font-bold text-white">{cg.targetRole}</h4>
                  <p className="text-xs text-gray-300">{cg.missionStatement}</p>
                </div>
              ))}
            </div>

            {/* 12. Community Contributions */}
            <div id="sec-community-contributions" className="p-6 sm:p-8 rounded-3xl bg-[#130D22] border border-white/10 space-y-4">
              <h3 className="text-sm font-mono font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-emerald-400" />
                12. COMMUNITY CONTRIBUTIONS
              </h3>
              <div className="space-y-3">
                {(passport.communityContributions || []).map((cc) => (
                  <div key={cc.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                    <h4 className="text-sm font-bold text-white">{cc.activity}</h4>
                    <span className="text-xs font-mono text-amber-300">+{cc.points} Points</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* MODAL: ADD NEW ENTRY TO LIVING PASSPORT */}
      {showAddEntryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="max-w-md w-full my-8 p-6 sm:p-8 rounded-3xl bg-[#140E26] border border-purple-500/40 space-y-5 relative shadow-2xl text-left">
            <button
              onClick={() => setShowAddEntryModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-[10px] font-mono font-bold uppercase">
                EVOLVING PASSPORT UPDATE
              </span>
              <h3 className="text-lg font-bold text-white">Add New Growth Entry</h3>
            </div>

            <form onSubmit={handleAddEntrySubmit} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Category</label>
                <select
                  value={addEntryCategory}
                  onChange={(e) => setAddEntryCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="skill" className="bg-[#140E26] text-white">Skill & Expertise</option>
                  <option value="project" className="bg-[#140E26] text-white">Project / Prototype</option>
                  <option value="achievement" className="bg-[#140E26] text-white">Achievement / Honor</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Title / Name *</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Distributed Consensus in Rust"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Organization / Attester (Optional)</label>
                <input
                  type="text"
                  value={newOrg}
                  onChange={(e) => setNewOrg(e.target.value)}
                  placeholder="e.g. Stanford OpenLab / DeepMind"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Description / Details</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={2}
                  placeholder="Summary of deliverables or scope."
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Verification & Proof */}
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
                <label className="flex items-center gap-2 text-xs font-mono text-gray-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newIsVerified}
                    onChange={(e) => setNewIsVerified(e.target.checked)}
                    className="rounded border-gray-600 text-purple-600 focus:ring-purple-500"
                  />
                  <span>Attach Cryptographic Proof (Verified Credential)</span>
                </label>

                {newIsVerified && (
                  <input
                    type="text"
                    value={newVerifyHash}
                    onChange={(e) => setNewVerifyHash(e.target.value)}
                    placeholder="Proof Hash e.g. 0x89F2A9C3"
                    className="w-full px-3 py-1.5 rounded-lg bg-black/40 border border-cyan-500/30 text-cyan-300 font-mono text-xs placeholder-gray-500 focus:outline-none"
                  />
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-all shadow-lg shadow-amber-500/20"
              >
                Add to Living Identity
              </button>
            </form>
          </div>
        </div>
      )}

      {/* REQUEST VERIFICATION / ADD PROOF MODAL */}
      {requestVerifyModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="max-w-md w-full p-6 sm:p-8 rounded-3xl bg-[#140E26] border border-amber-500/40 space-y-5 text-left relative shadow-2xl">
            <button
              onClick={() => setRequestVerifyModalItem(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                VERIFICATION PROOF
              </span>
              <h3 className="text-lg font-bold text-white">Attest {requestVerifyModalItem.title}</h3>
              <p className="text-xs text-gray-300">
                To upgrade this self-reported {requestVerifyModalItem.category} into a verified credential, upload a cryptographic proof hash, GitHub commit hash, or request peer attestation.
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Proof Hash / Certificate URL</label>
                <input
                  type="text"
                  placeholder="e.g. 0x89F2... or github.com/commit/18a2"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                onClick={() => {
                  alert(`Verification request submitted for ${requestVerifyModalItem.title}. An AURA peer reviewer or institution will audit your proof.`);
                  setRequestVerifyModalItem(null);
                }}
                className="w-full py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs transition-all shadow-lg"
              >
                Submit Proof for Verification
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QR PASS MODAL */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="max-w-sm w-full p-6 rounded-3xl bg-[#120E24] border border-purple-500/40 space-y-6 text-center relative shadow-2xl">
            <button
              onClick={() => setShowQRModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="space-y-2">
              <div className="inline-flex p-2 rounded-full bg-purple-500/10 text-purple-300 text-xs font-mono font-bold">
                AURA MESH DIGITAL STUDENT PASS
              </div>
              <h3 className="text-xl font-bold text-white">{passport.name}</h3>
              <p className="text-xs text-purple-300 font-mono">{passport.university}</p>
            </div>

            <div className="p-6 rounded-2xl bg-white mx-auto w-48 h-48 flex items-center justify-center shadow-inner">
              <QrCode className="w-36 h-36 text-black" />
            </div>

            <p className="text-[11px] text-cyan-300 font-mono">
              HASH: 0x89F2A9C39A12B418C
            </p>

            <button
              onClick={() => setShowQRModal(false)}
              className="w-full py-2.5 rounded-xl bg-purple-600 text-white font-semibold text-xs hover:bg-purple-500 transition-all"
            >
              Done
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
