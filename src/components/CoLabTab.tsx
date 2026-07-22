import React, { useState } from 'react';
import { CoLabProject, PassportData, ProjectCategory, ProjectStage, ProjectCollaborationRequest } from '../types';
import { 
  Rocket, 
  Users, 
  Plus, 
  Search, 
  Sparkles, 
  Code, 
  Brain, 
  Lightbulb, 
  ShieldCheck, 
  Clock, 
  Zap, 
  Target, 
  CheckCircle2, 
  ArrowRight, 
  Filter, 
  Send, 
  Bookmark, 
  Layers, 
  UserPlus, 
  Check, 
  HelpCircle, 
  ChevronRight, 
  Globe, 
  Cpu, 
  Leaf, 
  GraduationCap, 
  Briefcase, 
  Palette, 
  MessageSquare,
  AlertCircle,
  X,
  Share2
} from 'lucide-react';

interface CoLabTabProps {
  projects: CoLabProject[];
  passport: PassportData;
}

const ALL_CATEGORIES: (ProjectCategory | 'All')[] = [
  'All',
  'AI',
  'Technology',
  'Science',
  'Research',
  'Social Impact',
  'Environment',
  'Education',
  'Entrepreneurship',
  'Design',
  'Other'
];

const ALL_STAGES: (ProjectStage | 'All')[] = [
  'All',
  'Idea',
  'Research',
  'Prototype',
  'MVP',
  'Scaling'
];

