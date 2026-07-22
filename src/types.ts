export type NavigationTab = 
  | 'home' 
  | 'passport' 
  | 'opportunities' 
  | 'career' 
  | 'human_library' 
  | 'colab' 
  | 'next_step' 
  | 'journey'
  | 'real_journeys'
  | 'ask_aura'
  | 'community';

export type HelpCategory = 
  | 'Career Decision'
  | 'Exam Preparation'
  | 'University Application'
  | 'Scholarship'
  | 'Research'
  | 'Project'
  | 'Resume'
  | 'Interview'
  | 'Study Abroad'
  | 'Competition'
  | 'Technical Problem';

export type EducationLevel =
  | 'High School'
  | 'Undergraduate (Yr 1-2)'
  | 'Undergraduate (Yr 3-4)'
  | 'Master\'s Student'
  | 'PhD Candidate'
  | 'Self-Taught / Bootcamp';

export type ExpectedHelpType =
  | '1:1 Advice & Mentorship'
  | 'Code & Technical Review'
  | 'Resume & SOP Review'
  | 'Resource & Textbook Recommendation'
  | 'Study Roadmap'
  | 'Mock Interview Practice';

export interface HelpResponse {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorUniversity: string;
  authorStudentsHelped: number;
  authorBadge: string;
  content: string;
  createdAt: string;
  helpfulCount: number;
  isMostHelpful?: boolean;
  codeSnippet?: string;
  resourcesAttached?: string[];
}

export interface HelpRequestItem {
  id: string;
  title: string;
  content: string;
  category: HelpCategory;
  educationLevel: EducationLevel;
  expectedHelpType: ExpectedHelpType;
  skillsOrInterests: string[];
  authorName: string;
  authorAvatar: string;
  authorUniversity: string;
  authorStudentsHelped: number;
  createdAt: string;
  status: 'Open for Help' | 'Help Provided' | 'Solved';
  responses: HelpResponse[];
  viewsCount: number;
  isSaved?: boolean;
  isReported?: boolean;
  isBlockedAuthor?: boolean;
}

export interface CommunityAnswer {
  id: string;
  authorName: string;
  authorAvatar: string;
  authorUniversity: string;
  authorStudentsHelped: number;
  authorBadge: string;
  content: string;
  createdAt: string;
  helpfulCount: number;
  isMarkedHelpful?: boolean;
  codeSnippet?: string;
}

export type CommunityCategory = 
  | 'Ask for Help'
  | 'Share Knowledge'
  | 'Share Success'
  | 'Find Collaborators'
  | 'Find a Mentor'
  | 'Discuss Career'
  | 'Discuss Exams'
  | 'Discuss Research'
  | 'Share Opportunity'
  | 'Share Project';

export type CommunitySection =
  | 'Trending Questions'
  | 'Students Helping Students'
  | 'Collaboration Requests'
  | 'Opportunity Discussions'
  | 'Success Stories'
  | 'Help Needed'
  | 'Project Discussions';

export interface CommunityPost {
  id: string;
  title: string;
  content: string;
  category: CommunityCategory;
  section: CommunitySection;
  authorName: string;
  authorAvatar: string;
  authorUniversity: string;
  authorStudentsHelped: number;
  authorHelpfulAnswers: number;
  authorBadge: string;
  createdAt: string;
  tags: string[];
  helpfulAnswersCount: number;
  viewsCount: number;
  isSaved?: boolean;
  isFollowing?: boolean;
  isReported?: boolean;
  answers: CommunityAnswer[];
  codeSnippet?: string;
  linkedProjectTitle?: string;
  linkedOpportunityTitle?: string;
}

export type OpportunityType = 
  | 'Scholarships'
  | 'Internships'
  | 'Research'
  | 'Fellowships'
  | 'Competitions'
  | 'Hackathons'
  | 'University Admissions'
  | 'Study Abroad'
  | 'Jobs'
  | 'Projects'
  | 'Volunteering'
  | 'Innovation Challenges';

export type OpportunityEducationFilter = 
  | 'High School'
  | 'Undergraduate'
  | 'Master\'s'
  | 'PhD'
  | 'Postdoc'
  | 'All Education Levels';

export type OpportunityLocationRegion =
  | 'Global Remote'
  | 'Europe'
  | 'USA'
  | 'Asia-Pacific'
  | 'On-Site'
  | 'Hybrid';

