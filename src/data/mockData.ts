import { PassportData, Opportunity, Mentor, CoLabProject, CareerRole } from "../types";

export const initialPassport: PassportData = {
  studentId: "AURA-8829-X9",
  name: "Alex Chen",
  handle: "@alexchen_ai",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300",
  university: "Stanford University",
  degree: "B.S. Computer Science & AI Systems",
  gradYear: "Class of 2026",
  location: "Palo Alto, CA & Remote",
  impactPoints: 3420,
  globalRank: 142,
  bio: "Passionate about decentralized AI, quantum computing, and peer-to-peer knowledge sharing. Building open tools for global student research.",
  defaultPrivacy: 'Public',

  aboutMe: {
    bio: "Passionate about decentralized AI, quantum computing, and peer-to-peer knowledge sharing. Building open tools for global student research.",
    headline: "AI & Quantum Systems Researcher • Building Decentralized Knowledge Tools",
    academicPhilosophy: "Pioneering open, verifiable AI research through peer collaboration and lightweight edge systems.",
    websiteUrl: "https://alexchen.dev",
    githubUrl: "https://github.com/alexchen-ai",
    linkedinUrl: "https://linkedin.com/in/alexchen-ai",
    orcid: "0009-0002-8821-9210",
    privacy: 'Public'
  },

  education: [
    {
      id: "edu-1",
      institution: "Stanford University",
      degree: "B.S. Computer Science",
      fieldOfStudy: "Artificial Intelligence & Distributed Systems",
      startYear: "2022",
      endYear: "2026 (Expected)",
      gpa: "3.94 / 4.0",
      honors: ["Dean's Honors List (3 Years)", "Presidential STEM Scholar"],
      coursework: ["CS229 Machine Learning", "CS240 Advanced Operating Systems", "CS251 Crypto & Blockchain", "PHYS120 Quantum Mechanics"],
      isVerified: true,
      verifiedBy: "Stanford Registrar & Student Verification System",
      privacy: 'Public'
    },
    {
      id: "edu-2",
      institution: "Oxford University Study Abroad",
      degree: "Visiting Scholar Certificate",
      fieldOfStudy: "Quantum Information Theory",
      startYear: "Spring 2024",
      endYear: "Spring 2024",
      honors: ["First-Class Tutorial Evaluation"],
      coursework: ["Quantum Algorithms", "Error-Correcting Codes"],
      isVerified: true,
      verifiedBy: "Oxford Exchange Office",
      privacy: 'Community'
    }
  ],

  skills: [
    {
      id: "sk-1",
      skill: "Machine Learning (PyTorch & JAX)",
      category: "AI & Data Science",
      level: "Master",
      isVerified: true,
      verifiedBy: "DeepMind Academy & Stanford AI Lab",
      verifyHash: "0x89F2A9C39A12B418",
      endorsementsCount: 14,
      privacy: 'Public'
    },
    {
      id: "sk-2",
      skill: "Distributed Systems & Rust",
      category: "Systems & Security",
      level: "Proficient",
      isVerified: true,
      verifiedBy: "Stanford OpenLab Council",
      verifyHash: "0x41B8C8A2F10C99E",
      endorsementsCount: 9,
      privacy: 'Public'
    },
    {
      id: "sk-3",
      skill: "React & TypeScript UI Engineering",
      category: "Frameworks & Tools",
      level: "Master",
      isVerified: true,
      verifiedBy: "AURA Co-Lab Council",
      verifyHash: "0x12D9E8F9102B3A1",
      endorsementsCount: 11,
      privacy: 'Public'
    },
    {
      id: "sk-4",
      skill: "Quantum Algorithms & Qiskit",
      category: "Research & Soft Skills",
      level: "Proficient",
      isVerified: true,
      verifiedBy: "IBM Quantum Developer Program",
      verifyHash: "0x77A1C2E4B90F212",
      endorsementsCount: 6,
      privacy: 'Community'
    },
    {
      id: "sk-5",
      skill: "Zero-Knowledge Cryptography (ZK-SNARKs)",
      category: "Systems & Security",
      level: "Novice",
      isVerified: false,
      endorsementsCount: 2,
      privacy: 'Connections'
    },
    {
      id: "sk-6",
      skill: "CUDA & PyTorch C++ Triton Kernels",
      category: "AI & Data Science",
      level: "Proficient",
      isVerified: false,
      endorsementsCount: 4,
      privacy: 'Community'
    }
  ],

  projects: [
    {
      id: "proj-1",
      title: "Q-Crypt: Post-Quantum Lattice Encryption Protocol",
      role: "Lead Systems Architect & Cryptography Lead",
      problemStatement: "Classical RSA encryption will become vulnerable to quantum decryption. Student research networks need lightweight lattice cryptography running in mobile browsers.",
      description: "Building an open-source zero-knowledge lattice encryption library in Rust and WebAssembly tailored for peer-to-peer student communications.",
      techStack: ["Rust", "WebAssembly", "TypeScript", "Kyber1024", "Cryptography"],
      githubUrl: "https://github.com/alexchen-ai/q-crypt-wasm",
      demoUrl: "https://qcrypt.aura.network",
      isVerified: true,
      verifiedBy: "Stanford OpenLab & DEFCON Student Track",
      verifyHash: "0x992B1C3A8812EF",
      privacy: 'Public'
    },
    {
      id: "proj-2",
      title: "MedAssist AI: Low-Bandwidth Edge Diagnostic Agent",
      role: "Co-Founder & ML Quantization Engineer",
      problemStatement: "Off-grid rural clinics lack internet connectivity and radiologists to interpret diagnostic scans in real time.",
      description: "Quantized 3B vision AI models to run on $50 Raspberry Pi devices to analyze ultrasound scans offline.",
      techStack: ["PyTorch", "ONNX", "Raspberry Pi", "C++", "Computer Vision"],
      githubUrl: "https://github.com/alexchen-ai/medassist-edge",
      isVerified: true,
      verifiedBy: "Global Health Hackathon Committee",
      verifyHash: "0x33C11E892A001F",
      privacy: 'Public'
    },
    {
      id: "proj-3",
      title: "OpenResearch Graph Citation Synthesizer",
      role: "Independent Author",
      problemStatement: "Student researchers waste hundreds of hours reading duplicate literature across ArXiv and PubMed.",
      description: "Building a graph neural network and vector search engine mapping cross-disciplinary paper citation trees.",
      techStack: ["Python", "Neo4j", "FastAPI", "React", "LLM Embeddings"],
      githubUrl: "https://github.com/alexchen-ai/open-research-graph",
      isVerified: false,
      privacy: 'Community'
    }
  ],

  achievements: [
    {
      id: "ach-1",
      title: "Global AI Scholar Fellow 2025",
      organization: "AURA Foundation & MIT Media Lab",
      date: "Jan 2025",
      description: "Selected as one of 25 global undergraduate fellows pioneering decentralized open-source AI models.",
      impactPointsReward: 1200,
      isVerified: true,
      verifyHash: "0x89F2A9C3",
      privacy: 'Public'
    },
    {
      id: "ach-2",
      title: "Stanford Dean's Honors List",
      organization: "Stanford School of Engineering",
      date: "2023 - 2025",
      description: "Maintained GPA in top 5% of CS department across 6 consecutive academic quarters.",
      isVerified: true,
      verifyHash: "0x41B8C8A2",
      privacy: 'Public'
    },
    {
      id: "ach-3",
      title: "NeurIPS Student Workshop Honorable Mention",
      organization: "NeurIPS Conference Committee",
      date: "Dec 2024",
      description: "Recognized for preliminary research on lightweight multi-modal model compression.",
      impactPointsReward: 600,
      isVerified: true,
      verifyHash: "0x12D9E8F9",
      privacy: 'Public'
    }
  ],

  competitions: [
    {
      id: "comp-1",
      competitionName: "OpenAI Global Student AI Sprint 2025",
      organizer: "OpenAI & AURA Ecosystem",
      placement: "1st Place Grand Winner ($25,000 Prize)",
      projectSubmitted: "MedAssist AI Diagnostic Agent",
      date: "Mar 2025",
      prize: "$25,000 + $10,000 OpenAI API Compute Credits",
      isVerified: true,
      verifiedBy: "OpenAI Student Jury",
      verifyHash: "0x77E12A9B820C",
      privacy: 'Public'
    },
    {
      id: "comp-2",
      competitionName: "MIT HackNation HealthTech Challenge",
      organizer: "MIT & Harvard Health",
      placement: "Grand Winner - Accessibility Track",
      projectSubmitted: "EduBridge Mesh Learning Platform",
      date: "Nov 2024",
      prize: "$5,000 Micro-Grant",
      isVerified: true,
      verifiedBy: "MIT HackNation Organizers",
      verifyHash: "0x88B11C209F1A",
      privacy: 'Public'
    },
    {
      id: "comp-3",
      competitionName: "ICPC North America Regional Programming Contest",
      organizer: "ACM ICPC Council",
      placement: "Top 10 Regional Finalist",
      date: "Oct 2024",
      isVerified: true,
      verifiedBy: "ICPC Regional Director",
      privacy: 'Public'
    }
  ],

  research: [
    {
      id: "res-1",
      title: "Lightweight Lattice-Based Encryption for Mobile Peer Student Networks",
      venue: "ArXiv Preprint & Submitted to IEEE Security & Privacy 2026",
      role: "First Author",
      date: "Feb 2025",
      abstract: "We introduce a novel WebAssembly implementation of Kyber1024 optimized for memory-constrained browser workers, achieving 14ms key exchange latencies on consumer smartphones.",
      paperUrl: "https://arxiv.org/abs/2503.0112",
      doiOrArxiv: "ArXiv: 2503.0112",
      isVerified: true,
      verifiedBy: "ArXiv Open Repository & Stanford Faculty Advisor",
      privacy: 'Public'
    },
    {
      id: "res-2",
      title: "Quantized 3B Vision Models on Low-Power Edge Microcontrollers",
      venue: "IEEE AI for Social Good Workshop",
      role: "Co-Author",
      date: "Under Peer Review",
      abstract: "Evaluating 4-bit INT quantization limits on ARM Cortex-A series chips for real-time diagnostic scan classification without cloud connectivity.",
      isVerified: false,
      privacy: 'Community'
    }
  ],

  certifications: [
    {
      id: "cert-1",
      title: "Global AI Scholar Fellow",
      issuer: "AURA Foundation & MIT",
      date: "Jan 2025",
      verifyHash: "0x89f2a...c39a",
      credentialUrl: "https://aura.ecosystem/credentials/0x89f2a",
      isVerified: true,
      privacy: 'Public'
    },
    {
      id: "cert-2",
      title: "IBM Quantum Certified Developer",
      issuer: "IBM Quantum Network",
      date: "Oct 2024",
      verifyHash: "0x77a1c...2e4b",
      credentialUrl: "https://ibm.com/credentials/quantum-alexchen",
      isVerified: true,
      privacy: 'Public'
    },
    {
      id: "cert-3",
      title: "Verified Human Library Peer Mentor",
      issuer: "AURA Ecosystem",
      date: "Nov 2024",
      verifyHash: "0x41b8c...a82f",
      isVerified: true,
      privacy: 'Public'
    }
  ],

  experience: [
    {
      id: "exp-1",
      role: "AI Systems Research Fellow",
      organization: "Stanford AI Lab & AURA Network",
      location: "Palo Alto, CA",
      period: "June 2025 - Present",
      description: "Researching edge neural quantization and peer-to-peer federated learning protocols for privacy-preserving AI models.",
      keyDeliverables: [
        "Architected P2P model weight sync reduced bandwidth usage by 42%",
        "Co-authored 1 ArXiv preprint on lattice cryptography in WebAssembly",
        "Mentored 6 undergraduate students in PyTorch Triton programming"
      ],
      isVerified: true,
      verifiedBy: "Stanford AI Lab Director",
      privacy: 'Public'
    },
    {
      id: "exp-2",
      role: "Software Engineering Intern - Distributed Systems",
      organization: "Cloudflare Workers Team",
      location: "Austin, TX (Hybrid)",
      period: "May 2024 - Aug 2024",
      description: "Built edge key-value cache warming daemon in Rust for Cloudflare Workers KV.",
      keyDeliverables: [
        "Reduced p99 cold-start read latency by 18ms across 300 edge PoPs",
        "Wrote 100% test-covered Rust service deployed to production"
      ],
      isVerified: true,
      verifiedBy: "Cloudflare HR & Engineering Manager",
      privacy: 'Public'
    },
    {
      id: "exp-3",
      role: "Computer Science Teaching Assistant",
      organization: "Stanford CS Department",
      location: "Palo Alto, CA",
      period: "Sept 2023 - May 2024",
      description: "Led weekly lab sections and code reviews for CS106B Programming Abstractions in C++.",
      keyDeliverables: [
        "Taught 45 students data structures, memory management, and recursion",
        "Graded 200+ homework assignments with detailed algorithmic feedback"
      ],
      isVerified: true,
      verifiedBy: "Stanford CS Department Head",
      privacy: 'Community'
    }
  ],

  interests: {
    domains: [
      "Decentralized AI & P2P Networks",
      "Post-Quantum Cryptography",
      "Edge Machine Learning Quantization",
      "Open Academic Research Infrastructure",
      "Neurotech & Brain-Computer Interfaces"
    ],
    topicsOfExploration: [
      "Zero-Knowledge SNARKs in Mobile Browsers",
      "Biomorphic Hardware Accelerators",
      "Autonomous Multi-Agent Swarms"
    ],
    learningRadar: [
      "Triton GPU Kernel Optimization",
      "Homomorphic Encryption Libraries",
      "WebAssembly Multi-threading Benchmarks"
    ],
    privacy: 'Public'
  },

  careerGoals: [
    {
      id: "cg-1",
      targetRole: "AI Research Scientist & Systems Architect",
      preferredIndustry: "Frontier AI Research Labs & Open Science Foundations",
      timeline: "Post-Graduation 2026",
      missionStatement: "Build resilient, open, privacy-first AI infrastructure that empowers sovereign student researchers globally without central gatekeepers.",
      milestones: [
        "Publish 2 peer-reviewed first-author papers at NeurIPS / ICML",
        "Release Q-Crypt v1.0 open-source library used by >10,000 student developers",
        "Secure PhD fellowship or Research Scientist role at top AI lab"
      ],
      privacy: 'Public'
    }
  ],

  communityContributions: [
    {
      id: "cc-1",
      activity: "Mentored 12 junior students on Python & Machine Learning basics",
      category: "Mentorship",
      points: 450,
      date: "May 2025",
      isVerified: true,
      verifiedBy: "AURA Human Library Council",
      privacy: 'Public'
    },
    {
      id: "cc-2",
      activity: "Published Open-Source Climate AI Dataset on Hugging Face",
      category: "Open Source",
      points: 800,
      date: "Apr 2025",
      isVerified: true,
      verifiedBy: "Hugging Face Open Datasets Hub",
      privacy: 'Public'
    },
    {
      id: "cc-3",
      activity: "Peer-reviewed 8 research proposals in Co-Lab Builders Lab",
      category: "Peer Review",
      points: 320,
      date: "Feb 2025",
      isVerified: true,
      verifiedBy: "Co-Lab Editorial Board",
      privacy: 'Public'
    },
    {
      id: "cc-4",
      activity: "Organized Stanford Student Open Source Hackathon & Workshop",
      category: "Campus Ambassador",
      points: 500,
      date: "Jan 2025",
      isVerified: false,
      privacy: 'Community'
    }
  ],

  verifiedSkills: [
    { skill: "Machine Learning (PyTorch)", level: "Master", verifiedBy: "DeepMind Academy" },
    { skill: "Distributed Systems & Rust", level: "Proficient", verifiedBy: "Stanford OpenLab" },
    { skill: "React & TypeScript UI", level: "Master", verifiedBy: "AURA Co-Lab Council" },
    { skill: "Quantum Algorithms", level: "Proficient", verifiedBy: "IBM Quantum Certificate" },
    { skill: "Policy & Ethics in AI", level: "Proficient", verifiedBy: "UNESCO Youth Assembly" }
  ],
  endorsements: [
    { endorserName: "Dr. Elena Vance", title: "Principal Scientist @ CERN Quantum", quote: "Alex showed phenomenal grasp of distributed state synchronization during our 1:1 Human Library session. Exceptionally promising engineer." },
    { endorserName: "Marcus Thorne", title: "Partner @ NextGen Catalyst VC", quote: "Alex led the Q-Crypt Co-Lab team with extreme discipline and delivered a functioning prototype ahead of deadline." }
  ],
  impactContributions: [
    { activity: "Mentored 12 junior students on Python & ML", points: 450, date: "May 2025" },
    { activity: "Published Open-Source Dataset on Climate AI", points: 800, date: "Apr 2025" },
    { activity: "Won 1st Place in Global Student AI Sprint", points: 1200, date: "Mar 2025" },
    { activity: "Peer-reviewed 8 research proposals in Co-Lab", points: 320, date: "Feb 2025" }
  ]
};