export const CoLabTab: React.FC<CoLabTabProps> = ({ projects, passport }) => {
  const [projectList, setProjectList] = useState<CoLabProject[]>(projects);
  
  // Filtering & Discovery states
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory | 'All'>('All');
  const [selectedStage, setSelectedStage] = useState<ProjectStage | 'All'>('All');
  const [search, setSearch] = useState('');
  const [onlySeekingTeammates, setOnlySeekingTeammates] = useState(false);
  const [savedProjectIds, setSavedProjectIds] = useState<string[]>([]);

  // Modals & Active View States
  const [selectedProject, setSelectedProject] = useState<CoLabProject | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [collaboratingProject, setCollaboratingProject] = useState<CoLabProject | null>(null);

  // Create Project Form State
  const [newProjectName, setNewProjectName] = useState('');
  const [newProblem, setNewProblem] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<ProjectCategory>('AI');
  const [newSkills, setNewSkills] = useState('Python, PyTorch, React, System Design');
  const [newTeamRoles, setNewTeamRoles] = useState('Frontend Engineer, AI/ML Specialist, UI/UX Designer');
  const [newTimeline, setNewTimeline] = useState('3 Months (Cohort Sprint)');
  const [newStage, setNewStage] = useState<ProjectStage>('Idea');

  // Collaboration Request Form State
  const [collabRole, setCollabRole] = useState('');
  const [collabSkills, setCollabSkills] = useState('');
  const [collabMessage, setCollabMessage] = useState('');
  const [requestSuccess, setRequestSuccess] = useState(false);

  // Filter Projects Logic
  const filteredProjects = projectList.filter(proj => {
    // Category filter
    if (selectedCategory !== 'All' && proj.category !== selectedCategory) return false;

    // Stage filter
    if (selectedStage !== 'All' && proj.stage !== selectedStage) return false;

    // Seeking teammates only
    if (onlySeekingTeammates && proj.membersCount >= proj.maxMembers) return false;

    // Free text search matching Name, Problem, Description, Skills, Lead Name
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchName = (proj.projectName || proj.title).toLowerCase().includes(q);
      const matchProblem = (proj.problemBeingSolved || '').toLowerCase().includes(q);
      const matchDesc = proj.description.toLowerCase().includes(q);
      const matchSkills = (proj.skillsNeeded || []).some(s => s.toLowerCase().includes(q));
      const matchLead = proj.leadName.toLowerCase().includes(q) || proj.leadUniversity.toLowerCase().includes(q);
      const matchRoles = (proj.teamMembersNeeded || proj.openRoles || []).some(r => r.toLowerCase().includes(q));

      if (!(matchName || matchProblem || matchDesc || matchSkills || matchLead || matchRoles)) {
        return false;
      }
    }

    return true;
  });

  const toggleSaveProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedProjectIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleJoinProject = (projId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setProjectList(prev => prev.map(p => {
      if (p.id === projId) {
        const isCurrentlyJoined = p.isJoined;
        const newCount = isCurrentlyJoined ? Math.max(1, p.membersCount - 1) : Math.min(p.maxMembers, p.membersCount + 1);
        return {
          ...p,
          isJoined: !isCurrentlyJoined,
          membersCount: newCount
        };
      }
      return p;
    }));

    if (selectedProject?.id === projId) {
      setSelectedProject(prev => prev ? {
        ...prev,
        isJoined: !prev.isJoined,
        membersCount: prev.isJoined ? Math.max(1, prev.membersCount - 1) : Math.min(prev.maxMembers, prev.membersCount + 1)
      } : null);
    }
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjectName.trim() || !newProblem.trim() || !newDesc.trim()) {
      alert("Please fill in the project name, problem being solved, and description.");
      return;
    }

    const skillsArray = newSkills.split(',').map(s => s.trim()).filter(Boolean);
    const rolesArray = newTeamRoles.split(',').map(r => r.trim()).filter(Boolean);

    const createdProj: CoLabProject = {
      id: `proj-${Date.now()}`,
      title: newProjectName,
      projectName: newProjectName,
      problemBeingSolved: newProblem,
      description: newDesc,
      category: newCategory,
      skillsNeeded: skillsArray.length > 0 ? skillsArray : ['General Engineering'],
      teamMembersNeeded: rolesArray.length > 0 ? rolesArray : ['Collaborator'],
      timeline: newTimeline || 'Flexible Timeline',
      stage: newStage,
      tagline: newProblem.slice(0, 80) + '...',
      leadName: passport.name,
      leadAvatar: passport.avatarUrl,
      leadUniversity: passport.university,
      membersCount: 1,
      maxMembers: Math.max(3, rolesArray.length + 1),
      openRoles: rolesArray,
      tags: [newCategory, newStage, ...skillsArray.slice(0, 2)],
      impactPointsReward: 500,
      deadline: 'Active Builder Cohort',
      isJoined: true
    };

    setProjectList([createdProj, ...projectList]);
    setShowCreateModal(false);

    // Reset form fields
    setNewProjectName('');
    setNewProblem('');
    setNewDesc('');
    setNewSkills('Python, React, System Design');
    setNewTeamRoles('Frontend Engineer, AI/ML Specialist');
    setNewTimeline('3 Months (Cohort Sprint)');
    setNewStage('Idea');

    alert(`Project "${createdProj.title}" published! You are now transforming from a passive consumer into an active builder.`);
  };

  const handleSubmitCollaborationRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!collaboratingProject || !collabMessage.trim()) return;

    setRequestSuccess(true);
    setTimeout(() => {
      const newReq: ProjectCollaborationRequest = {
        id: `req-${Date.now()}`,
        projectId: collaboratingProject.id,
        applicantName: passport.name,
        applicantAvatar: passport.avatarUrl,
        applicantUniversity: passport.university,
        roleAppliedFor: collabRole || 'General Collaborator',
        skillsProvided: collabSkills.split(',').map(s => s.trim()).filter(Boolean),
        message: collabMessage,
        createdAt: 'Just now',
        status: 'Pending'
      };

      setProjectList(prev => prev.map(p => {
        if (p.id === collaboratingProject.id) {
          return {
            ...p,
            collaborationRequests: [...(p.collaborationRequests || []), newReq]
          };
        }
        return p;
      }));

      setRequestSuccess(false);
      setCollaboratingProject(null);
      setCollabRole('');
      setCollabSkills('');
      setCollabMessage('');
      alert(`Collaboration request submitted to ${collaboratingProject.leadName}! The team lead will review your application.`);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 py-6">
      
      {/* Hero Banner: Build Something Together */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-8 rounded-3xl bg-gradient-to-r from-[#171026] via-[#24133A] to-[#120A1F] border border-amber-500/30 relative overflow-hidden shadow-2xl">
        <div className="aura-orb-1 opacity-20" />

        <div className="space-y-3 relative z-10 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 text-[11px] font-mono uppercase tracking-widest font-bold">
              <Rocket className="w-3.5 h-3.5 text-amber-400" />
              AURA BUILDERS LAB
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold">
              <Sparkles className="w-3 h-3 text-purple-400" />
              ACTIVE BUILDER COMMUNITY
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-syne uppercase">
            BUILD SOMETHING TOGETHER
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Transform from a passive content consumer into an active builder. Discover student-led research, AI models, hardware prototypes, and social impact projects — find teammates, propose solutions, and launch together.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-black font-extrabold text-xs transition-all flex items-center gap-2 shadow-xl shadow-amber-500/20 active:scale-95"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Create a Project</span>
            </button>

            <button
              onClick={() => {
                setOnlySeekingTeammates(true);
                setSelectedCategory('All');
                setSelectedStage('All');
              }}
              className="px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs transition-all border border-white/10 flex items-center gap-2"
            >
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Find Teammates ({projectList.filter(p => p.membersCount < p.maxMembers).length} Open)</span>
            </button>
          </div>
        </div>

        {/* Right Stats Card */}
        <div className="space-y-3 relative z-10 shrink-0">
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-3 backdrop-blur-sm">
            <div className="flex items-center justify-between gap-6">
              <span className="text-[10px] text-gray-400 font-mono uppercase block">ACTIVE PROJECTS</span>
              <span className="text-xs font-mono font-bold text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-full">{projectList.length} Global</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                <span className="text-lg font-bold text-white font-mono block">
                  {projectList.reduce((acc, p) => acc + p.membersCount, 0)}
                </span>
                <span className="text-[9px] text-gray-400 font-mono uppercase block">Active Builders</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white/5 border border-white/5">
                <span className="text-lg font-bold text-emerald-400 font-mono block">
                  {projectList.filter(p => p.stage === 'Prototype' || p.stage === 'MVP' || p.stage === 'Scaling').length}
                </span>
                <span className="text-[9px] text-gray-400 font-mono uppercase block">Shipping Stage</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1 text-[10px] text-purple-300 font-mono border-t border-white/10">
              <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span>Earn Impact Points by completing project milestones</span>
            </div>
          </div>
        </div>
      </div>

      {/* 10 Categories Tabs Bar */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono uppercase text-gray-400">
          <span className="flex items-center gap-1.5 font-bold text-white">
            <Layers className="w-4 h-4 text-purple-400" />
            Discover By Category (10 Domains)
          </span>
          <span className="text-amber-300">Showing {filteredProjects.length} Projects</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {ALL_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            const count = cat === 'All' 
              ? projectList.length 
              : projectList.filter(p => p.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/25 font-extrabold border border-amber-300'
                    : 'bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                <span>{cat}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono ${
                  isActive ? 'bg-black/20 text-black font-bold' : 'bg-white/10 text-gray-400'
                }`}>
                  {count}
                </span>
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
            placeholder="Search by project name, problem being solved, description, required skills, or team lead..."
            className="w-full pl-11 pr-24 py-3 rounded-2xl bg-white/5 border border-white/10 text-xs sm:text-sm text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition-all"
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

        {/* Stage & Seeking Teammates Controls */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pt-1">
          
          {/* Stage Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            <span className="text-[10px] text-gray-400 font-mono uppercase font-bold shrink-0 mr-1">
              Project Stage:
            </span>
            {ALL_STAGES.map((stg) => (
              <button
                key={stg}
                onClick={() => setSelectedStage(stg)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-colors whitespace-nowrap ${
                  selectedStage === stg
                    ? 'bg-purple-600 text-white font-bold'
                    : 'bg-white/5 text-gray-400 hover:text-white'
                }`}
              >
                {stg}
              </button>
            ))}
          </div>

          {/* Toggle: Seeking Teammates */}
          <button
            onClick={() => setOnlySeekingTeammates(!onlySeekingTeammates)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-2 border shrink-0 ${
              onlySeekingTeammates
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold'
                : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
            }`}
          >
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            <span>Seeking Teammates Only</span>
          </button>

        </div>

      </div>

      {/* Projects Discovery Grid */}
      {filteredProjects.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-[#140E24] border border-white/10 space-y-4">
          <Rocket className="w-12 h-12 text-amber-400/40 mx-auto" />
          <h3 className="text-lg font-bold text-white">No Projects Match Your Search</h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto">
            Try adjusting your category selection, stage filter, or create a brand new project to lead the way!
          </p>
          <div className="flex justify-center gap-3">
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedStage('All');
                setSearch('');
                setOnlySeekingTeammates(false);
              }}
              className="px-4 py-2 rounded-xl bg-white/10 text-white font-bold text-xs hover:bg-white/20 transition-all"
            >
              Reset Filters
            </button>
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-4 py-2 rounded-xl bg-amber-500 text-black font-extrabold text-xs hover:bg-amber-400 transition-all"
            >
              Create a Project
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((proj) => {
            const isSaved = savedProjectIds.includes(proj.id);
            const isFull = proj.membersCount >= proj.maxMembers;

            return (
              <div
                key={proj.id}
                className="p-6 rounded-3xl bg-[#130D22] hover:bg-[#1A122E] border border-white/10 hover:border-amber-500/40 transition-all flex flex-col justify-between space-y-5 relative group shadow-lg"
              >
                {/* Header & Badges */}
                <div className="space-y-4">
                  
                  {/* Category + Stage + Save */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="px-2.5 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-mono font-bold uppercase">
                        {proj.category}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase border ${
                        proj.stage === 'MVP' || proj.stage === 'Scaling'
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                          : proj.stage === 'Prototype'
                          ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300'
                          : 'bg-purple-500/15 border-purple-500/30 text-purple-300'
                      }`}>
                        Stage: {proj.stage}
                      </span>
                    </div>

                    <button
                      onClick={(e) => toggleSaveProject(proj.id, e)}
                      className={`p-2 rounded-xl transition-colors ${
                        isSaved ? 'text-amber-400 bg-amber-400/10' : 'text-gray-400 hover:text-white bg-white/5'
                      }`}
                      title={isSaved ? "Saved Project" : "Bookmark Project"}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400' : ''}`} />
                    </button>
                  </div>

                  {/* Project Name & Problem Statement Callout */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors leading-snug">
                      {proj.projectName || proj.title}
                    </h3>
                    
                    {/* Problem Being Solved Box */}
                    <div className="p-3 rounded-2xl bg-amber-950/20 border border-amber-500/20 space-y-1">
                      <span className="text-[9px] text-amber-300 font-mono uppercase font-bold block flex items-center gap-1">
                        <Target className="w-3 h-3 text-amber-400" />
                        PROBLEM BEING SOLVED
                      </span>
                      <p className="text-xs text-gray-200 line-clamp-3 leading-relaxed">
                        {proj.problemBeingSolved}
                      </p>
                    </div>
                  </div>

                  {/* Lead Info */}
                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/5">
                    <img src={proj.leadAvatar} alt={proj.leadName} className="w-9 h-9 rounded-xl object-cover border border-amber-400/50 shrink-0" />
                    <div className="text-xs">
                      <div className="font-bold text-white flex items-center gap-1">
                        <span>{proj.leadName}</span>
                        <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                      </div>
                      <div className="text-[10px] text-gray-400">{proj.leadUniversity} • Project Lead</div>
                    </div>
                  </div>

                  {/* Skills Needed */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-gray-400 uppercase font-bold block">
                      SKILLS NEEDED
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(proj.skillsNeeded || []).slice(0, 4).map((skill, sIdx) => (
                        <span key={sIdx} className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-purple-300 text-[10px] font-mono">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Team Members Needed */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono text-gray-400 uppercase font-bold block">
                      TEAM MEMBERS NEEDED
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(proj.teamMembersNeeded || proj.openRoles || []).slice(0, 3).map((role, rIdx) => (
                        <span key={rIdx} className="px-2.5 py-1 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[10px] font-semibold">
                          + {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="flex items-center gap-2 text-xs font-mono text-gray-400 pt-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Timeline: <strong className="text-gray-200">{proj.timeline}</strong></span>
                  </div>

                </div>

                {/* Card Bottom Footer Actions */}
                <div className="pt-4 border-t border-white/5 space-y-3">
                  
                  {/* Progress Bar & Members count */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-gray-400">Team Roster ({proj.membersCount}/{proj.maxMembers})</span>
                      <span className={isFull ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>
                        {isFull ? 'Team Full' : `${proj.maxMembers - proj.membersCount} Spots Open`}
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-300 ${
                          proj.isJoined ? 'bg-gradient-to-r from-emerald-400 to-cyan-400' : 'bg-amber-400'
                        }`}
                        style={{ width: `${Math.min(100, (proj.membersCount / proj.maxMembers) * 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Actions Buttons */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedProject(proj)}
                      className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-xs transition-all flex items-center justify-center gap-1.5 border border-white/10"
                    >
                      <span>View Details</span>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
                    </button>

                    <button
                      onClick={() => setCollaboratingProject(proj)}
                      className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-black font-extrabold text-xs transition-all flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20"
                    >
                      <UserPlus className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Collaborate</span>
                    </button>
                  </div>

                  {/* Quick Join Toggle */}
                  <button
                    onClick={(e) => handleJoinProject(proj.id, e)}
                    className={`w-full py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center justify-center gap-1.5 ${
                      proj.isJoined
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                    }`}
                  >
                    {proj.isJoined ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Joined Team • Click to Leave</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5 text-amber-400" />
                        <span>Quick Join Team</span>
                      </>
                    )}
                  </button>

                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* DETAILED PROJECT VIEW MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="max-w-3xl w-full my-8 p-6 sm:p-8 rounded-3xl bg-[#140E26] border border-amber-500/40 space-y-6 relative shadow-2xl text-left max-h-[90vh] overflow-y-auto no-scrollbar">
            
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-sm font-bold"
            >
              ✕
            </button>

            {/* Header badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 font-mono text-xs font-bold uppercase">
                {selectedProject.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 font-mono text-xs font-bold uppercase">
                Stage: {selectedProject.stage}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 font-mono text-xs font-bold">
                +{selectedProject.impactPointsReward || 500} Impact Points Pool
              </span>
            </div>

            {/* Project Title */}
            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white">{selectedProject.projectName || selectedProject.title}</h2>
              <p className="text-xs font-mono text-amber-400">{selectedProject.tagline}</p>
            </div>

            {/* Problem Being Solved Box */}
            <div className="p-5 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-300 uppercase">
                <Target className="w-4 h-4 text-amber-400" />
                <span>PROBLEM BEING SOLVED</span>
              </div>
              <p className="text-xs text-amber-100 leading-relaxed font-medium">
                {selectedProject.problemBeingSolved}
              </p>
            </div>

            {/* Detailed Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase font-bold text-gray-400">Project Description & Objectives</h4>
              <p className="text-xs text-gray-200 leading-relaxed p-4 rounded-2xl bg-white/5 border border-white/5">
                {selectedProject.description}
              </p>
            </div>

            {/* Lead Student & Timeline Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Lead info */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <span className="text-[10px] font-mono uppercase font-bold text-gray-400 block">PROJECT LEAD</span>
                <div className="flex items-center gap-3">
                  <img src={selectedProject.leadAvatar} alt={selectedProject.leadName} className="w-10 h-10 rounded-xl object-cover border border-amber-400" />
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1">
                      <span>{selectedProject.leadName}</span>
                      <ShieldCheck className="w-4 h-4 text-cyan-400" />
                    </h4>
                    <p className="text-xs text-purple-300">{selectedProject.leadUniversity}</p>
                  </div>
                </div>
              </div>

              {/* Timeline & Cohort */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <span className="text-[10px] font-mono uppercase font-bold text-gray-400 block">TIMELINE & SPRINT</span>
                <div className="flex items-center gap-2 text-xs text-white font-mono">
                  <Clock className="w-4 h-4 text-amber-400" />
                  <span>{selectedProject.timeline}</span>
                </div>
                <p className="text-[11px] text-gray-400">{selectedProject.deadline}</p>
              </div>

            </div>

            {/* Skills & Team Members Needed */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Skills Needed */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <span className="text-[10px] font-mono uppercase font-bold text-purple-300 block">SKILLS NEEDED</span>
                <div className="flex flex-wrap gap-1.5">
                  {(selectedProject.skillsNeeded || []).map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-200 text-xs font-mono">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Team Members Needed */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <span className="text-[10px] font-mono uppercase font-bold text-cyan-300 block">OPEN TEAM ROLES</span>
                <div className="flex flex-wrap gap-1.5">
                  {(selectedProject.teamMembersNeeded || selectedProject.openRoles || []).map((rl, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-lg bg-cyan-500/20 text-cyan-200 text-xs font-mono">
                      + {rl}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Incoming Collaboration Requests (if any) */}
            {selectedProject.collaborationRequests && selectedProject.collaborationRequests.length > 0 && (
              <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/30 space-y-3">
                <span className="text-xs font-mono font-bold text-purple-300 uppercase block">
                  Incoming Collaboration Requests ({selectedProject.collaborationRequests.length})
                </span>
                <div className="space-y-2">
                  {selectedProject.collaborationRequests.map((req) => (
                    <div key={req.id} className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <strong className="text-white">{req.applicantName} ({req.applicantUniversity})</strong>
                        <span className="text-[10px] font-mono text-amber-300 bg-amber-400/10 px-2 py-0.5 rounded-full">{req.roleAppliedFor}</span>
                      </div>
                      <p className="text-gray-300 italic">"{req.message}"</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Modal CTA Actions */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={(e) => handleJoinProject(selectedProject.id, e)}
                className={`w-full sm:w-auto px-6 py-3 rounded-2xl text-xs font-mono font-bold transition-all flex items-center justify-center gap-2 border ${
                  selectedProject.isJoined
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-white/10 hover:bg-white/20 text-white border-white/10'
                }`}
              >
                {selectedProject.isJoined ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>In Team (Joined)</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 text-amber-400" />
                    <span>Join Project</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  setCollaboratingProject(selectedProject);
                  setSelectedProject(null);
                }}
                className="w-full sm:w-auto px-8 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-black font-extrabold text-xs transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30"
              >
                <Send className="w-4 h-4" />
                <span>Request Collaboration</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CREATE A PROJECT MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="max-w-2xl w-full my-8 p-6 sm:p-8 rounded-3xl bg-[#140E26] border border-amber-500/40 space-y-5 relative shadow-2xl text-left max-h-[90vh] overflow-y-auto no-scrollbar">
            
            <button
              onClick={() => setShowCreateModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold uppercase">
                <Rocket className="w-3.5 h-3.5 text-amber-400" />
                AURA PROJECT CREATOR
              </div>
              <h3 className="text-xl font-bold text-white">Create a New Student Project</h3>
              <p className="text-xs text-gray-400">Post your problem statement, gather team members, and build something together.</p>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4 text-xs">
              
              {/* Project Name */}
              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Project Name *</label>
                <input
                  type="text"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="e.g. Q-Crypt Post-Quantum Library"
                  required
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Problem Being Solved */}
              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Problem Being Solved *</label>
                <textarea
                  value={newProblem}
                  onChange={(e) => setNewProblem(e.target.value)}
                  rows={2}
                  placeholder="What specific problem in technology, science, education, or society are you solving?"
                  required
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Detailed Description *</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={3}
                  placeholder="Overview of solution, architecture, goals, and target outcomes."
                  required
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Category & Stage */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-gray-300 font-mono font-bold uppercase block">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ProjectCategory)}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#140E26] border border-white/10 text-white focus:outline-none focus:border-amber-400"
                  >
                    {ALL_CATEGORIES.filter(c => c !== 'All').map(c => (
                      <option key={c} value={c} className="bg-[#140E26] text-white">{c}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-gray-300 font-mono font-bold uppercase block">Project Stage</label>
                  <select
                    value={newStage}
                    onChange={(e) => setNewStage(e.target.value as ProjectStage)}
                    className="w-full px-3 py-2.5 rounded-2xl bg-[#140E26] border border-white/10 text-white focus:outline-none focus:border-amber-400"
                  >
                    {ALL_STAGES.filter(s => s !== 'All').map(s => (
                      <option key={s} value={s} className="bg-[#140E26] text-white">{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Skills Needed */}
              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Skills Needed (comma separated)</label>
                <input
                  type="text"
                  value={newSkills}
                  onChange={(e) => setNewSkills(e.target.value)}
                  placeholder="e.g. Python, PyTorch, React, CAD, Molecular Design"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Team Members Needed */}
              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Team Members Needed (Roles)</label>
                <input
                  type="text"
                  value={newTeamRoles}
                  onChange={(e) => setNewTeamRoles(e.target.value)}
                  placeholder="e.g. Frontend Specialist, AI Researcher, UI Designer"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Timeline */}
              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Timeline / Sprint Duration</label>
                <input
                  type="text"
                  value={newTimeline}
                  onChange={(e) => setNewTimeline(e.target.value)}
                  placeholder="e.g. 3 Months (Cohort Sprint)"
                  className="w-full px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-black font-extrabold text-xs transition-all shadow-xl shadow-amber-500/25 mt-2"
              >
                Build Something Together (Publish Project)
              </button>

            </form>

          </div>
        </div>
      )}

      {/* REQUEST COLLABORATION MODAL */}
      {collaboratingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
          <div className="max-w-md w-full my-8 p-6 sm:p-8 rounded-3xl bg-[#140E26] border border-amber-500/40 space-y-5 relative shadow-2xl text-left">
            
            <button
              onClick={() => setCollaboratingProject(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white text-sm"
            >
              ✕
            </button>

            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold uppercase">
                <UserPlus className="w-3.5 h-3.5 text-amber-400" />
                COLLABORATION REQUEST
              </div>
              <h3 className="text-lg font-bold text-white">Join {collaboratingProject.projectName || collaboratingProject.title}</h3>
              <p className="text-xs text-purple-300">Lead: {collaboratingProject.leadName} ({collaboratingProject.leadUniversity})</p>
            </div>

            <form onSubmit={handleSubmitCollaborationRequest} className="space-y-3 text-xs">
              
              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Role You Want to Fill</label>
                <input
                  type="text"
                  value={collabRole}
                  onChange={(e) => setCollabRole(e.target.value)}
                  placeholder="e.g. Frontend Developer, AI Specialist"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Skills You Bring</label>
                <input
                  type="text"
                  value={collabSkills}
                  onChange={(e) => setCollabSkills(e.target.value)}
                  placeholder="e.g. React, TypeScript, PyTorch, Figma"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="text-gray-300 font-mono font-bold uppercase block">Message to Project Lead *</label>
                <textarea
                  value={collabMessage}
                  onChange={(e) => setCollabMessage(e.target.value)}
                  rows={3}
                  placeholder="Why do you want to collaborate on this project? What can you contribute?"
                  required
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-amber-400"
                />
              </div>

              <button
                type="submit"
                disabled={requestSuccess || !collabMessage.trim()}
                className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs transition-all shadow-lg shadow-amber-500/20 disabled:opacity-50 mt-1"
              >
                {requestSuccess ? "Submitting Request..." : "Submit Collaboration Request"}
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