export interface Opportunity {
  id: string;
  title: string;
  type: OpportunityType;
  organization: string;
  location: string;
  isRemote: boolean;
  region: OpportunityLocationRegion;
  deadline: string;
  daysRemaining: number; // for closing soon calculation
  createdAt: string; // for newly added sorting e.g. "Just now", "2 hours ago"
  isNewlyAdded?: boolean;
  auraMatchScore: number;
  tags: string[]; // relevant skills & interests
  relevantCareerRoles: string[]; // e.g. ["AI Research Scientist", "Quantum Software Lead"]
  educationLevel: OpportunityEducationFilter;
  eligibility: string; // concise eligibility text
  stipendOrPrize: string;
  description: string;
  requirements: string[];
  whyRelevantReasons: string[]; // Explainable recommendation bullets
  matchedSkillsCount?: number; // e.g., 4
  totalRecommendedSkillsCount?: number; // e.g., 5
  suggestedSkillToDevelop?: string; // e.g., "Python", "Rust", "JAX"
  matchBreakdown?: {
    matchesInterests: boolean;
    matchesEducation: boolean;
    matchesCareerPath: boolean;
    skillsMatchedText: string; // e.g. "4 of 5 recommended skills"
  };
  isBookmarked?: boolean;
  applyUrl?: string;
  verifiedBadge?: boolean;
  dataSourceType: 'Verified Live Partner Data' | 'Curated Demo Opportunity';
}

export type HumanCategory = 
  | 'Students'
  | 'Alumni'
  | 'Teachers'
  | 'Professors'
  | 'Researchers'
  | 'Scientists'
  | 'Engineers'
  | 'Doctors'
  | 'Lawyers'
  | 'Economists'
  | 'Management Professionals'
  | 'Entrepreneurs'
  | 'Designers'
  | 'Industry Experts';

export interface Mentor {
  id: string;
  name: string;
  title: string;
  organization: string;
  location: string;
  category: HumanCategory;
  bio: string;
  
  // Discovery dimensions
  careerField: string;
  education: string;
  researchFocus?: string;
  experienceLevel: string;
  keyProjects: string[];
  interests: string[];
  expertiseTags: string[];

  // Core Human Library Questions
  whatIStudied: string;
  whatIDoNow: string;
  whatIWishIKnewEarlier: string;
  whatIRecommendToStudents: string;
  mistakesIMade: string;
  topicsICanHelpWith: string[];

  // Guidance metrics & safety
  rating: number;
  reviewCount: number;
  hourlyPoints: number;
  payItForwardCount: number;
  studentsGuidedCount?: number;
  availableSlots: string[];
  avatarUrl: string;
  badge: string;
  verifiedIdentity?: boolean;
  safeCommunicationVerified?: boolean;
  backgroundChecked?: boolean;
}

export type ProjectCategory = 
  | 'AI'
  | 'Technology'
  | 'Science'
  | 'Research'
  | 'Social Impact'
  | 'Environment'
  | 'Education'
  | 'Entrepreneurship'
  | 'Design'
  | 'Other';

export type ProjectStage = 
  | 'Idea'
  | 'Research'
  | 'Prototype'
  | 'MVP'
  | 'Scaling';

export interface ProjectCollaborationRequest {
  id: string;
  projectId: string;
  applicantName: string;
  applicantAvatar: string;
  applicantUniversity: string;
  roleAppliedFor: string;
  skillsProvided: string[];
  message: string;
  createdAt: string;
  status: 'Pending' | 'Accepted' | 'Under Review';
}

export interface CoLabProject {
  id: string;
  title: string;
  projectName?: string;
  problemBeingSolved: string;
  description: string;
  category: ProjectCategory;
  skillsNeeded: string[];
  teamMembersNeeded: string[];
  timeline: string;
  stage: ProjectStage | 'Ideation' | 'Prototype' | 'Scale' | 'Research';
  
  tagline: string;
  leadName: string;
  leadAvatar: string;
  leadUniversity: string;
  membersCount: number;
  maxMembers: number;
  openRoles: string[];
  tags: string[];
  impactPointsReward: number;
  deadline: string;
  isJoined?: boolean;
  collaborationRequests?: ProjectCollaborationRequest[];
}

export type PrivacySetting = 'Public' | 'Community' | 'Connections' | 'Private';

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startYear: string;
  endYear: string;
  gpa?: string;
  honors?: string[];
  coursework?: string[];
  isVerified: boolean;
  verifiedBy?: string;
  privacy: PrivacySetting;
}