export const initialOpportunities: Opportunity[] = [
  {
    id: "opp-1",
    title: "CERN Quantum & AI Summer Research Fellowship 2026",
    type: "Research",
    organization: "CERN & AURA Global Research Council",
    location: "Geneva, Switzerland (Hybrid Available)",
    isRemote: true,
    region: "Europe",
    deadline: "Aug 02, 2026",
    daysRemaining: 12,
    createdAt: "1 day ago",
    isNewlyAdded: true,
    auraMatchScore: 98,
    tags: ["Quantum Computing", "PyTorch", "Physics", "Machine Learning"],
    relevantCareerRoles: ["AI Research Scientist & Model Architect", "Quantum Software & Cryptography Lead"],
    educationLevel: "Undergraduate",
    eligibility: "Enrolled in STEM Bachelor's or Master's program with minimum 3.2 GPA or verified AURA Passport skills.",
    stipendOrPrize: "$8,500 Monthly Stipend + Flight & Housing Cover",
    description: "Immerse yourself in cutting-edge particle physics data processing using neural quantum states and distributed GPU clusters at CERN particle accelerator labs.",
    requirements: [
      "Enrolled in STEM Bachelor/Master (CS, Physics, Math, EE)",
      "Proficiency in Python/PyTorch or Rust",
      "Solid foundation in Linear Algebra & Vector Calculus"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 4 of 5 recommended skills"
    ],
    matchedSkillsCount: 4,
    totalRecommendedSkillsCount: 5,
    suggestedSkillToDevelop: "Quantum Circuit Optimization",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "4 of 5 recommended skills"
    },
    isBookmarked: true,
    applyUrl: "https://cern.ch/fellowships/2026-quantum",
    verifiedBadge: true,
    dataSourceType: "Verified Live Partner Data"
  },
  {
    id: "opp-2",
    title: "OpenAI Global Student Generative AI Sprint 2026",
    type: "Hackathons",
    organization: "OpenAI & AURA Ecosystem",
    location: "Worldwide Online",
    isRemote: true,
    region: "Global Remote",
    deadline: "July 28, 2026",
    daysRemaining: 7,
    createdAt: "3 hours ago",
    isNewlyAdded: true,
    auraMatchScore: 95,
    tags: ["LLM Agents", "TypeScript", "React", "Multi-modal"],
    relevantCareerRoles: ["Full-Stack AI Systems Product Engineer", "AI Research Scientist & Model Architect"],
    educationLevel: "All Education Levels",
    eligibility: "Open to enrolled high school, undergraduate, and graduate students globally. Solo or teams of 2-4.",
    stipendOrPrize: "$100,000 Total Prize Pool + $25k API Compute Credits",
    description: "48-hour global sprint building autonomous AI agents for planetary health, open scientific discovery, and accessible education tools.",
    requirements: [
      "Student ID verification or verified AURA Passport",
      "Working web demo or open repository",
      "Submission includes 2-minute video overview"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 4 of 5 recommended skills"
    ],
    matchedSkillsCount: 4,
    totalRecommendedSkillsCount: 5,
    suggestedSkillToDevelop: "Python",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "4 of 5 recommended skills"
    },
    isBookmarked: true,
    applyUrl: "https://openai.com/student-hackathon-2026",
    verifiedBadge: true,
    dataSourceType: "Verified Live Partner Data"
  },
  {
    id: "opp-3",
    title: "Google DeepMind Student AI Research Internship",
    type: "Internships",
    organization: "Google DeepMind",
    location: "London, UK & Mountain View, CA",
    isRemote: false,
    region: "USA",
    deadline: "Aug 15, 2026",
    daysRemaining: 25,
    createdAt: "2 days ago",
    isNewlyAdded: false,
    auraMatchScore: 93,
    tags: ["Reinforcement Learning", "PyTorch", "Neural Architectures", "High Pay"],
    relevantCareerRoles: ["AI Research Scientist & Model Architect"],
    educationLevel: "Undergraduate",
    eligibility: "Penultimate or final year Undergraduate, Master's, or PhD students in Computer Science, Math, or AI.",
    stipendOrPrize: "$10,500 Monthly + Full Relocation & Housing Allowance",
    description: "Contribute to foundational research in general intelligence systems, agent memory networks, multi-modal reasoning models, and AI alignment.",
    requirements: [
      "Published research paper or strong open-source GitHub portfolio",
      "Strong mathematical background in optimization and probability",
      "Fluency in PyTorch or JAX"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 4 of 5 recommended skills"
    ],
    matchedSkillsCount: 4,
    totalRecommendedSkillsCount: 5,
    suggestedSkillToDevelop: "JAX",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "4 of 5 recommended skills"
    },
    isBookmarked: false,
    applyUrl: "https://deepmind.google/careers/internships",
    verifiedBadge: true,
    dataSourceType: "Verified Live Partner Data"
  },
  {
    id: "opp-4",
    title: "Rhodes Scholarship for Global STEM Leaders 2027",
    type: "Scholarships",
    organization: "Rhodes Trust & University of Oxford",
    location: "Oxford, United Kingdom",
    isRemote: false,
    region: "Europe",
    deadline: "Sept 30, 2026",
    daysRemaining: 71,
    createdAt: "5 days ago",
    isNewlyAdded: false,
    auraMatchScore: 91,
    tags: ["Full Scholarship", "Oxford", "Deep Tech Leadership", "Postgraduate"],
    relevantCareerRoles: ["AI Research Scientist & Model Architect", "Quantum Software & Cryptography Lead"],
    educationLevel: "Undergraduate",
    eligibility: "Graduating seniors or recent graduates under age 25 with outstanding academic achievement and public leadership.",
    stipendOrPrize: "Fully Funded University Tuition + £19,000 Annual Living Stipend",
    description: "The world's premier postgraduate scholarship supporting outstanding young leaders to pursue full-time Master's or DPhil degrees at Oxford.",
    requirements: [
      "Graduating Bachelor's degree with high honors",
      "Proven leadership in technology, research, or community service",
      "3 letters of academic recommendation"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 3 of 4 recommended skills"
    ],
    matchedSkillsCount: 3,
    totalRecommendedSkillsCount: 4,
    suggestedSkillToDevelop: "Academic Policy Writing",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "3 of 4 recommended skills"
    },
    isBookmarked: false,
    applyUrl: "https://rhodeshouse.ox.ac.uk/apply",
    verifiedBadge: true,
    dataSourceType: "Verified Live Partner Data"
  },
  {
    id: "opp-5",
    title: "Thiel Fellowship 2026 Dorm Room Innovators",
    type: "Fellowships",
    organization: "Thiel Foundation",
    location: "Palo Alto, CA & Remote",
    isRemote: true,
    region: "Global Remote",
    deadline: "Aug 20, 2026",
    daysRemaining: 30,
    createdAt: "4 days ago",
    isNewlyAdded: false,
    auraMatchScore: 88,
    tags: ["Startups", "Quantum Computing", "Deep Tech", "$100k Grant"],
    relevantCareerRoles: ["Quantum Software & Cryptography Lead", "Full-Stack AI Systems Product Engineer"],
    educationLevel: "Undergraduate",
    eligibility: "Young founders under age 23 building transformative deep tech, open source software, or scientific breakthroughs.",
    stipendOrPrize: "$100,000 Non-dilutive Cash Grant over 2 Years",
    description: "Two-year program offering young innovators a $100,000 grant and direct mentorship from top Silicon Valley founders and investors.",
    requirements: [
      "Ages 22 or younger",
      "Working prototype or significant open-source research breakthrough",
      "Willingness to build full-time"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 3 of 5 recommended skills"
    ],
    matchedSkillsCount: 3,
    totalRecommendedSkillsCount: 5,
    suggestedSkillToDevelop: "Venture Capital Pitching",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "3 of 5 recommended skills"
    },
    isBookmarked: false,
    applyUrl: "https://thielfellowship.org",
    verifiedBadge: true,
    dataSourceType: "Verified Live Partner Data"
  },
  {
    id: "opp-6",
    title: "World Student Algorithmic Trading Cup",
    type: "Competitions",
    organization: "QuantConnect & AURA Trading Lab",
    location: "Worldwide Online",
    isRemote: true,
    region: "Global Remote",
    deadline: "Aug 05, 2026",
    daysRemaining: 15,
    createdAt: "Just now",
    isNewlyAdded: true,
    auraMatchScore: 87,
    tags: ["Distributed Systems", "Rust", "Quantitative Finance", "C++"],
    relevantCareerRoles: ["Full-Stack AI Systems Product Engineer"],
    educationLevel: "All Education Levels",
    eligibility: "Undergraduate and graduate students with interest in low-latency algorithms, Rust, or quantitative strategies.",
    stipendOrPrize: "$50,000 Prize Pool + Fast-Track HFT Interviews",
    description: "Develop low-latency automated trading strategies and backtest against 10 years of institutional tick data in Python and Rust.",
    requirements: [
      "Backtested algorithm meeting Sharpe ratio > 2.0",
      "Code submitted in Python or Rust",
      "Open to university student teams"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 4 of 5 recommended skills"
    ],
    matchedSkillsCount: 4,
    totalRecommendedSkillsCount: 5,
    suggestedSkillToDevelop: "Rust",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "4 of 5 recommended skills"
    },
    isBookmarked: false,
    applyUrl: "https://quantconnect.com/cup-2026",
    verifiedBadge: false,
    dataSourceType: "Curated Demo Opportunity"
  },
  {
    id: "opp-7",
    title: "Stanford AI Graduate Specialization Early Admissions",
    type: "University Admissions",
    organization: "Stanford University School of Engineering",
    location: "Stanford, CA, USA",
    isRemote: false,
    region: "USA",
    deadline: "Aug 28, 2026",
    daysRemaining: 38,
    createdAt: "3 days ago",
    isNewlyAdded: false,
    auraMatchScore: 96,
    tags: ["Stanford", "MS CS", "AI Systems", "Graduate Admissions"],
    relevantCareerRoles: ["AI Research Scientist & Model Architect"],
    educationLevel: "Undergraduate",
    eligibility: "Stanford CS undergraduates applying for Coterminal MS CS degree in Artificial Intelligence specialization.",
    stipendOrPrize: "Teaching Assistantships (TA) & Full Tuition Waiver Available",
    description: "Accelerated master's degree path for Stanford CS undergraduates specializing in multi-modal foundational AI architectures, computer vision, and NLP.",
    requirements: [
      "Enrolled Stanford CS undergraduate senior",
      "GPA >= 3.5 in CS core courses",
      "Statement of Purpose detailing AI research focus"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 5 of 5 recommended skills"
    ],
    matchedSkillsCount: 5,
    totalRecommendedSkillsCount: 5,
    suggestedSkillToDevelop: "Advanced Machine Learning Theory",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "5 of 5 recommended skills"
    },
    isBookmarked: false,
    applyUrl: "https://cs.stanford.edu/admissions/coterm",
    verifiedBadge: true,
    dataSourceType: "Verified Live Partner Data"
  },
  {
    id: "opp-8",
    title: "Oxford-Stanford Quantum Exchange Scholar Program",
    type: "Study Abroad",
    organization: "University of Oxford Clarendon Laboratory & Stanford",
    location: "Oxford, UK",
    isRemote: false,
    region: "Europe",
    deadline: "Aug 08, 2026",
    daysRemaining: 18,
    createdAt: "2 days ago",
    isNewlyAdded: false,
    auraMatchScore: 92,
    tags: ["Oxford", "Quantum Algorithms", "Study Abroad", "Full Grant"],
    relevantCareerRoles: ["Quantum Software & Cryptography Lead"],
    educationLevel: "Undergraduate",
    eligibility: "STEM undergraduates in physics, computer science, or mathematics with interest in quantum hardware & software.",
    stipendOrPrize: "Full Tuition Coverage + £6,000 Living Grant + Flights",
    description: "Spend 1-2 semesters conducting hands-on research in quantum error correction and topological qubits at Oxford Clarendon Laboratory.",
    requirements: [
      "Completion of Quantum Mechanics or Quantum Computing coursework",
      "Faculty recommendation letter",
      "AURA Passport Quantum skill endorsement"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 4 of 5 recommended skills"
    ],
    matchedSkillsCount: 4,
    totalRecommendedSkillsCount: 5,
    suggestedSkillToDevelop: "Qiskit Quantum Hardware",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "4 of 5 recommended skills"
    },
    isBookmarked: false,
    applyUrl: "https://physics.ox.ac.uk/quantum-exchange",
    verifiedBadge: true,
    dataSourceType: "Verified Live Partner Data"
  },
  {
    id: "opp-9",
    title: "Junior Quantum Software Engineer @ Rigetti Computing",
    type: "Jobs",
    organization: "Rigetti Computing",
    location: "Berkeley, CA (Hybrid)",
    isRemote: false,
    region: "USA",
    deadline: "Sept 15, 2026",
    daysRemaining: 56,
    createdAt: "1 day ago",
    isNewlyAdded: true,
    auraMatchScore: 89,
    tags: ["Quantum Computing", "Rust", "Python", "Full-time Entry"],
    relevantCareerRoles: ["Quantum Software & Cryptography Lead"],
    educationLevel: "Undergraduate",
    eligibility: "Graduating seniors or recent graduates with hands-on experience in quantum compilers, PyQuil, Qiskit, or Rust.",
    stipendOrPrize: "$135,000 - $165,000 Base Salary + Stock Options",
    description: "Build quantum circuit compilation passes, pulse-level control pipelines, and cloud APIs for Rigetti superconducting quantum processors.",
    requirements: [
      "Bachelor's degree in CS, Physics, or Electrical Engineering",
      "Experience with Python and C++ or Rust",
      "Understanding of quantum gate synthesis"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 4 of 5 recommended skills"
    ],
    matchedSkillsCount: 4,
    totalRecommendedSkillsCount: 5,
    suggestedSkillToDevelop: "PyQuil Pulse Control",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "4 of 5 recommended skills"
    },
    isBookmarked: false,
    applyUrl: "https://rigetti.com/careers/quantum-software-eng",
    verifiedBadge: false,
    dataSourceType: "Curated Demo Opportunity"
  },
  {
    id: "opp-10",
    title: "NASA Space Apps Open Payload Student Project",
    type: "Projects",
    organization: "NASA Goddard & AURA Space Tech Lab",
    location: "Remote / Worldwide",
    isRemote: true,
    region: "Global Remote",
    deadline: "Sept 10, 2026",
    daysRemaining: 51,
    createdAt: "4 days ago",
    isNewlyAdded: false,
    auraMatchScore: 86,
    tags: ["Remote Sensing", "PyTorch", "Satellite Data", "Open Source"],
    relevantCareerRoles: ["Climate Tech & Spatial AI Engineer"],
    educationLevel: "All Education Levels",
    eligibility: "Open to university student teams building open-source remote sensing software for CubeSat satellite payloads.",
    stipendOrPrize: "$20,000 Equipment Grant + NASA Supercomputer Compute Hours",
    description: "Design and fly autonomous AI software payloads on NASA educational CubeSats to perform real-time onboard wildfire and cloud detection.",
    requirements: [
      "Open-source GitHub project proposal",
      "Team of 3-5 students with embedded PyTorch or Rust skills",
      "Bi-weekly progress demos to NASA mentor team"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 3 of 4 recommended skills"
    ],
    matchedSkillsCount: 3,
    totalRecommendedSkillsCount: 4,
    suggestedSkillToDevelop: "Satellite Remote Sensing GIS",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "3 of 4 recommended skills"
    },
    isBookmarked: false,
    applyUrl: "https://spaceapps.nasa.gov/payload-2026",
    verifiedBadge: true,
    dataSourceType: "Verified Live Partner Data"
  },
  {
    id: "opp-11",
    title: "UNICEF Digital Inclusion STEM Volunteer Corps",
    type: "Volunteering",
    organization: "UNICEF Innovation & AURA Foundation",
    location: "Remote / Global",
    isRemote: true,
    region: "Global Remote",
    deadline: "Dec 31, 2026",
    daysRemaining: 163,
    createdAt: "6 days ago",
    isNewlyAdded: false,
    auraMatchScore: 82,
    tags: ["Mentorship", "Social Good", "Education", "Impact Points"],
    relevantCareerRoles: ["Full-Stack AI Systems Product Engineer"],
    educationLevel: "All Education Levels",
    eligibility: "University students willing to dedicate 2 hours per week to mentor high school students in underserved rural communities.",
    stipendOrPrize: "Earn up to +1,200 Verified AURA Passport Impact Points + Official UN Certificate",
    description: "Provide virtual 1:1 coding mentorship, review Python projects, and inspire the next generation of computer scientists across 18 countries.",
    requirements: [
      "Patience and passion for teaching STEM subjects",
      "2 hours per week availability for 8 weeks",
      "Verified student standing on AURA Passport"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 4 of 5 recommended skills"
    ],
    matchedSkillsCount: 4,
    totalRecommendedSkillsCount: 5,
    suggestedSkillToDevelop: "Peer Curriculum Mentoring",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "4 of 5 recommended skills"
    },
    isBookmarked: false,
    applyUrl: "https://unicef.org/innovation/stem-mentors",
    verifiedBadge: false,
    dataSourceType: "Curated Demo Opportunity"
  },
  {
    id: "opp-12",
    title: "XPRIZE Carbon Removal Student Innovation Challenge",
    type: "Innovation Challenges",
    organization: "XPRIZE Foundation & Elon Musk Foundation",
    location: "Global Remote",
    isRemote: true,
    region: "Global Remote",
    deadline: "Aug 01, 2026",
    daysRemaining: 11,
    createdAt: "12 hours ago",
    isNewlyAdded: true,
    auraMatchScore: 90,
    tags: ["Climate Tech", "AI for Earth", "$5M Grants", "Sustainability"],
    relevantCareerRoles: ["Climate Tech & Spatial AI Engineer"],
    educationLevel: "Undergraduate",
    eligibility: "Student-led teams developing verifiable carbon sequestration models, atmospheric sensors, or climate AI tools.",
    stipendOrPrize: "$5,000,000 Total Student Prize Pool ($250,000 per Winning Student Team)",
    description: "Global challenge rewarding student teams building scalable technology that can remove carbon dioxide directly from the atmosphere or oceans.",
    requirements: [
      "Undergraduate or graduate student team leader",
      "Detailed engineering plan & energy balance calculations",
      "Working prototype or computer simulation"
    ],
    whyRelevantReasons: [
      "✓ Matches your interests",
      "✓ Matches your education level",
      "✓ Matches your selected career path",
      "✓ You have 4 of 5 recommended skills"
    ],
    matchedSkillsCount: 4,
    totalRecommendedSkillsCount: 5,
    suggestedSkillToDevelop: "Carbon Sequestration Physics",
    matchBreakdown: {
      matchesInterests: true,
      matchesEducation: true,
      matchesCareerPath: true,
      skillsMatchedText: "4 of 5 recommended skills"
    },
    isBookmarked: false,
    applyUrl: "https://xprize.org/carbon-removal-student",
    verifiedBadge: true,
    dataSourceType: "Verified Live Partner Data"
  }
];

export const initialMentors: Mentor[] = [
  {
    id: "men-1",
    name: "Dr. Elena Vance",
    title: "Principal Quantum Physicist",
    organization: "CERN Quantum Technology Initiative",
    location: "Geneva, Switzerland",
    category: "Scientists",
    bio: "Pioneering hybrid quantum-classical algorithms for particle physics and dark matter simulation. Passionate about empowering underrepresented students in fundamental sciences.",
    careerField: "Quantum Computing & Deep Physics",
    education: "Ph.D. Theoretical Physics @ ETH Zurich",
    researchFocus: "Quantum Error Correction & Hybrid Neural Quantum States",
    experienceLevel: "Senior / Lead (15 yrs)",
    keyProjects: ["CERN Q-Sim Open Library", "Particle Sensor Neural Network"],
    interests: ["Women in Physics", "Open Science", "Undergrad Research Mentorship"],
    expertiseTags: ["Quantum Computing", "Deep Physics", "Academic Research", "PhD Applications", "Linear Algebra"],
    whatIStudied: "Theoretical Physics & Applied Mathematics at ETH Zurich.",
    whatIDoNow: "Designing quantum simulation algorithms for CERN particle accelerator datasets and advising global research consortia.",
    whatIWishIKnewEarlier: "Rejection is the primary fuel of discovery. 9 out of 10 hypotheses fail in physics, and accepting that early removes the fear of trying ambitious ideas.",
    whatIRecommendToStudents: "Build a rock-solid foundation in linear algebra and coding before worrying about quantum buzzwords. Math is the universal language.",
    mistakesIMade: "Hesitated to speak up in international collaboration meetings during my postdoc years because I assumed senior professors knew everything.",
    topicsICanHelpWith: ["CERN Fellowship Applications", "Quantum Physics Fundamentals", "Graduate School Admissions", "Overcoming Imposter Syndrome"],
    rating: 4.98,
    reviewCount: 42,
    hourlyPoints: 200,
    payItForwardCount: 88,
    studentsGuidedCount: 142,
    availableSlots: ["Tomorrow at 4:00 PM UTC", "Friday at 2:00 PM UTC", "Next Monday at 10:00 AM UTC"],
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250",
    badge: "Verified CERN Luminary",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-2",
    name: "Maya Lin",
    title: "Senior CS & Bioeng Undergrad",
    organization: "MIT (Class of 2026)",
    location: "Cambridge, MA",
    category: "Students",
    bio: "Senior undergrad combining graph neural networks with genomic sequence modeling. Mentoring high school and junior students on landing lab positions.",
    careerField: "Computational Biology & AI Research",
    education: "B.S. Computer Science & Molecular Biology @ MIT",
    researchFocus: "Transformer architectures for RNA structure prediction",
    experienceLevel: "Senior Undergrad (4 yrs)",
    keyProjects: ["OpenFold-Mini", "GeneBench Benchmark Suite"],
    interests: ["First-Gen College Students", "Open Source Genomics", "Peer Mentorship"],
    expertiseTags: ["PyTorch", "Bioinformatics", "REU Fellowships", "Undergrad Research", "Python"],
    whatIStudied: "Computer Science and Molecular Biology with equal time spent in wet labs and compute clusters.",
    whatIDoNow: "Completing my undergrad thesis on genomic Foundation Models while helping junior students submit their first research grants.",
    whatIWishIKnewEarlier: "Grades matter far less than building real prototypes and directly reaching out to lab postdocs with thoughtful questions.",
    whatIRecommendToStudents: "Don't wait for permission to start research. Download a public dataset, write 100 lines of clean code, and send it to a researcher.",
    mistakesIMade: "Tried taking 5 heavy technical classes at once in sophomore year and burned out completely for an entire semester.",
    topicsICanHelpWith: ["Undergrad Research Grants", "REU Applications", "Combining CS & Biology", "Managing Academic Burnout"],
    rating: 4.96,
    reviewCount: 31,
    hourlyPoints: 120,
    payItForwardCount: 52,
    studentsGuidedCount: 89,
    availableSlots: ["Today at 5:00 PM EST", "Thursday at 7:00 PM EST"],
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250",
    badge: "AURA Student Mentor",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-3",
    name: "David Kim",
    title: "Co-Founder & Tech Lead",
    organization: "OpenAgent (Stanford CS Alum '22)",
    location: "Palo Alto, CA",
    category: "Alumni",
    bio: "Stanford CS alumnus who turned a dorm room side-project into an open-source agent framework used by 10k developers worldwide.",
    careerField: "Autonomous Systems & AI Infrastructure",
    education: "B.S. & M.S. Computer Science @ Stanford University",
    researchFocus: "Multi-agent coordination protocols & memory compaction",
    experienceLevel: "Early Career (3 yrs post-grad)",
    keyProjects: ["OpenAgent Framework", "MicroLLM Runtime"],
    interests: ["Student Startups", "Dorm Room Hacking", "Open Source Software"],
    expertiseTags: ["TypeScript", "LLM Agents", "Startup Incubators", "Open Source", "System Architecture"],
    whatIStudied: "Computer Science with specialization in Systems & Artificial Intelligence.",
    whatIDoNow: "Building open-source infrastructure for developer agent workflows and mentoring student founders.",
    whatIWishIKnewEarlier: "Your peer relationships in college are your most valuable asset long after graduation. Invest in friendships, not just networking.",
    whatIRecommendToStudents: "Ship small projects publicly every month. A live GitHub link or working web URL beats a 2-page resume every time.",
    mistakesIMade: "Rejected early research opportunities because I convinced myself I wasn't 'smart enough' to contribute.",
    topicsICanHelpWith: ["Transitioning College to Startup", "Dorm Room Incubators", "Open Source Contribution", "Systems Engineering"],
    rating: 4.97,
    reviewCount: 54,
    hourlyPoints: 160,
    payItForwardCount: 76,
    studentsGuidedCount: 112,
    availableSlots: ["Wednesday at 6:00 PM PST", "Saturday at 11:00 AM PST"],
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
    badge: "Verified Alumnus Fellow",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-4",
    name: "Sarah Jenkins",
    title: "High School STEM & Robotics Lead",
    organization: "Oakridge STEM Academy & FIRST Robotics",
    location: "Berkeley, CA",
    category: "Teachers",
    bio: "High school computer science educator and robotics coach dedicated to making computer science welcoming for students of all backgrounds.",
    careerField: "K-12 STEM Education & Community Empowerment",
    education: "B.S. Mathematics @ UC Berkeley, M.Ed @ Stanford",
    researchFocus: "Pedagogical frameworks for introductory computer science & AI literacy",
    experienceLevel: "Mid-Career (8 yrs)",
    keyProjects: ["CodeForKids Open Curriculum", "FIRST Robotics Team 1024"],
    interests: ["Equal Access to STEM", "High School CS", "Girls in Robotics"],
    expertiseTags: ["AP Computer Science", "FIRST Robotics", "High School Mentorship", "Math Pedagogy"],
    whatIStudied: "Mathematics at UC Berkeley and Educational Theory at Stanford Graduate School of Education.",
    whatIDoNow: "Teaching AP Computer Science, leading high school robotics teams, and guiding students through college applications.",
    whatIWishIKnewEarlier: "Standardized test scores reflect preparation, not intelligence or human worth. Persistence and curiosity win every time.",
    whatIRecommendToStudents: "Find one mentor who truly sees your potential, and don't be afraid to change your mind about what field you love.",
    mistakesIMade: "Obsessed over getting every student to earn an 'A' grade instead of fostering a genuine love for problem-solving.",
    topicsICanHelpWith: ["High School to College Transition", "Choosing a STEM Major", "FIRST Robotics Guidance", "Building Math Confidence"],
    rating: 4.99,
    reviewCount: 68,
    hourlyPoints: 110,
    payItForwardCount: 105,
    studentsGuidedCount: 230,
    availableSlots: ["Tuesday at 4:00 PM PST", "Thursday at 5:00 PM PST"],
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250",
    badge: "Master STEM Educator",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-5",
    name: "Prof. Aris Thorne",
    title: "Associate Professor of Econometrics & AI Ethics",
    organization: "Oxford University",
    location: "Oxford, United Kingdom",
    category: "Professors",
    bio: "Researching algorithmic bias in global labor markets and teaching graduate seminars in econometric theory and technology policy.",
    careerField: "Econometrics & AI Public Policy",
    education: "Ph.D. Economics @ London School of Economics, B.A. Oxford",
    researchFocus: "Machine learning causality in labor market inequality evaluation",
    experienceLevel: "Senior / Lead (14 yrs)",
    keyProjects: ["LaborAI Policy Report", "Oxford Open Econometrics Seminar"],
    interests: ["Economic Justice", "AI Governance", "Undergraduate Thesis Guidance"],
    expertiseTags: ["Econometrics", "AI Policy", "Causal Inference", "Academic Publishing", "Oxford/UK Admissions"],
    whatIStudied: "Economics, Mathematics, and Moral Philosophy.",
    whatIDoNow: "Teaching Oxford graduate seminars, publishing empirical research, and advising international policy institutes.",
    whatIWishIKnewEarlier: "Academic prestige is hollow if your work doesn't directly improve human lives or uplift young scholars.",
    whatIRecommendToStudents: "Master clear writing. Extraordinary mathematical models lose their power if you cannot articulate their meaning to non-experts.",
    mistakesIMade: "Spent my early assistant professorship chasing trendy publication topics instead of my own deep research questions.",
    topicsICanHelpWith: ["PhD Statements of Purpose", "Academic Journal Publishing", "UK & EU University Applications", "Causal Inference"],
    rating: 4.95,
    reviewCount: 47,
    hourlyPoints: 220,
    payItForwardCount: 91,
    studentsGuidedCount: 165,
    availableSlots: ["Monday at 11:00 AM GMT", "Wednesday at 3:00 PM GMT"],
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250",
    badge: "Oxford Chair Fellow",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-6",
    name: "Dr. Kenji Sato",
    title: "Senior AI Alignment Researcher",
    organization: "Anthropic & MILA AI Institute",
    location: "Montreal, Canada",
    category: "Researchers",
    bio: "Probing inner activations of large neural language models to ensure safety, truthfulness, and alignment with human values.",
    careerField: "Frontier AI Safety & Interpretability",
    education: "Ph.D. Computer Science @ MILA Quebec AI Institute",
    researchFocus: "Mechanistic interpretability & circuit probing in Transformers",
    experienceLevel: "Mid-Career (6 yrs)",
    keyProjects: ["CircuitViz Probe", "Interpretability Bench 2025"],
    interests: ["AI Alignment", "Open Research", "International PhD Mentorship"],
    expertiseTags: ["AI Safety", "Interpretability", "PyTorch", "Transformer Architecture", "Paper Writing"],
    whatIStudied: "Applied Mathematics and Deep Neural Architectures at MILA.",
    whatIDoNow: "Analyzing internal representation circuits inside frontier AI systems to prevent hallucination and reward hacking.",
    whatIWishIKnewEarlier: "You don't need a top-1% university pedigree to publish landmark papers; consistency in reading literature is what sets researchers apart.",
    whatIRecommendToStudents: "Read 1 research paper deeply every day. Write a 3-sentence summary in your own words before going to bed.",
    mistakesIMade: "Spent months re-inventing an algorithm from scratch because I didn't perform a rigorous literature review first.",
    topicsICanHelpWith: ["How to Read Research Papers", "AI Safety Career Pathways", "MILA / Canadian PhD Applications", "Interpretability Probing"],
    rating: 4.97,
    reviewCount: 39,
    hourlyPoints: 180,
    payItForwardCount: 68,
    studentsGuidedCount: 98,
    availableSlots: ["Tuesday at 8:00 PM EST", "Friday at 4:00 PM EST"],
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250",
    badge: "MILA Research Fellow",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-7",
    name: "Alex Rivera",
    title: "Staff Distributed Systems Engineer",
    organization: "Cloudflare & Open Edge Alliance",
    location: "Austin, TX",
    category: "Engineers",
    bio: "Building global distributed consensus engines handling millions of edge requests per second. First-generation engineer empowering LatAm students.",
    careerField: "Cloud Infrastructure & Edge Computing",
    education: "B.S. Computer Engineering @ UT Austin",
    researchFocus: "Low-latency BFT consensus protocols for edge nodes",
    experienceLevel: "Senior / Lead (10 yrs)",
    keyProjects: ["EdgeKV Store", "Zero-Trust Tunnel Engine"],
    interests: ["LatAm in Tech", "Rust Infrastructure", "Open Edge Computing"],
    expertiseTags: ["Rust", "Distributed Systems", "Networking", "System Design", "Backend Infrastructure"],
    whatIStudied: "Computer Engineering with a heavy focus on the hardware-software interface and assembly code.",
    whatIDoNow: "Architecting edge computing systems that serve global internet traffic with sub-millisecond overhead.",
    whatIWishIKnewEarlier: "System architecture is always about trade-offs; there is no single 'perfect' framework, language, or database.",
    whatIRecommendToStudents: "Build a tiny web server or key-value store from scratch in C or Rust. Understanding memory and sockets demystifies everything.",
    mistakesIMade: "Spent 3 years early in my career chasing frontend framework trends without mastering fundamental networking and memory concepts.",
    topicsICanHelpWith: ["Distributed Systems Interviews", "Rust Systems Programming", "Backend Architecture", "First-Gen Latino Engineers in Tech"],
    rating: 4.94,
    reviewCount: 51,
    hourlyPoints: 170,
    payItForwardCount: 82,
    studentsGuidedCount: 135,
    availableSlots: ["Thursday at 6:00 PM CST", "Saturday at 10:00 AM CST"],
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250",
    badge: "Staff Systems Engineer",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-8",
    name: "Dr. Amara Okezie",
    title: "Pediatric Neurosurgeon & Healthtech Innovator",
    organization: "Johns Hopkins Medicine",
    location: "Baltimore, MD",
    category: "Doctors",
    bio: "Performing pediatric brain tumor resections while engineering low-cost intraoperative AI imaging tools for hospitals in developing nations.",
    careerField: "Pediatric Surgery & Biomedical AI",
    education: "M.D. @ Harvard Medical School, B.S. Johns Hopkins",
    researchFocus: "Intraoperative computer vision for brain tumor margin detection",
    experienceLevel: "Senior / Lead (12 yrs)",
    keyProjects: ["NeuroVision AI", "Low-Cost Pediatric Shunt Initiative"],
    interests: ["Global Health Equity", "Pre-Med Mentorship", "Surgical AI"],
    expertiseTags: ["Pediatric Neurosurgery", "Pre-Med Strategy", "MCAT Coaching", "Medical School Admissions", "Biomedical AI"],
    whatIStudied: "Pre-Med Neuroscience at Johns Hopkins followed by Harvard Medical School and 7 years of surgical residency.",
    whatIDoNow: "Operating on children with complex neurological conditions and designing surgical AI software to increase safety.",
    whatIWishIKnewEarlier: "The medical path is a marathon. Taking gap years to do research or community work makes you a much more empathetic doctor.",
    whatIRecommendToStudents: "Protect your humanity. Clinical training can harden you, but your deep empathy for patients will be your greatest asset.",
    mistakesIMade: "Crammed for the MCAT using passive re-reading instead of active retrieval practice, causing unnecessary panic.",
    topicsICanHelpWith: ["Pre-Med Roadmap Planning", "MCAT Study Strategies", "Medical School Interview Prep", "Combining Medicine with Tech"],
    rating: 4.99,
    reviewCount: 64,
    hourlyPoints: 210,
    payItForwardCount: 110,
    studentsGuidedCount: 180,
    availableSlots: ["Friday at 7:00 PM EST", "Sunday at 2:00 PM EST"],
    avatarUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=250",
    badge: "Johns Hopkins Surgery Fellow",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-9",
    name: "Marcus Vance, JD",
    title: "Tech Policy & Intellectual Property Attorney",
    organization: "Electronic Frontier Foundation (EFF)",
    location: "San Francisco, CA",
    category: "Lawyers",
    bio: "Defending open-source developers, drafting digital rights policy briefs, and advising student founders on IP and AI licensing.",
    careerField: "Intellectual Property & Digital Rights Law",
    education: "J.D. @ Stanford Law School, B.A. Columbia University",
    researchFocus: "Fair use doctrine in generative AI training and open source copyright",
    experienceLevel: "Mid-Career (7 yrs)",
    keyProjects: ["AI Copyright Defense Network", "Open License Guide 2025"],
    interests: ["Digital Freedom", "Open Source Rights", "Law Student Advocacy"],
    expertiseTags: ["Intellectual Property", "Tech Policy", "Open Source Licensing", "LSAT Strategy", "Law School Admissions"],
    whatIStudied: "Political Philosophy at Columbia and Tech Law at Stanford Law School.",
    whatIDoNow: "Litigating digital rights cases, protecting open-source coders, and writing amicus briefs on generative AI fair use.",
    whatIWishIKnewEarlier: "Law is not about memorizing thick books; it's about structured logical argumentation and fighting for human dignity.",
    whatIRecommendToStudents: "Don't go straight to law school out of uncertainty. Work as a paralegal or policy researcher for 2 years first to be sure.",
    mistakesIMade: "Took on excessive law school debt without thoroughly investigating public interest loan forgiveness programs.",
    topicsICanHelpWith: ["LSAT Preparation Strategy", "Law School Application Essays", "Open Source Code Licensing", "Tech Policy Careers"],
    rating: 4.93,
    reviewCount: 36,
    hourlyPoints: 175,
    payItForwardCount: 62,
    studentsGuidedCount: 95,
    availableSlots: ["Wednesday at 5:00 PM PST", "Friday at 1:00 PM PST"],
    avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=250",
    badge: "EFF Tech Law Counsel",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-10",
    name: "Dr. Priya Sharma",
    title: "Development Economist & Policy Fellow",
    organization: "World Bank & London School of Economics",
    location: "London, United Kingdom",
    category: "Economists",
    bio: "Conducting randomized evaluation trials on direct cash transfers and public digital infrastructure across developing nations.",
    careerField: "Development Economics & Quantitative Policy",
    education: "Ph.D. Economics @ LSE, M.Sc. Delhi School of Economics",
    researchFocus: "Impact evaluation of digital safety nets on rural household poverty",
    experienceLevel: "Mid-Career (9 yrs)",
    keyProjects: ["Global Cash Transfer Study", "South Asia Digital Rupee Evaluation"],
    interests: ["Poverty Alleviation", "Financial Inclusion", "Data for Social Good"],
    expertiseTags: ["Econometrics", "Development Economics", "Stata / R", "Causal Inference", "Policy Evaluation"],
    whatIStudied: "Quantitative Economics and Econometrics at LSE.",
    whatIDoNow: "Analyzing field experiment datasets to help governments design more equitable social safety nets.",
    whatIWishIKnewEarlier: "Economic data without field context is dangerous. You must spend time on the ground listening to real human experiences.",
    whatIRecommendToStudents: "Master Python and R early, but always ask: 'Whose voice is excluded from this dataset?'",
    mistakesIMade: "Relied purely on observational survey data in my early master's thesis instead of designing randomized controlled experiments.",
    topicsICanHelpWith: ["Economics Graduate Applications", "Econometric Field Research", "World Bank & UN Careers", "Quantitative Policy Analysis"],
    rating: 4.96,
    reviewCount: 44,
    hourlyPoints: 190,
    payItForwardCount: 79,
    studentsGuidedCount: 128,
    availableSlots: ["Tuesday at 1:00 PM GMT", "Thursday at 4:00 PM GMT"],
    avatarUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=250",
    badge: "World Bank Fellow",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-11",
    name: "Carlos Mendez",
    title: "VP of Global Product Operations",
    organization: "TechScale Partners (Ex-McKinsey Principal)",
    location: "Chicago, IL",
    category: "Management Professionals",
    bio: "Ex-McKinsey Principal helping high-growth tech companies align product roadmap operations and remote organizational structures.",
    careerField: "Product Operations & Executive Strategy",
    education: "M.B.A. @ Harvard Business School, B.S. Georgia Tech",
    researchFocus: "Cross-border remote engineering productivity & org design",
    experienceLevel: "Senior / Lead (16 yrs)",
    keyProjects: ["Agile Scale Matrix", "Global Remote Engineering Framework"],
    interests: ["Latino Executive Leadership", "MBA Mentorship", "Org Design"],
    expertiseTags: ["Product Operations", "Management Consulting", "MBA Admissions", "Executive Strategy", "Org Psychology"],
    whatIStudied: "Industrial Engineering at Georgia Tech and General Management at Harvard Business School.",
    whatIDoNow: "Scaling cross-functional product organizations and advising technology founders on operations.",
    whatIWishIKnewEarlier: "Leadership is 80% listening with genuine empathy and 20% frameworks and spreadsheets.",
    whatIRecommendToStudents: "Learn how to build trust across departments early. Technical skill gets you hired; cross-functional trust gets you promoted.",
    mistakesIMade: "Focused too much on immediate title promotion speeds early in my career instead of seeking roles where learning velocity was highest.",
    topicsICanHelpWith: ["MBA Application Essays", "Consulting Case Interview Prep", "Product Operations", "Transitioning Eng to Management"],
    rating: 4.92,
    reviewCount: 38,
    hourlyPoints: 230,
    payItForwardCount: 85,
    studentsGuidedCount: 150,
    availableSlots: ["Monday at 6:00 PM CST", "Wednesday at 6:00 PM CST"],
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250",
    badge: "Ex-McKinsey Principal",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-12",
    name: "Priya Nair",
    title: "Founder & CEO",
    organization: "CleanGrid Energy (YC S23 Alum)",
    location: "Boston, MA",
    category: "Entrepreneurs",
    bio: "MIT Electrical Engineering graduate who founded CleanGrid to build AI-driven smart battery software for renewable energy microgrids.",
    careerField: "Clean Tech Hardware & Climate Entrepreneurship",
    education: "B.S. Electrical Engineering @ MIT",
    researchFocus: "Distributed battery storage optimization algorithms",
    experienceLevel: "Early-Mid Career (5 yrs)",
    keyProjects: ["CleanGrid Microgrid Controller", "GridScale OS"],
    interests: ["Climate Hardware", "Female Founders", "Y Combinator Prep"],
    expertiseTags: ["Clean Tech", "Y Combinator", "Fundraising Pitch", "Electrical Hardware", "Founding Teams"],
    whatIStudied: "Electrical Engineering and Clean Energy Systems at MIT.",
    whatIDoNow: "Leading a 25-person team building battery management software deployed across municipal solar microgrids.",
    whatIWishIKnewEarlier: "Fundraising is a structured numbers game. 95% of investors will say no, and it is never a reflection of your personal value.",
    whatIRecommendToStudents: "Interview 50 real target customers before writing a single line of code or assembling a circuit board.",
    mistakesIMade: "Built features our engineering team thought were cool without validating if utility grid managers were actually willing to pay for them.",
    topicsICanHelpWith: ["Y Combinator Applications", "Clean Tech Hardware", "Crafting Pitch Decks", "Finding a Technical Co-Founder"],
    rating: 4.97,
    reviewCount: 58,
    hourlyPoints: 175,
    payItForwardCount: 92,
    studentsGuidedCount: 140,
    availableSlots: ["Tuesday at 7:00 PM EST", "Saturday at 1:00 PM EST"],
    avatarUrl: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=250",
    badge: "YC Founder Fellow",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-13",
    name: "Liam Tanaka",
    title: "Principal Human-Centered Design Lead",
    organization: "DesignLab & Ex-Figma Lead Designer",
    location: "San Francisco, CA",
    category: "Designers",
    bio: "Crafting accessible design systems and teaching students how to build user experiences centered on human clarity rather than visual noise.",
    careerField: "UI/UX, Design Systems & Human-Computer Interaction",
    education: "B.F.A. Industrial & Interaction Design @ RISD",
    researchFocus: "Spatial UI accessibility standards and high-contrast color systems",
    experienceLevel: "Senior / Lead (11 yrs)",
    keyProjects: ["Aura Design System Tokens", "Accessible Canvas Framework"],
    interests: ["Accessibility", "Typography", "Ethical UI Design", "HCI Research"],
    expertiseTags: ["Figma", "Design Systems", "UI/UX Architecture", "Accessibility WCAG", "Portfolio Review"],
    whatIStudied: "Industrial Design, Typography, and Human Factors Psychology at RISD.",
    whatIDoNow: "Architecting design systems for web applications and reviewing design portfolios for aspiring product designers.",
    whatIWishIKnewEarlier: "Great software design is quiet. If users notice the UI decoration instead of completing their task effortlessly, you over-designed.",
    whatIRecommendToStudents: "Build a portfolio that tells the story of your user research and problem-solving, not just pretty Figma renders.",
    mistakesIMade: "Prioritized flashy UI trends over WCAG accessibility standards early in my career, accidentally excluding users with visual impairments.",
    topicsICanHelpWith: ["Design Portfolio Reviews", "Figma & Design Systems", "Transitioning into UI/UX Design", "HCI Graduate School"],
    rating: 4.98,
    reviewCount: 49,
    hourlyPoints: 165,
    payItForwardCount: 88,
    studentsGuidedCount: 175,
    availableSlots: ["Wednesday at 4:00 PM PST", "Friday at 3:00 PM PST"],
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250",
    badge: "Ex-Figma Design Lead",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  },
  {
    id: "men-14",
    name: "Dr. Marcus Sterling",
    title: "Chief Semiconductor Fab Operations Fellow",
    organization: "Global Semi Consortium & TSMC Advisor",
    location: "Hsinchu, Taiwan & Phoenix, AZ",
    category: "Industry Experts",
    bio: "20+ years optimizing extreme ultraviolet lithography yield physics in advanced chip fabs. Advising national initiatives on microelectronics workforce.",
    careerField: "Semiconductor Manufacturing & Hardware Physics",
    education: "Ph.D. Materials Science @ UC Berkeley",
    researchFocus: "EUV lithography process yield optimization & 2nm transistor physics",
    experienceLevel: "Senior / Lead (22 yrs)",
    keyProjects: ["2nm Gate-All-Around Transistor Yield Architecture", "SemiFab Open Physics Model"],
    interests: ["Global Chip Supply Chain", "Hardware Engineering", "Deep Tech Workforce"],
    expertiseTags: ["Semiconductors", "Materials Science", "Nanotechnology", "Hardware PhDs", "Fab Operations"],
    whatIStudied: "Materials Science, Solid-State Physics, and Nanotechnology at UC Berkeley.",
    whatIDoNow: "Advising advanced semiconductor foundries on yield physics and mentoring young hardware engineers.",
    whatIWishIKnewEarlier: "Hardware engineering requires deep patience. Physical fabrication takes months per iteration cycle—rigorous empirical testing is non-negotiable.",
    whatIRecommendToStudents: "Don't overlook physical engineering and materials science. The world urgently needs engineers who understand physical atoms, not just code bits.",
    mistakesIMade: "Neglected project finance concepts early in my career, making it harder to justify multi-million dollar cleanroom equipment budgets.",
    topicsICanHelpWith: ["Semiconductor Career Guidance", "Materials Science PhDs", "Hardware Industry vs Academia", "Deep Tech Engineering"],
    rating: 4.99,
    reviewCount: 72,
    hourlyPoints: 240,
    payItForwardCount: 130,
    studentsGuidedCount: 210,
    availableSlots: ["Monday at 9:00 AM TST", "Thursday at 8:00 PM TST"],
    avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=250",
    badge: "TSMC Senior Fellow",
    verifiedIdentity: true,
    safeCommunicationVerified: true,
    backgroundChecked: true
  }
];