export interface PassportSkillItem {
  id: string;
  skill: string;
  category: 'Languages' | 'Frameworks & Tools' | 'AI & Data Science' | 'Systems & Security' | 'Research & Soft Skills';
  level: 'Novice' | 'Proficient' | 'Master' | 'Legend';
  isVerified: boolean;
  verifiedBy?: string;
  verifyHash?: string;
  evidenceUrl?: string;
  endorsementsCount: number;
  privacy: PrivacySetting;
}

export interface PassportProjectItem {
  id: string;
  title: string;
  role: string;
  problemStatement: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  isVerified: boolean;
  verifiedBy?: string;
  verifyHash?: string;
  privacy: PrivacySetting;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  impactPointsReward?: number;
  isVerified: boolean;
  verifyHash?: string;
  privacy: PrivacySetting;
}

export interface CompetitionItem {
  id: string;
  competitionName: string;
  organizer: string;
  placement: string;
  projectSubmitted?: string;
  date: string;
  prize?: string;
  isVerified: boolean;
  verifiedBy?: string;
  verifyHash?: string;
  privacy: PrivacySetting;
}

export interface ResearchItem {
  id: string;
  title: string;
  venue: string;
  role: string;
  date: string;
  abstract: string;
  paperUrl?: string;
  doiOrArxiv?: string;
  isVerified: boolean;
  verifiedBy?: string;
  privacy: PrivacySetting;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  expirationDate?: string;
  verifyHash: string;
  credentialUrl?: string;
  isVerified: boolean;
  privacy: PrivacySetting;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  keyDeliverables: string[];
  isVerified: boolean;
  verifiedBy?: string;
  privacy: PrivacySetting;
}

export interface CommunityContributionItem {
  id: string;
  activity: string;
  category: 'Mentorship' | 'Open Source' | 'Campus Ambassador' | 'Peer Review';
  points: number;
  date: string;
  isVerified: boolean;
  verifiedBy?: string;
  privacy: PrivacySetting;
}

export interface CareerGoalItem {
  id: string;
  targetRole: string;
  preferredIndustry: string;
  timeline: string;
  missionStatement: string;
  milestones: string[];
  privacy: PrivacySetting;
}

export interface PassportData {
  studentId: string;
  name: string;
  handle: string;
  avatarUrl: string;
  university: string;
  degree: string;
  gradYear: string;
  location: string;
  impactPoints: number;
  globalRank: number;
  bio: string;

  defaultPrivacy?: PrivacySetting;

  aboutMe?: {
    bio: string;
    headline: string;
    academicPhilosophy: string;
    websiteUrl?: string;
    githubUrl?: string;
    linkedinUrl?: string;
    orcid?: string;
    privacy: PrivacySetting;
  };
  education?: EducationItem[];
  skills?: PassportSkillItem[];
  projects?: PassportProjectItem[];
  achievements?: AchievementItem[];
  competitions?: CompetitionItem[];
  research?: ResearchItem[];
  certifications?: CertificationItem[];
  experience?: ExperienceItem[];
  interests?: {
    domains: string[];
    topicsOfExploration: string[];
    learningRadar: string[];
    privacy: PrivacySetting;
  };
  careerGoals?: CareerGoalItem[];
  communityContributions?: CommunityContributionItem[];

  verifiedSkills: { skill: string; level: 'Novice' | 'Proficient' | 'Master' | 'Legend'; verifiedBy: string }[];
  endorsements: { endorserName: string; title: string; quote: string }[];
  impactContributions: { activity: string; points: number; date: string }[];
}

export interface NextStepRecommendation {
  title: string;
  type: string;
  timeframe: string;
  impactScore: string;
  description: string;
  actionSteps: string[];
  reasoning: string;
}

export interface JourneyTimelineStep {
  id: string;
  stepNumber: number;
  label: string;
  title: string;
  status: 'completed' | 'current' | 'next' | 'upcoming';
  description: string;
  timeframe?: string;
  keyActions?: string[];
  impactPointsReward?: number;
}

export interface JourneyGoal {
  id: string;
  title: string;
  category: string;
  targetHorizon: string;
  currentStage: string;
  progressPercent: number;
  description: string;
  timeline: JourneyTimelineStep[];
  skillsHave: { skill: string; level: string; verifiedBy?: string }[];
  skillsNeed: { skill: string; priority: 'Critical' | 'High' | 'Medium'; estTime: string; rationale: string }[];
  projectsCanBuild: { id: string; title: string; description: string; difficulty: 'Beginner' | 'Intermediate' | 'Advanced'; estHours: string; impactPoints: number; skillsGained: string[] }[];
  opportunityIds: string[];
  mentorIds: string[];
  nextBestStep: {
    title: string;
    subtext: string;
    actionType: string;
    estTime: string;
    impactPoints: number;
    checklist: { id: string; text: string; done: boolean }[];
  };
}