export const initialProjects: CoLabProject[] = [
  {
    id: "proj-1",
    title: "Q-Crypt: Post-Quantum Lattice Encryption Protocol",
    projectName: "Q-Crypt Protocol",
    problemBeingSolved: "Classical RSA and ECC encryption will become vulnerable to quantum decryption. Student research networks need lightweight, open-source lattice cryptography that runs directly in mobile browsers.",
    description: "Building an open-source zero-knowledge post-quantum encryption library in Rust and WebAssembly tailored for secure peer-to-peer student communications and decentralized academic credential verification.",
    category: "Technology",
    skillsNeeded: ["Rust", "Cryptography", "WebAssembly", "TypeScript", "Security Auditing"],
    teamMembersNeeded: ["Rust Systems Engineer", "Frontend Cryptography Lead", "Security & Protocol Auditor"],
    timeline: "4 Months (Fall Cohort Sprint)",
    stage: "Prototype",
    tagline: "Lightweight lattice-based cryptography for student research networks",
    leadName: "Alex Chen",
    leadAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    leadUniversity: "Stanford University",
    membersCount: 3,
    maxMembers: 6,
    openRoles: ["Rust Cryptographer", "Frontend Specialist", "Security Auditor"],
    tags: ["Cryptography", "Rust", "WebAssembly", "Open Source"],
    impactPointsReward: 850,
    deadline: "Submitting to DEFCON Student Track in July 2025"
  },
  {
    id: "proj-2",
    title: "MedAssist AI: Low-Bandwidth Edge Diagnostic Agent",
    projectName: "MedAssist AI",
    problemBeingSolved: "Off-grid rural healthcare centers in developing regions lack internet connectivity and trained radiologists to interpret ultrasounds and diagnostic imaging in real time.",
    description: "Quantizing 3B multi-modal AI vision models to run locally on low-cost $50 Raspberry Pi devices to analyze ultrasound scans and skin lesions offline without cloud servers.",
    category: "AI",
    skillsNeeded: ["PyTorch", "Model Quantization", "Computer Vision", "Embedded Linux", "C++"],
    teamMembersNeeded: ["Computer Vision Specialist", "Edge Hardware Engineer", "Clinical Data Advisor"],
    timeline: "6 Months (Global Health Pilot)",
    stage: "Scaling",
    tagline: "Edge-based diagnostic assistance for off-grid rural healthcare centers",
    leadName: "Priya Sharma",
    leadAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    leadUniversity: "IIT Bombay & Oxford",
    membersCount: 4,
    maxMembers: 7,
    openRoles: ["Computer Vision Lead", "Embedded Systems Dev", "Clinical Tester"],
    tags: ["Healthcare", "Edge AI", "Quantization", "Social Good"],
    impactPointsReward: 1200,
    deadline: "Pilot deployment in Maharashtra in Aug 2025"
  },
  {
    id: "proj-3",
    title: "EcoCycle: Bacterial Enzyme PET Plastic Bioremediation",
    projectName: "EcoCycle Bioremediation",
    problemBeingSolved: "Over 350M tons of plastic waste pollute oceans annually. Chemical recycling requires high temperatures and toxic solvents, whereas natural enzyme breakdown is too slow.",
    description: "Engineering mutant PETase bacterial enzyme sequences using generative protein LLMs (ESM-2) to accelerate enzymatic plastic hydrolysis at room temperature in aquatic bioreactors.",
    category: "Science",
    skillsNeeded: ["Computational Biology", "Python", "Molecular Modeling", "Biochemistry", "Lab Assays"],
    teamMembersNeeded: ["Protein Modeling Engineer", "Wet Lab Assayer", "Bio-process Specialist"],
    timeline: "5 Months (iGEM Competition Cycle)",
    stage: "Research",
    tagline: "Accelerated enzymatic plastic hydrolysis through machine learning protein design",
    leadName: "Dr. Maya Lin",
    leadAvatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150",
    leadUniversity: "MIT Bioengineering",
    membersCount: 3,
    maxMembers: 5,
    openRoles: ["Bioinformatics Lead", "Enzyme Assay Specialist"],
    tags: ["Biotech", "Protein Folding", "Environment", "iGEM"],
    impactPointsReward: 950,
    deadline: "iGEM Jamboree Boston Entry"
  },
  {
    id: "proj-4",
    title: "EduBridge: Offline Peer Mesh Classroom Platform",
    projectName: "EduBridge Mesh",
    problemBeingSolved: "Over 200 million primary and secondary students in remote communities lack internet access, shutting them out of modern digital textbooks and peer learning.",
    description: "Creating a local peer-to-peer Wi-Fi mesh networking app that syncs educational content, flashcards, and interactive quizzes between low-cost tablets without internet access.",
    category: "Education",
    skillsNeeded: ["React Native", "Peer-to-Peer Mesh Networking", "Node.js", "Offline Storage", "UI/UX"],
    teamMembersNeeded: ["Mobile App Developer", "Mesh Protocol Engineer", "Curriculum Designer"],
    timeline: "3 Months (Spring Hackathon)",
    stage: "MVP",
    tagline: "Local P2P mesh network sharing digital curriculum without cellular internet",
    leadName: "Carlos Mendez",
    leadAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150",
    leadUniversity: "Georgia Tech",
    membersCount: 2,
    maxMembers: 5,
    openRoles: ["Mobile React Native Developer", "P2P Systems Engineer"],
    tags: ["Education", "Offline First", "Peer to Peer", "React Native"],
    impactPointsReward: 700,
    deadline: "Alpha testing with 3 rural community centers"
  },
  {
    id: "proj-5",
    title: "CleanGrid: Predictive Solar Microgrid Battery Controller",
    projectName: "CleanGrid Battery OS",
    problemBeingSolved: "Off-grid solar microgrids waste up to 35% of power due to inefficient battery cell balancing and lack of predictive load allocation algorithms.",
    description: "Designing an open hardware controller and machine learning predictive model that predicts solar generation cycles and balances battery discharge across municipal microgrids.",
    category: "Environment",
    skillsNeeded: ["Electrical Engineering", "Embedded C++", "Machine Learning", "Solar Hardware", "IoT"],
    teamMembersNeeded: ["Embedded C++ Developer", "Power Electronics Engineer", "Data Scientist"],
    timeline: "6 Months (YC Climate Prep)",
    stage: "Prototype",
    tagline: "AI-driven smart power balancing for off-grid renewable energy microgrids",
    leadName: "Priya Nair",
    leadAvatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=150",
    leadUniversity: "MIT Electrical Eng",
    membersCount: 3,
    maxMembers: 6,
    openRoles: ["Firmware Engineer", "Hardware Power Engineer", "Data Analyst"],
    tags: ["Climate Tech", "Clean Energy", "Hardware", "IoT"],
    impactPointsReward: 1100,
    deadline: "Deploying prototype at Boston Solar Lab"
  },
  {
    id: "proj-6",
    title: "OpenResearch Graph: Autonomous Citation & Paper Synthesis",
    projectName: "OpenResearch Graph",
    problemBeingSolved: "Student researchers waste hundreds of hours reading duplicate literature and tracking disconnected citation trees across ArXiv and PubMed.",
    description: "Building an open-source graph neural network and vector search engine that maps cross-disciplinary paper relationships and generates interactive hypothesis synthesis maps.",
    category: "Research",
    skillsNeeded: ["Python", "Neo4j / Graph DBs", "LLM Embeddings", "FastAPI", "React"],
    teamMembersNeeded: ["Graph Neural Net Specialist", "Full Stack Developer", "UX Research Lead"],
    timeline: "4 Months (Open Research Sprint)",
    stage: "Idea",
    tagline: "Autonomous paper citation trees and multi-modal literature synthesis",
    leadName: "Dr. Kenji Sato",
    leadAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    leadUniversity: "MILA Institute",
    membersCount: 2,
    maxMembers: 5,
    openRoles: ["Graph DB Architect", "Full-Stack Dev", "Academic Outreach"],
    tags: ["Research", "Knowledge Graph", "AI", "Open Science"],
    impactPointsReward: 800,
    deadline: "ArXiv Preprint Submission"
  },
  {
    id: "proj-7",
    title: "CivicLens: Crowdsourced City Accessibility Mapping Engine",
    projectName: "CivicLens",
    problemBeingSolved: "Wheelchair users and mobility-impaired citizens lack real-time data on broken sidewalk ramps, elevator outages, and inaccessible public transit stations.",
    description: "Developing a mobile crowdsourcing application utilizing computer vision on smartphone video streams to automatically identify and tag urban accessibility barriers on public maps.",
    category: "Social Impact",
    skillsNeeded: ["Computer Vision", "Mapbox / GIS", "React Native", "Crowdsourcing UI", "Accessibility"],
    teamMembersNeeded: ["GIS / Mapbox Engineer", "Mobile Developer", "Disability Advocate Lead"],
    timeline: "3 Months (Civic Hackathon)",
    stage: "MVP",
    tagline: "Computer vision urban accessibility mapping for wheelchair and stroller users",
    leadName: "Marcus Vance",
    leadAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150",
    leadUniversity: "Stanford Law & CS",
    membersCount: 3,
    maxMembers: 6,
    openRoles: ["GIS Specialist", "Mobile Dev", "Community Organizer"],
    tags: ["Social Impact", "Civic Tech", "Computer Vision", "Accessibility"],
    impactPointsReward: 750,
    deadline: "Bay Area Pilot Launch"
  },
  {
    id: "proj-8",
    title: "DormVentures: Student Micro-Angel Crowdfunding DAO",
    projectName: "DormVentures",
    problemBeingSolved: "Student entrepreneurs with low capital backgrounds struggle to secure initial $500-$2,000 prototype micro-grants to build their first physical or digital MVPs.",
    description: "Creating a transparent, peer-voted student micro-grant platform where alumni and peer mentors pool capital to fund early student prototypes with zero equity taken.",
    category: "Entrepreneurship",
    skillsNeeded: ["Smart Contracts / Solidity", "Web3 / Ethers.js", "Financial Compliance", "React"],
    teamMembersNeeded: ["Smart Contract Auditor", "Frontend Developer", "Grant Review Coordinator"],
    timeline: "4 Months (Fintech Sprint)",
    stage: "Prototype",
    tagline: "Zero-equity peer micro-grants for early student founders and hardware builders",
    leadName: "David Kim",
    leadAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    leadUniversity: "Stanford CS Alum",
    membersCount: 2,
    maxMembers: 4,
    openRoles: ["Smart Contract Dev", "Community Lead"],
    tags: ["Entrepreneurship", "Micro Grants", "Crowdfunding", "Startups"],
    impactPointsReward: 900,
    deadline: "First $10k Grant Pool Distribution"
  },
  {
    id: "proj-9",
    title: "Aura Accessibility Design System & Token Library",
    projectName: "Aura Design System",
    problemBeingSolved: "Most student web apps fail basic WCAG AA accessibility contrast and screen-reader standards, excluding visually impaired users from digital tools.",
    description: "Crafting a high-contrast, accessible open-source design system token library and component suit designed specifically for neurodiverse and vision-impaired students.",
    category: "Design",
    skillsNeeded: ["Figma", "Design Tokens", "Tailwind CSS", "WCAG Standards", "React Component Engineering"],
    teamMembersNeeded: ["Lead Design System Architect", "Accessibility Auditor", "React UI Specialist"],
    timeline: "2 Months (UI/UX Sprint)",
    stage: "Prototype",
    tagline: "High-contrast, WCAG-compliant open-source UI design system for student creators",
    leadName: "Liam Tanaka",
    leadAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    leadUniversity: "RISD Design Systems",
    membersCount: 3,
    maxMembers: 5,
    openRoles: ["UI/UX Designer", "Frontend Engineer"],
    tags: ["Design", "Accessibility", "Tailwind", "Design Systems"],
    impactPointsReward: 650,
    deadline: "NPM Package Publish v1.0"
  },
  {
    id: "proj-10",
    title: "QuantumSim: WebAssembly Physics Visualizer",
    projectName: "QuantumSim Wasm",
    problemBeingSolved: "High-school and undergraduate physics students lack fast, interactive 3D quantum circuit visualizers that run in the browser without expensive GPU hardware.",
    description: "Building an interactive WebGL and WebAssembly quantum circuit state simulator allowing students to drag-and-drop Hadamard and CNOT gates to observe Bloch sphere rotations in real time.",
    category: "Other",
    skillsNeeded: ["Three.js / WebGL", "C++ / Wasm", "Quantum Linear Algebra", "React", "Physics Pedagogy"],
    teamMembersNeeded: ["WebGL / Graphics Developer", "Physics Algorithm Specialist", "UI Developer"],
    timeline: "3 Months (Physics Education)",
    stage: "Research",
    tagline: "Interactive 3D Bloch sphere quantum circuit state simulator in WebAssembly",
    leadName: "Dr. Elena Vance",
    leadAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=250",
    leadUniversity: "CERN & ETH Zurich",
    membersCount: 2,
    maxMembers: 5,
    openRoles: ["WebGL Graphics Developer", "Physics Pedagogy Lead"],
    tags: ["Physics", "Quantum", "WebGL", "Education"],
    impactPointsReward: 800,
    deadline: "CERN Education Showcase"
  }
];