export interface CareerRole {
  id: string;
  title: string;
  category: string;
  growthRate: string;
  salaryRange: string;
  description: string;
  involves: string;
  whyItMatters: string;
  requiredSkills: string[];
  educationalPathways: string[];
  alternativePathways: string[];
  exampleProjects: { title: string; description: string; deliverable: string }[];
  relevantOpportunities: string[];
  peopleToLearnFrom: { name: string; title: string; organization: string; note: string }[];
  suggestedNextSteps: { stepNumber: number; title: string; action: string }[];
  keyMilestones: string[];
  iconName?: string;
}

export interface RealJourneyStep {
  stepNumber: number;
  stageName: string; // e.g. "Class 10", "Discovered Interest", "First Project", "Found Mentor", "Competition", "Published Paper", "University Application", "Received Admission"
  title: string;
  duration?: string;
  description: string;
  keyActionTaken: string;
  obstacleAtThisStep?: string;
  breakthroughAtThisStep?: string;
  skillsGained?: string[];
  peopleInvolved?: string[];
  quote?: string;
}

export interface RealJourneyHelperPerson {
  name: string;
  role: string;
  avatar?: string;
  organization?: string;
  contribution: string;
}

export interface RealJourneyDiscoveredOpp {
  title: string;
  type: string;
  impact: string;
}

export interface RealJourney {
  id: string;
  studentName: string;
  studentAvatar: string;
  studentTitle: string;
  universityOrRole: string;
  startingPointLevel: string; // e.g. "Class 10 High School", "Tier 2 College", "Self-Taught"
  domain: 'Biology & MedTech' | 'AI & Computer Science' | 'Quantum & Physics' | 'Aerospace & Robotics' | 'Social Impact & Policy';
  storyHeadline: string;
  summary: string;
  timeframe: string;
  
  // Required components
  startingPoint: string;
  challenge: string;
  keyDecisions: string[];
  peopleWhoHelped: RealJourneyHelperPerson[];
  opportunitiesDiscovered: RealJourneyDiscoveredOpp[];
  skillsDeveloped: string[];
  outcome: string;
  lessonsLearned: string[];
  
  // Visual Step Flow
  steps: RealJourneyStep[];

  likesCount: number;
  bookmarksCount?: number;
  isFeatured?: boolean;
}

export type MapCategory = 
  | 'Universities'
  | 'Research'
  | 'Startups'
  | 'Competitions'
  | 'Internships'
  | 'Social Impact'
  | 'Scholarships';

export interface MapOpportunityItem {
  id: string;
  title: string;
  category: MapCategory;
  categoryEmoji: string;
  organization: string;
  locationName: string;
  country: string;
  coordinates: { x: number; y: number; lat: number; lng: number };
  fundingOrPrize: string;
  deadline: string;
  eligibility: string;
  description: string;
  requirements: string[];
  applyUrl: string;
  isVerifiedDemoData: boolean;
  tags: string[];
}

export interface MapLocationHub {
  id: string;
  name: string;
  country: string;
  region: 'North America' | 'Europe' | 'Asia-Pacific' | 'Latin America' | 'Africa' | 'Global Remote';
  coordinates: { x: number; y: number; lat: number; lng: number };
  description: string;
  opportunitiesCount: number;
}

export interface AskAuraPathway {
  title: string;
  description: string;
  suitedFor: string;
  keyMilestones: string[];
}

export interface AskAuraAuraSectionLink {
  sectionId: NavigationTab;
  title: string;
  description: string;
  badgeLabel?: string;
}

export type AuraContentType = 'guidance' | 'verified_info' | 'user_community' | 'external_opportunity';

export interface AskAuraNextStep {
  title: string;
  timeframe: string;
  action: string;
  contentType: AuraContentType;
}

export interface AskAuraGuidanceResult {
  question: string;
  overviewHeading: string;
  structuredGuidance: string[];
  possiblePathways: AskAuraPathway[];
  reflectionQuestions: string[];
  relevantAuraSections: AskAuraAuraSectionLink[];
  suggestedNextSteps: AskAuraNextStep[];
}