import { ALL_CAREER_ROLES } from "./careerData";

export const careerRolesList: CareerRole[] = ALL_CAREER_ROLES;

export const journeyGoalsData: import('../types').JourneyGoal[] = [
  {
    id: "goal-ai-researcher",
    title: "Become an AI Researcher",
    category: "Deep Tech & Foundation Models",
    targetHorizon: "2026-2027",
    currentStage: "Exploration",
    progressPercent: 38,
    description: "Publish impactful research on multi-modal reasoning and decentralized model architectures at top conferences like NeurIPS and ICML.",
    timeline: [
      {
        id: "step-1",
        stepNumber: 1,
        label: "Goal",
        title: "Become an AI Researcher",
        status: "completed",
        description: "Set primary direction: Focus on multi-modal neural reasoning & open scientific discovery.",
        timeframe: "Target 2026-2027",
        keyActions: ["Define primary research domain", "Establish AURA Passport Profile"],
        impactPointsReward: 200
      },
      {
        id: "step-2",
        stepNumber: 2,
        label: "Current Stage",
        title: "Exploration",
        status: "current",
        description: "Surveying literature, mastering PyTorch & Rust foundations, and benchmarking baseline models.",
        timeframe: "Active Now (Q1 2025)",
        keyActions: ["Review 10 foundational AI papers", "Complete Stanford CS224N problem sets"],
        impactPointsReward: 350
      },
      {
        id: "step-3",
        stepNumber: 3,
        label: "Next",
        title: "Build Python Foundations",
        status: "next",
        description: "Deep dive into custom PyTorch autograd tensors, GPU acceleration, and vector math optimization.",
        timeframe: "Next 3 Weeks",
        keyActions: ["Implement Transformer attention from scratch", "Write clean Python benchmark suite"],
        impactPointsReward: 450
      },
      {
        id: "step-4",
        stepNumber: 4,
        label: "Then",
        title: "Complete an AI Project",
        status: "upcoming",
        description: "Build & release open-source multi-agent LLM reasoning pipeline on GitHub & AURA Co-Lab.",
        timeframe: "Month 2-3",
        keyActions: ["Form Co-Lab team of 3 peers", "Ship functioning prototype & benchmark dataset"],
        impactPointsReward: 800
      },
      {
        id: "step-5",
        stepNumber: 5,
        label: "Then",
        title: "Explore Research Opportunities",
        status: "upcoming",
        description: "Submit proposals to CERN Quantum Research Fellowship and MIT BioX Grants.",
        timeframe: "Month 4",
        keyActions: ["Apply to CERN Summer Fellowship", "Submit paper abstract to Student Workshop"],
        impactPointsReward: 600
      },
      {
        id: "step-6",
        stepNumber: 6,
        label: "Then",
        title: "Connect with Researchers",
        status: "upcoming",
        description: "Engage with Senior Scientists in Human Library for 1:1 paper reviews and lab referrals.",
        timeframe: "Month 5",
        keyActions: ["Schedule 3 Human Library sessions", "Get endorsement from Principal Researcher"],
        impactPointsReward: 500
      },
      {
        id: "step-7",
        stepNumber: 7,
        label: "Then",
        title: "Apply for Research Internship",
        status: "upcoming",
        description: "Secure a full-time research scientist internship at DeepMind, OpenAI, or CERN.",
        timeframe: "Month 6+",
        keyActions: ["Complete technical interview loops", "Publish first peer-reviewed co-authored paper"],
        impactPointsReward: 1500
      }
    ],
    skillsHave: [
      { skill: "Machine Learning (PyTorch)", level: "Master", verifiedBy: "DeepMind Academy" },
      { skill: "Distributed Systems & Rust", level: "Proficient", verifiedBy: "Stanford OpenLab" },
      { skill: "Linear Algebra & Calculus", level: "Proficient", verifiedBy: "Stanford CS Dept" },
      { skill: "React & TypeScript UI", level: "Master", verifiedBy: "AURA Co-Lab Council" }
    ],
    skillsNeed: [
      { skill: "Transformer Architectures & Attention", priority: "Critical", estTime: "2 Weeks", rationale: "Required to build state-of-the-art vision-language models" },
      { skill: "CUDA & GPU Kernel Optimization", priority: "High", estTime: "3 Weeks", rationale: "Essential for low-latency distributed model training" },
      { skill: "Academic LaTeX & Peer-Review Writing", priority: "High", estTime: "1 Week", rationale: "Necessary to author top-tier conference paper submissions" },
      { skill: "Bayesian Inference & Probabilistic AI", priority: "Medium", estTime: "2 Weeks", rationale: "Key for uncertainty estimation in medical/scientific models" }
    ],
    projectsCanBuild: [
      {
        id: "proj-rec-1",
        title: "PyTorch Micro-Transformer from Scratch",
        description: "Implement positional encodings, multi-head self-attention, and KV-caching in under 300 lines of idiomatic Python.",
        difficulty: "Intermediate",
        estHours: "15 Hours",
        impactPoints: 500,
        skillsGained: ["PyTorch Autograd", "Attention Mechanics", "Tokenizer Pipelines"]
      },
      {
        id: "proj-rec-2",
        title: "Distributed GPU Inference Benchmark Suite",
        description: "Measure throughput (tokens/sec) and memory footprint across quantized 3B LLMs using Rust and CUDA wrappers.",
        difficulty: "Advanced",
        estHours: "25 Hours",
        impactPoints: 850,
        skillsGained: ["CUDA Memory Management", "Quantization", "Distributed Systems"]
      },
      {
        id: "proj-rec-3",
        title: "Multi-Agent Scientific Literature Summarizer",
        description: "Build an autonomous agent workflow that fetches arXiv preprints, extracts equations, and builds graph embeddings.",
        difficulty: "Intermediate",
        estHours: "18 Hours",
        impactPoints: 650,
        skillsGained: ["RAG Systems", "Vector Indexes", "Agentic Workflows"]
      }
    ],
    opportunityIds: ["opp-1", "opp-2", "opp-3"],
    mentorIds: ["m-1", "m-2", "m-3"],
    nextBestStep: {
      title: "Build Python & PyTorch Foundations",
      subtext: "Replicate 'Attention Is All You Need' self-attention layer and benchmark execution time on PyTorch GPU context.",
      actionType: "Interactive Coding Track",
      estTime: "3-4 Hours",
      impactPoints: 450,
      checklist: [
        { id: "chk-1", text: "Download & inspect the baseline PyTorch tensor tutorial", done: true },
        { id: "chk-2", text: "Code Multi-Head Attention module with scaled dot-product formula", done: true },
        { id: "chk-3", text: "Write unit tests for tensor dimension sanity check", done: false },
        { id: "chk-4", text: "Publish GitHub repo link to AURA Passport for verification", done: false }
      ]
    }
  },
  {
    id: "goal-quantum-architect",
    title: "Become a Quantum Software Architect",
    category: "Quantum & Post-Quantum Cryptography",
    targetHorizon: "2026",
    currentStage: "Foundations",
    progressPercent: 45,
    description: "Design fault-tolerant quantum error correction algorithms and lattice-based security protocols for high-security infrastructure.",
    timeline: [
      {
        id: "qstep-1",
        stepNumber: 1,
        label: "Goal",
        title: "Become a Quantum Software Architect",
        status: "completed",
        description: "Target post-quantum cryptography and quantum circuit compilation.",
        timeframe: "Target 2026",
        keyActions: ["Selected Quantum track"],
        impactPointsReward: 200
      },
      {
        id: "qstep-2",
        stepNumber: 2,
        label: "Current Stage",
        title: "Foundations",
        status: "current",
        description: "Mastering Qiskit circuit synthesis and lattice math basics.",
        timeframe: "Active Now",
        keyActions: ["Completed IBM Quantum basics"],
        impactPointsReward: 300
      },
      {
        id: "qstep-3",
        stepNumber: 3,
        label: "Next",
        title: "Build Quantum Circuit Simulator",
        status: "next",
        description: "Write a 12-qubit state vector simulator in C++ or Rust.",
        timeframe: "Next 2 Weeks",
        keyActions: ["Implement matrix state multiplication"],
        impactPointsReward: 500
      },
      {
        id: "qstep-4",
        stepNumber: 4,
        label: "Then",
        title: "Complete Q-Crypt Co-Lab Project",
        status: "upcoming",
        description: "Publish open-source post-quantum key exchange protocol.",
        timeframe: "Month 2",
        keyActions: ["Submit protocol to DEFCON Student track"],
        impactPointsReward: 850
      },
      {
        id: "qstep-5",
        stepNumber: 5,
        label: "Then",
        title: "Apply to CERN Research Fellowship",
        status: "upcoming",
        description: "Join CERN particle physics quantum computing lab.",
        timeframe: "Month 4",
        keyActions: ["Submit fellowship application"],
        impactPointsReward: 1000
      }
    ],
    skillsHave: [
      { skill: "Quantum Algorithms", level: "Proficient", verifiedBy: "IBM Quantum Certificate" },
      { skill: "Distributed Systems & Rust", level: "Proficient", verifiedBy: "Stanford OpenLab" }
    ],
    skillsNeed: [
      { skill: "Lattice-Based Cryptography (Kyber/Dilithium)", priority: "Critical", estTime: "3 Weeks", rationale: "NIST standard for post-quantum key exchange" },
      { skill: "Quantum Error Correction (Surface Codes)", priority: "High", estTime: "2 Weeks", rationale: "Key to physical qubit fault tolerance" }
    ],
    projectsCanBuild: [
      {
        id: "qproj-1",
        title: "12-Qubit State Vector Simulator in Rust",
        description: "Simulate Hadamard, CNOT, and Phase gates with complex floating-point state vector operations.",
        difficulty: "Intermediate",
        estHours: "18 Hours",
        impactPoints: 600,
        skillsGained: ["Rust", "Quantum Circuits", "Complex Linear Algebra"]
      }
    ],
    opportunityIds: ["opp-1", "opp-2"],
    mentorIds: ["m-1"],
    nextBestStep: {
      title: "Build 12-Qubit State Vector Simulator in Rust",
      subtext: "Create a Rust CLI tool to execute Quantum Fourier Transform circuits and print probability distributions.",
      actionType: "Hands-on Rust Project",
      estTime: "5 Hours",
      impactPoints: 500,
      checklist: [
        { id: "qchk-1", text: "Implement Complex number matrix math in Rust", done: true },
        { id: "qchk-2", text: "Add single Qubit gate matrices (H, X, Y, Z)", done: false },
        { id: "qchk-3", text: "Implement CNOT multi-qubit tensor product", done: false }
      ]
    }
  }
];

export const initialRealJourneys: import('../types').RealJourney[] = [
  {
    id: "rj-1",
    studentName: "Ananya Krishnan",
    studentAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    studentTitle: "High School Biology Enthusiast ➔ Stanford Bioengineering Scholar",
    universityOrRole: "Stanford University (B.S. Bioengineering '28)",
    startingPointLevel: "Class 10 High School",
    domain: "Biology & MedTech",
    storyHeadline: "From Class 10 Biology Curiosity to First-Author Research & Stanford Admission",
    summary: "When an ambitious Class 10 student in a tier-2 city couldn't find wet labs nearby, she switched to computational biology, cold emailed 24 labs, found a mentor, won an international science fair, published her first paper, and got full admission to Stanford.",
    timeframe: "3.5 Years (Class 10 to College Admission)",
    isFeatured: true,
    likesCount: 342,
    bookmarksCount: 189,
    
    // Required Components
    startingPoint: "Class 10 student at a local high school in Jaipur with standard textbooks, no advanced AP biology, and zero local university lab access.",
    challenge: "Faced 23 rejected/unanswered cold emails from local biology professors, zero access to physical PCR or microfluidics equipment, and no guidance on academic paper publishing.",
    keyDecisions: [
      "Switched focus to Computational Biology & BioPython simulation when physical wet-lab access was denied.",
      "Built a working microfluidic cell velocity simulation in Python before approaching professors.",
      "Tailored cold emails with an attached GitHub link to working code instead of asking for generic internships."
    ],
    peopleWhoHelped: [
      {
        name: "Dr. Ramesh Sharma",
        role: "High School Biology Teacher",
        organization: "Jaipur Public School",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
        contribution: "Allowed using the school computer lab after hours and reviewed early project outlines."
      },
      {
        name: "Prof. Marcus Thorne",
        role: "Principal Bioengineering Investigator",
        organization: "MIT BioLab & AURA Human Library",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
        contribution: "Responded to cold email #24, reviewed computational models via 1:1 monthly sessions, and mentored paper writing."
      },
      {
        name: "AURA Student Peer Review Network",
        role: "Peer Reviewers",
        organization: "AURA Community",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
        contribution: "Helped edit LaTeX formatting and abstract phrasing prior to journal submission."
      }
    ],
    opportunitiesDiscovered: [
      {
        title: "ISEF (International Science & Engineering Fair) Regional Qualifier",
        type: "Competition",
        impact: "Won 1st Grand Prize in Computational Biology category"
      },
      {
        title: "AURA Micro-Grant for Open Student Research",
        type: "Fellowship / Grant",
        impact: "Awarded $1,500 for Cloud GPU compute and journal publication fee"
      },
      {
        title: "Frontiers in Biotechnology Open Access Call for Student Authors",
        type: "Publication Venue",
        impact: "Peer-reviewed and published as first author"
      }
    ],
    skillsDeveloped: [
      "Python & BioPython",
      "Microfluidics Simulation",
      "Academic LaTeX & Manuscript Writing",
      "Cold Outreach Strategy",
      "Statistical Hypothesis Testing"
    ],
    outcome: "Published 1st peer-reviewed research paper in Frontiers in Biotech, won ISEF Grand Award, and received full-ride admission to Stanford University Bioengineering program.",
    lessonsLearned: [
      "When hardware is blocked, start with code — computational simulations cost nothing to build.",
      "Cold emails work when you show prior proof of work (like a GitHub repo), not just passion.",
      "23 unanswered emails mean you are 1 step closer to the 1 professor who will believe in you.",
      "Break your long 3-year goal into small monthly milestones."
    ],

    // Visual Step-by-Step Flow
    steps: [
      {
        stepNumber: 1,
        stageName: "Class 10",
        title: "Starting Out in Class 10",
        duration: "Months 1-3",
        description: "Reading standard high school biology textbooks in Jaipur, feeling fascinated by genetics but frustrated by lack of hands-on lab experiments.",
        keyActionTaken: "Created a dedicated notebook for questions that school textbooks couldn't answer.",
        obstacleAtThisStep: "School had no biology lab beyond basic light microscopes.",
        breakthroughAtThisStep: "Discovered free open-source MIT OCW Biology lectures online.",
        skillsGained: ["Self-Directed Learning", "Literature Searching"]
      },
      {
        stepNumber: 2,
        stageName: "Discovered Interest",
        title: "Discovered Interest in Computational Biology",
        duration: "Months 4-6",
        description: "Realized that modern biology uses Python and algorithms to model cellular pathways without needing a multi-million dollar physical lab.",
        keyActionTaken: "Enrolled in free online Python for Beginners and BioPython courses.",
        obstacleAtThisStep: "Balancing high school board exam preparation with late-night coding.",
        breakthroughAtThisStep: "Wrote first 100 lines of code simulating DNA sequence alignment.",
        skillsGained: ["Python", "BioPython", "Algorithm Basics"]
      },
      {
        stepNumber: 3,
        stageName: "First Project",
        title: "Started a Home Research Project",
        duration: "Months 7-12",
        description: "Built a computational simulation model analyzing fluid dynamics in microfluidic blood cell sorting devices.",
        keyActionTaken: "Published code repository on GitHub and wrote a 5-page draft research proposal.",
        obstacleAtThisStep: "Faced mathematical roadblocks in differential equations.",
        breakthroughAtThisStep: "Used free YouTube calculus lectures to solve the flow velocity equations.",
        skillsGained: ["Microfluidics", "Git & GitHub", "Mathematical Modeling"]
      },
      {
        stepNumber: 4,
        stageName: "Found a Mentor",
        title: "Cold Emailed & Found a Mentor",
        duration: "Months 13-16",
        description: "Sent personalized cold emails to 24 professors with a link to her GitHub simulation repository.",
        keyActionTaken: "Prof. Marcus Thorne responded to email #24 and agreed to bi-weekly video mentorship.",
        obstacleAtThisStep: "23 rejections or completely ignored emails over 3 months.",
        breakthroughAtThisStep: "Email #24 succeeded because it included a demo video of the working code.",
        skillsGained: ["Cold Outreach", "Scientific Communication"],
        peopleInvolved: ["Prof. Marcus Thorne"]
      },
      {
        stepNumber: 5,
        stageName: "Competition",
        title: "Participated in Regional & National Competitions",
        duration: "Months 17-22",
        description: "Entered the ISEF (International Science & Engineering Fair) regional qualifying track with her microfluidic simulation project.",
        keyActionTaken: "Presented poster in front of 12 industry and academic judges.",
        obstacleAtThisStep: "Stage fright during initial Q&A rounds.",
        breakthroughAtThisStep: "Won 1st Grand Prize in Computational Biology and $1,500 AURA Micro-Grant.",
        skillsGained: ["Public Speaking", "Poster Presentation", "Grant Pitching"]
      },
      {
        stepNumber: 6,
        stageName: "Published Paper",
        title: "Published First Peer-Reviewed Paper",
        duration: "Months 23-28",
        description: "Refined manuscript with mentor feedback and submitted to Frontiers in Biotechnology.",
        keyActionTaken: "Navigated 2 rounds of tough peer review revisions over 5 months.",
        obstacleAtThisStep: "Reviewer #2 asked for additional validation datasets.",
        breakthroughAtThisStep: "Paper accepted and published as First Author while still in High School!",
        skillsGained: ["Peer Review Revision", "LaTeX", "Scientific Rigor"]
      },
      {
        stepNumber: 7,
        stageName: "Applied to Universities",
        title: "Applied to Top Global Universities",
        duration: "Months 29-33",
        description: "Crafted college application essays framing her journey step by step — highlighting resourcefulness over privilege.",
        keyActionTaken: "Prof. Thorne wrote a strong recommendation letter validating her independent research.",
        obstacleAtThisStep: "Uncertainty about financial aid for international studies.",
        breakthroughAtThisStep: "Highlighted open-source code and paper as evidence of impact.",
        skillsGained: ["SOP Writing", "Storytelling"]
      },
      {
        stepNumber: 8,
        stageName: "Received Admission",
        title: "Received Full Admission to Stanford",
        duration: "Month 34",
        description: "Received official acceptance letter to Stanford University for B.S. Bioengineering with full financial scholarship!",
        keyActionTaken: "Accepted Stanford offer and pledged to mentor junior high school students on AURA.",
        obstacleAtThisStep: "Imposter syndrome when seeing traditional applicants.",
        breakthroughAtThisStep: "Realized her journey built authentic resilience and genuine technical mastery.",
        skillsGained: ["Mentorship", "Community Leadership"]
      }
    ]
  },
  {
    id: "rj-2",
    studentName: "David Chen",
    studentAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    studentTitle: "Self-Taught Tier-3 Student ➔ DeepMind AI Fellow & MIT CS",
    universityOrRole: "MIT CS & DeepMind Student Research Fellow",
    startingPointLevel: "Tier-3 Engineering College (Year 1)",
    domain: "AI & Computer Science",
    storyHeadline: "From Repairing Broken Laptops to Building Distributed AI Models & MIT Admission",
    summary: "David started at a local college with outdated curricula. By contributing to open-source PyTorch repositories, finding a mentor through AURA Human Library, and winning global hackathons, he unlocked a research fellowship at DeepMind and admission to MIT.",
    timeframe: "3 Years",
    isFeatured: true,
    likesCount: 289,
    bookmarksCount: 142,

    startingPoint: "1st year student at a tier-3 regional engineering college where syllabus hadn't been updated since 2012.",
    challenge: "Zero campus research funding, no professors working on modern AI, and internet disconnects during online competitions.",
    keyDecisions: [
      "Bypassed college textbooks to study modern open-source GitHub codebases daily.",
      "Offered free bug fixes to PyTorch open-source repositories to build credibility.",
      "Formed an online study squad of 4 peers across different countries on AURA."
    ],
    peopleWhoHelped: [
      {
        name: "Dr. Sarah Jenkins",
        role: "Open Source Maintainer",
        organization: "PyTorch Community",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150",
        contribution: "Merged David's first pull request and guided his distributed systems architecture."
      },
      {
        name: "Alex Vance",
        role: "AURA Senior Peer Mentor",
        organization: "Stanford AI Lab",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
        contribution: "Conducted mock technical interviews and reviewed SOP drafts."
      }
    ],
    opportunitiesDiscovered: [
      {
        title: "Google Summer of Code (GSoC)",
        type: "Paid Fellowship",
        impact: "Accepted to build CUDA GPU acceleration modules"
      },
      {
        title: "OpenAI Global Student AI Sprint",
        type: "Global Hackathon",
        impact: "1st Place Grand Prize ($25,000 + Compute)"
      }
    ],
    skillsDeveloped: [
      "PyTorch & CUDA",
      "Distributed GPU Systems",
      "C++ Kernel Optimization",
      "Git & Open Source Workflow",
      "Technical Documentation"
    ],
    outcome: "Awarded DeepMind Undergraduate Research Fellowship, published 2 arXiv preprints, and admitted to MIT for M.S./Ph.D. in Computer Science.",
    lessonsLearned: [
      "Merged GitHub pull requests speak louder than GPA on a tier-3 college transcript.",
      "Working in public open-source repositories turns strangers into lifelong mentors.",
      "Consistency over 2 years beats short bursts of cramming."
    ],

    steps: [
      {
        stepNumber: 1,
        stageName: "Class 12 / College Entry",
        title: "Entering Tier-3 College",
        duration: "Months 1-4",
        description: "Arrived at college expecting cutting-edge labs, only to find outdated C language labs and theoretical exams.",
        keyActionTaken: "Decided not to rely on college lectures and set up a self-learning schedule.",
        obstacleAtThisStep: "Felt discouraged seeing top university students post about research labs.",
        breakthroughAtThisStep: "Discovered open-source GitHub culture where anyone can contribute.",
        skillsGained: ["Self-Discipline", "Git Basics"]
      },
      {
        stepNumber: 2,
        stageName: "Discovered Interest",
        title: "Discovered Machine Learning Systems",
        duration: "Months 5-8",
        description: "Fell in love with GPU performance optimization and neural network matrix multiplication.",
        keyActionTaken: "Completed fast.ai and PyTorch deep learning tutorials.",
        obstacleAtThisStep: "Single laptop CPU was too slow for training models.",
        breakthroughAtThisStep: "Learned to use Google Colab free GPU runtimes efficiently.",
        skillsGained: ["PyTorch", "Colab Workflow"]
      },
      {
        stepNumber: 3,
        stageName: "First Project",
        title: "Built First Open Source Tool",
        duration: "Months 9-14",
        description: "Built a lightweight model quantization library that reduces model size by 40% for edge devices.",
        keyActionTaken: "Published repository open-source and submitted first PRs to PyTorch.",
        obstacleAtThisStep: "First 3 PRs were rejected due to code style guidelines.",
        breakthroughAtThisStep: "Learned professional C++ and Python testing standards.",
        skillsGained: ["C++", "Model Quantization", "Code Review"]
      },
      {
        stepNumber: 4,
        stageName: "Found a Mentor",
        title: "Connected with Open Source Maintainer",
        duration: "Months 15-18",
        description: "Dr. Sarah Jenkins noticed his consistent high-quality PRs and offered regular 1:1 architectural feedback.",
        keyActionTaken: "Scheduled bi-weekly review calls on AURA Human Library.",
        obstacleAtThisStep: "Overcoming fear of asking 'dumb questions'.",
        breakthroughAtThisStep: "Mentor gave him a letter of recommendation for Google Summer of Code.",
        skillsGained: ["Architecture Design", "Open Communication"]
      },
      {
        stepNumber: 5,
        stageName: "Competition",
        title: "Won OpenAI Global Student Sprint",
        duration: "Months 19-24",
        description: "Teamed up with 2 AURA peers to build an edge diagnostic AI for low-bandwidth clinics.",
        keyActionTaken: "Demonstrated 3B model running offline on $50 Raspberry Pi.",
        obstacleAtThisStep: "36-hour hackathon crunch with server outages.",
        breakthroughAtThisStep: "Won 1st Place Grand Winner ($25,000 + $10,000 compute).",
        skillsGained: ["Hackathon Sprinting", "Edge AI", "Pitching"]
      },
      {
        stepNumber: 6,
        stageName: "Published Paper",
        title: "Authored ArXiv Research Preprint",
        duration: "Months 25-30",
        description: "Wrote research paper on low-power neural inference on ARM microcontrollers.",
        keyActionTaken: "Uploaded preprint to ArXiv and shared on Twitter/X & Reddit.",
        obstacleAtThisStep: "Formatting equations in LaTeX.",
        breakthroughAtThisStep: "Paper received 1,200 reads and cited by industry labs.",
        skillsGained: ["Academic Writing", "ArXiv Publishing"]
      },
      {
        stepNumber: 7,
        stageName: "University Application",
        title: "Applied to Top AI Graduate Programs",
        duration: "Months 31-34",
        description: "Submitted applications to MIT, Stanford, and CMU with recommendation letters from open-source mentors.",
        keyActionTaken: "Highlighted open-source pull requests and hackathon wins.",
        obstacleAtThisStep: "Lower college GPA compared to Ivy League applicants.",
        breakthroughAtThisStep: "Professors valued public code & preprints far more than raw GPA.",
        skillsGained: ["Graduate SOP", "Portfolio Curation"]
      },
      {
        stepNumber: 8,
        stageName: "Received Admission",
        title: "Admitted to MIT CS & DeepMind Fellow",
        duration: "Month 36",
        description: "Received admission to MIT Computer Science with full graduate fellowship supported by DeepMind!",
        keyActionTaken: "Accepted offer and launched open-source mentorship squad for tier-3 college students.",
        skillsGained: ["Pay It Forward", "Leadership"]
      }
    ]
  },
  {
    id: "rj-3",
    studentName: "Priya Nair",
    studentAvatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200",
    studentTitle: "Rural Physics Undergraduate ➔ CERN Quantum Fellow & Oxford Admit",
    universityOrRole: "Oxford University Quantum Information & CERN Fellow",
    startingPointLevel: "Tier-3 Rural College Physics Student",
    domain: "Quantum & Physics",
    storyHeadline: "Overcoming Academic Isolation in a Rural College to Pioneer Quantum Error Correction",
    summary: "Priya was isolated in a rural college with no quantum computing courses. Using IBM Quantum Cloud's free tier, she conducted experiments, formed a 400-member student quantum study circle, earned a CERN fellowship, and received admission to Oxford.",
    timeframe: "3 Years",
    isFeatured: true,
    likesCount: 215,
    bookmarksCount: 98,

    startingPoint: "B.Sc Physics student in a small rural college with no quantum software courses or computing labs.",
    challenge: "Frequent power cuts, zero local quantum experts, and skepticism from peers about studying 'exotic' quantum mechanics.",
    keyDecisions: [
      "Used IBM Quantum Cloud's free 7-qubit quantum processor access via smartphone hotspot during power cuts.",
      "Started a free virtual Quantum Study Group on AURA that grew to 400 global student members.",
      "Submitted quantum error-correction circuit designs to open challenges."
    ],
    peopleWhoHelped: [
      {
        name: "Dr. Elena Vance",
        role: "Senior Quantum Physicist",
        organization: "CERN & ETH Zurich",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150",
        contribution: "Reviewed Priya's Qiskit circuit notebooks and sponsored her CERN Summer Student Fellowship."
      }
    ],
    opportunitiesDiscovered: [
      {
        title: "IBM Quantum Developer Certification",
        type: "Certification",
        impact: "Passed with 94% score"
      },
      {
        title: "CERN Summer Student Fellowship",
        type: "International Research",
        impact: "Selected as 1 of 15 global undergraduate fellows in quantum simulation"
      }
    ],
    skillsDeveloped: [
      "Qiskit & Q#",
      "Quantum Error Correction",
      "Linear Algebra & Complex Matrices",
      "Community Building",
      "Grant Writing"
    ],
    outcome: "Selected for CERN Summer Student Fellowship, published paper in Quantum Science & Tech, and admitted to Oxford University M.Sc Quantum Information.",
    lessonsLearned: [
      "Cloud quantum processors mean you don't need a cryogenic lab in your backyard to do real quantum physics.",
      "Building a study community turns personal isolation into collective momentum.",
      "Be bold in reaching out to global scientists when you have concrete data to share."
    ],

    steps: [
      {
        stepNumber: 1,
        stageName: "Class 12 / College Entry",
        title: "Entering Rural Physics Program",
        duration: "Months 1-3",
        description: "Enrolled in B.Sc Physics at a rural college, feeling passionate about quantum mechanics but constrained by textbook-only teaching.",
        keyActionTaken: "Searched online for open quantum simulation tools.",
        obstacleAtThisStep: "No local professors worked in quantum information.",
        breakthroughAtThisStep: "Discovered IBM Quantum Cloud's free public access.",
        skillsGained: ["Self-Discovery"]
      },
      {
        stepNumber: 2,
        stageName: "Discovered Interest",
        title: "Discovered IBM Qiskit & Quantum Circuits",
        duration: "Months 4-8",
        description: "Ran her first real quantum circuit (Hadamard gate + CNOT = Bell State) on an actual superconducting quantum processor in New York via cloud.",
        keyActionTaken: "Documented circuit execution results in Jupyter notebooks.",
        obstacleAtThisStep: "Frequent village power outages.",
        breakthroughAtThisStep: "Ran scripts during night windows when power stabilized.",
        skillsGained: ["Qiskit", "Jupyter Notebooks"]
      },
      {
        stepNumber: 3,
        stageName: "First Project",
        title: "Started Quantum Error Correction Simulation",
        duration: "Months 9-14",
        description: "Designed a 3-qubit bit-flip error correction circuit code to reduce quantum decoherence noise.",
        keyActionTaken: "Shared open Jupyter notebook tutorial on AURA Community.",
        obstacleAtThisStep: "Dealing with quantum gate noise and readout errors.",
        breakthroughAtThisStep: "Notebook was bookmarked by 300+ physics students globally.",
        skillsGained: ["Quantum Error Correction", "Data Visualization"]
      },
      {
        stepNumber: 4,
        stageName: "Found a Mentor",
        title: "Connected with Dr. Elena Vance @ CERN",
        duration: "Months 15-18",
        description: "Dr. Vance found Priya's AURA tutorial and invited her to join a virtual CERN quantum reading group.",
        keyActionTaken: "Presented circuit benchmarks during weekly CERN virtual seminars.",
        obstacleAtThisStep: "Initial nervousness speaking to international senior scientists.",
        breakthroughAtThisStep: "Dr. Vance encouraged her to apply for the CERN Summer Fellowship.",
        skillsGained: ["Scientific Seminars", "Confidence"]
      },
      {
        stepNumber: 5,
        stageName: "Competition",
        title: "IBM Quantum Challenge Winner",
        duration: "Months 19-22",
        description: "Participated in global IBM Quantum Challenge, solving all 5 quantum algorithm problems in top 5% speed.",
        keyActionTaken: "Earned IBM Quantum Certified Developer badge.",
        skillsGained: ["Algorithm Optimization", "Speed Solving"]
      },
      {
        stepNumber: 6,
        stageName: "Published Paper",
        title: "Published Paper & Presented at CERN",
        duration: "Months 23-28",
        description: "Completed CERN Summer Fellowship in Geneva, Switzerland, co-authoring a paper on particle collision quantum simulation.",
        keyActionTaken: "Delivered 20-minute talk at CERN Main Auditorium.",
        skillsGained: ["CERN Grid Computing", "International Research"]
      },
      {
        stepNumber: 7,
        stageName: "University Application",
        title: "Applied to Oxford & Cambridge",
        duration: "Months 29-32",
        description: "Applied to Oxford M.Sc in Quantum Information with recommendation letter from CERN Principal Investigator.",
        keyActionTaken: "Submitted Oxford Clarendon scholarship application essays.",
        skillsGained: ["Oxford Interview Prep", "Scholarship Essay"]
      },
      {
        stepNumber: 8,
        stageName: "Received Admission",
        title: "Admitted to Oxford University",
        duration: "Month 33",
        description: "Received unconditional admission offer from Oxford University with full Clarendon Scholarship!",
        keyActionTaken: "Pledged to continue mentoring rural physics students globally through AURA.",
        skillsGained: ["Global Leadership"]
      }
    ]
  }
];


