import { CareerRole } from '../types';

export const ALL_CAREER_CATEGORIES = [
  "Engineering",
  "Medicine",
  "Law",
  "Management",
  "Finance",
  "Economics",
  "Science",
  "Technology",
  "AI",
  "Data Science",
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "Social Sciences",
  "Psychology",
  "Education",
  "Humanities",
  "History",
  "Political Science",
  "Sociology",
  "Philosophy",
  "Literature",
  "Languages",
  "Design",
  "Architecture",
  "Media",
  "Communication",
  "Journalism",
  "Public Policy",
  "International Relations",
  "Environmental Science",
  "Agriculture",
  "Biotechnology",
  "Entrepreneurship",
  "Vocational and Skilled Careers"
] as const;

export const MACRO_CLUSTERS = [
  { name: "All Categories", count: 36 },
  { name: "Technology & AI", categories: ["AI", "Data Science", "Technology", "Engineering"] },
  { name: "Sciences & Math", categories: ["Science", "Mathematics", "Physics", "Chemistry", "Biology", "Environmental Science", "Biotechnology", "Agriculture"] },
  { name: "Medicine & Health", categories: ["Medicine", "Psychology"] },
  { name: "Business, Finance & Law", categories: ["Management", "Finance", "Economics", "Law", "Entrepreneurship"] },
  { name: "Policy, Governance & Social Sciences", categories: ["Public Policy", "International Relations", "Political Science", "Social Sciences", "Sociology"] },
  { name: "Humanities & Culture", categories: ["Humanities", "History", "Philosophy", "Literature", "Languages", "Education"] },
  { name: "Design, Architecture & Media", categories: ["Design", "Architecture", "Media", "Communication", "Journalism"] },
  { name: "Skilled & Vocational Trades", categories: ["Vocational and Skilled Careers"] }
];

export const ALL_CAREER_ROLES: CareerRole[] = [
  {
    id: "ai-researcher",
    title: "AI Research Scientist & Model Architect",
    category: "AI",
    growthRate: "+38% Annual",
    salaryRange: "$160k - $320k+",
    description: "Pioneers new neural network architectures, pre-training methodologies, and post-training alignment algorithms powering frontier AI models.",
    involves: "Conducting empirical experiments on massive GPU clusters, designing attention mechanisms, training multimodal foundation models, and evaluating model alignment and safety behaviors.",
    whyItMatters: "Frontier AI models are reshaping how humanity processes information, discovers medicine, builds software, and interacts with technology globally.",
    requiredSkills: [
      "PyTorch / JAX Deep Learning Libraries",
      "Transformer Architectures & Attention Mechanics",
      "Distributed GPU Cluster Training (DeepSpeed / Megatron)",
      "Mathematical Optimization & Calculus",
      "Model Alignment (RLHF / DPO)"
    ],
    educationalPathways: [
      "B.S. or M.S. in Computer Science / Artificial Intelligence",
      "Ph.D. in Machine Learning, Computational Statistics, or Neuroscience",
      "Graduate Research Assistantships in AI Labs"
    ],
    alternativePathways: [
      "Open-source contributions to Hugging Face or vLLM repositories",
      "Independent AI research publications on arXiv",
      "AI Residency Programs (e.g., Google Brain, OpenAI, Meta AI Research)"
    ],
    exampleProjects: [
      {
        title: "Miniature Speculative Decoding Engine",
        description: "Build an open-source inference optimizer using draft models to reduce latency for 7B LLMs.",
        deliverable: "GitHub Repo with benchmark metrics and 3x speedup demonstration"
      },
      {
        title: "Multimodal Visual Reasoning Benchmark",
        description: "Curate a 1,000-sample dataset testing spatial awareness in vision-language models.",
        deliverable: "Published research dataset and open evaluation suite"
      }
    ],
    relevantOpportunities: [
      "OpenAI Student AI Safety & Alignment Hackathon",
      "Google DeepMind Graduate Research Internship 2026",
      "Stanford Coterminal M.S. in Artificial Intelligence"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Yann LeCun", title: "Chief AI Scientist", organization: "Meta AI / NYU", note: "Pioneer of CNNs and self-supervised world models." },
      { name: "Dr. Fei-Fei Li", title: "Co-Director HAI", organization: "Stanford University", note: "Leader in computer vision and human-centered AI." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Implement Transformer from Scratch", action: "Write a GPT-style decoder block in PyTorch without using high-level abstractions." },
      { stepNumber: 2, title: "Fine-tune an Open LLM", action: "Use LoRA/QLoRA on a Hugging Face model for a specialized domain." },
      { stepNumber: 3, title: "Submit to AI Hackathon", action: "Join the OpenAI Student Hackathon or publish a project on GitHub." }
    ],
    keyMilestones: [
      "First peer-reviewed AI paper or accepted workshop submission",
      "Deployed a 10M+ parameter fine-tuned model to production",
      "Lead researcher or team lead on frontier AI project"
    ],
    iconName: "Cpu"
  },
  {
    id: "robotics-engineer",
    title: "Robotics & Autonomous Systems Engineer",
    category: "Engineering",
    growthRate: "+28% Annual",
    salaryRange: "$120k - $210k",
    description: "Designs, simulates, and deploys intelligent mechanical systems that perceive their environment and act autonomously in physical spaces.",
    involves: "Developing ROS2 nodes, implementing Kalman filtering and SLAM for real-time localization, tuning PID actuators, and testing hardware-in-the-loop autonomous vehicles.",
    whyItMatters: "Robotics transforms logistics, space exploration, surgical procedures, search-and-rescue, and sustainable manufacturing across the globe.",
    requiredSkills: [
      "C++ & Python for Real-Time Systems",
      "ROS2 (Robot Operating System)",
      "Kinematics, Dynamics & Motion Planning",
      "Computer Vision & LiDAR Point Clouds",
      "Hardware Circuit Board Prototyping"
    ],
    educationalPathways: [
      "B.S. in Mechanical Engineering, Electrical Engineering, or Mechatronics",
      "M.S. in Robotics & Autonomous Systems",
      "University Formula Student or Autonomous Driving Labs"
    ],
    alternativePathways: [
      "Maker space hardware projects & open-source drone development",
      "Robotics competitions (FIRST Robotics, RoboMaster, DARPA Challenges)",
      "Self-taught Embedded Linux & ROS2 online specializations"
    ],
    exampleProjects: [
      {
        title: "Autonomous indoor Quadruped Rover",
        description: "Program a 4-legged robot to navigate obstacle courses using ROS2 and depth cameras.",
        deliverable: "Working CAD files, ROS2 codebase, and video demonstration"
      },
      {
        title: "Micro-Surgical Manipulator Arm",
        description: "Design a 6-DOF haptic control mechanical arm with sub-millimeter precision.",
        deliverable: "Physical prototype and sensor telemetry dashboard"
      }
    ],
    relevantOpportunities: [
      "NASA Student Space Payload Competition 2026",
      "Rigetti Quantum Hardware & Robotics Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Marc Raibert", title: "Founder", organization: "Boston Dynamics Institute", note: "Pioneer in dynamic legged robotics." },
      { name: "Dr. Claire Tomlin", title: "Professor of EECS", organization: "UC Berkeley", note: "Expert in hybrid systems and unmanned aerial vehicle control." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Set up ROS2 Environment", action: "Install ROS2 Humble and run Gazebo simulator tutorials." },
      { stepNumber: 2, title: "Build Sensor Pipeline", action: "Connect an IMU and OpenCV camera to process obstacle streams." },
      { stepNumber: 3, title: "Join Campus Robotics Team", action: "Contribute to software or hardware subsystems for student rover competitions." }
    ],
    keyMilestones: [
      "Integrated full perception-to-action control loop on physical hardware",
      "First deployed robot running in unstructured environment",
      "Patented autonomous mechanism or algorithm"
    ],
    iconName: "Bot"
  },
  {
    id: "physician-scientist",
    title: "Physician Scientist & Clinical Researcher",
    category: "Medicine",
    growthRate: "+18% Annual",
    salaryRange: "$180k - $350k",
    description: "Bridges bedside clinical care with cutting-edge biomedical science, leading clinical trials and pioneering novel treatments.",
    involves: "Diagnosing complex patient diseases, conducting translational biological research, analyzing genomic data, and authoring clinical protocols for innovative therapies.",
    whyItMatters: "Directly cures debilitating illnesses and transforms healthcare systems through evidence-based medicine and breakthrough discoveries.",
    requiredSkills: [
      "Clinical Diagnostics & Patient Care",
      "Biostatistics & Clinical Trial Design",
      "Genomic Medicine & Precision Therapeutics",
      "Medical Ethics & Regulatory Compliance",
      "Translational Laboratory Research"
    ],
    educationalPathways: [
      "Dual M.D. / Ph.D. Medical Scientist Training Program (MSTP)",
      "Medical School (M.D. or D.O.) followed by Clinical Research Fellowships",
      "Postdoctoral Clinical Research Fellowships"
    ],
    alternativePathways: [
      "M.S. in Translational Medicine or Bioinformatics following M.D.",
      "Industry Clinical Research Associate (CRA) paths in Pharma/Biotech",
      "Global Health Research Fellowships"
    ],
    exampleProjects: [
      {
        title: "Rare Disease Biomarker Cohort Analysis",
        description: "Analyze RNA-seq datasets from patient cohorts to identify novel therapeutic drug targets.",
        deliverable: "Peer-reviewed manuscript submission and interactive genomic database"
      }
    ],
    relevantOpportunities: [
      "Rhodes Trust Postgraduate Scholarship at Oxford",
      "UNICEF Global Youth Health Research Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Francis Collins", title: "Former Director", organization: "National Institutes of Health (NIH)", note: "Leader of the Human Genome Project." },
      { name: "Dr. Siddhartha Mukherjee", title: "Oncologist & Author", organization: "Columbia University", note: "Pulitzer Prize-winning author on cancer and gene research." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Shadow Clinical Researchers", action: "Spend time observing rounds and lab meetings at an academic medical center." },
      { stepNumber: 2, title: "Master Biostatistics", action: "Learn R or Python libraries (scipy, biopython) for medical dataset analysis." },
      { stepNumber: 3, title: "Apply for Summer Research Programs", action: "Secure an NIH or university clinical research internship." }
    ],
    keyMilestones: [
      "First author publication in major medical journal (e.g. NEJM, Lancet)",
      "Principal Investigator on NIH R01 research grant",
      "Translating a lab discovery into a FDA-approved Phase I clinical trial"
    ],
    iconName: "Stethoscope"
  },
  {
    id: "tech-attorney",
    title: "Intellectual Property & Tech Policy Attorney",
    category: "Law",
    growthRate: "+15% Annual",
    salaryRange: "$150k - $300k+",
    description: "Navigates legal frameworks surrounding AI ethics, patent protection, cyber law, privacy compliance, and emerging technology governance.",
    involves: "Drafting patent claims for software/biotech inventions, advising tech startups on regulatory compliance, litigating copyright cases, and drafting AI policy frameworks.",
    whyItMatters: "Establishes legal guardrails protecting human rights, intellectual creativity, and democratic institutions in the digital era.",
    requiredSkills: [
      "Legal Reasoning & Constitutional / Administrative Law",
      "Intellectual Property & Patent Law",
      "Technology Understanding (AI, Software, Biotech)",
      "Statutory Interpretation & Regulatory Drafting",
      "Negotiation & Oral Advocacy"
    ],
    educationalPathways: [
      "Juris Doctor (J.D.) from accredited law school",
      "B.S. in Engineering or Hard Sciences (required for Patent Bar Eligibility)",
      "LL.M. in Technology, Media & Telecommunications Law"
    ],
    alternativePathways: [
      "Policy Analyst roles at technology think tanks (EFF, Center for Democracy & Tech)",
      "Compliance Officer roles at tech companies before law school",
      "Legal Tech startup founding & regulatory consultancy"
    ],
    exampleProjects: [
      {
        title: "AI Training Data Copyright Brief",
        description: "Write a white paper analyzing fair use doctrines regarding machine learning training sets.",
        deliverable: "Comprehensive legal policy brief for legislative advisors"
      }
    ],
    relevantOpportunities: [
      "Stanford Law & Tech Policy Research Fellowship",
      "Rhodes Scholarship for International Public Policy"
    ],
    peopleToLearnFrom: [
      { name: "Prof. Lawrence Lessig", title: "Professor of Law", organization: "Harvard Law School", note: "Founder of Creative Commons and cyberlaw pioneer." },
      { name: "Lina Khan", title: "Legal Scholar & Chair", organization: "FTC", note: "Leading authority on tech antitrust law." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Study Patent Bar Requirements", action: "Check your science/engineering degree course credits for USPTO eligibility." },
      { stepNumber: 2, title: "Write a Tech Policy Essay", action: "Analyze a recent AI regulation bill for a student law review or blog." },
      { stepNumber: 3, title: "Join Mock Trial / Moot Court", action: "Build oral argument and cross-examination skills." }
    ],
    keyMilestones: [
      "Passed state bar examination & Patent Bar",
      "Argued precedent-setting technology case before court of appeals",
      "Authored landmark technology regulation statute"
    ],
    iconName: "Scale"
  },
  {
    id: "product-manager",
    title: "Product & Strategy Lead",
    category: "Management",
    growthRate: "+22% Annual",
    salaryRange: "$130k - $240k",
    description: "Orchestrates cross-functional teams of engineers, designers, and marketers to build products that solve user problems and drive business growth.",
    involves: "Defining product roadmaps, analyzing user telemetry, conducting customer interviews, prioritizing feature backlogs, and launching go-to-market strategies.",
    whyItMatters: "Translates technical capability into human utility, ensuring technology serves real needs cleanly and ethically.",
    requiredSkills: [
      "Product Strategy & Opportunity Sizing",
      "UX/UI Sensitivity & Wireframing",
      "Data Analytics (SQL, Amplitude, Mixpanel)",
      "Technical Literacy (APIs, System Architecture)",
      "Cross-Functional Leadership"
    ],
    educationalPathways: [
      "B.S. in Computer Science, Business Administration, or Cognitive Science",
      "MBA (Master of Business Administration)",
      "Associate Product Manager (APM) Rotational Programs"
    ],
    alternativePathways: [
      "Transition from Software Engineering or UX Design",
      "Founding a startup or managing open-source products",
      "Product Management bootcamps & certification tracks"
    ],
    exampleProjects: [
      {
        title: "0-to-1 Student Marketplace Product Brief",
        description: "Conduct user research, design wireframes, and draft a PRD for a peer skill-sharing app.",
        deliverable: "Product Requirement Document (PRD) with Figma prototypes and user testing logs"
      }
    ],
    relevantOpportunities: [
      "Thiel Fellowship for Young Builders & Founders",
      "OpenAI Student Hackathon 2026"
    ],
    peopleToLearnFrom: [
      { name: "Shreyas Doshi", title: "Product Leader", organization: "Ex-Stripe / Twitter", note: "Thought leader on product management craft and decision frameworks." },
      { name: "Marty Cagan", title: "Partner", organization: "Silicon Valley Product Group", note: "Author of 'Inspired' and product operational excellence." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Write a Mock PRD", action: "Deconstruct your favorite app and write a feature proposal with spec details." },
      { stepNumber: 2, title: "Master SQL & Analytics", action: "Run queries on public datasets to extract user retention metrics." },
      { stepNumber: 3, title: "Apply to APM Programs", action: "Prepare product design and execution case interviews." }
    ],
    keyMilestones: [
      "Shipped a major 0-to-1 product from idea to 100k+ users",
      "Managed $10M+ annual product revenue stream",
      "Promoted to Director of Product or Chief Product Officer"
    ],
    iconName: "Briefcase"
  },
  {
    id: "quant-finance",
    title: "Quantitative Trader & Financial Engineer",
    category: "Finance",
    growthRate: "+25% Annual",
    salaryRange: "$180k - $400k+",
    description: "Applies mathematical models, statistical algorithms, and high-frequency computing to price derivatives, manage risk, and trade financial markets.",
    involves: "Building stochastic volatility models, coding C++ execution algorithms, analyzing market microstructure, and managing multi-million dollar portfolios.",
    whyItMatters: "Provides liquidity to global capital markets, efficiently allocates capital, and prices risk across global economies.",
    requiredSkills: [
      "Stochastic Calculus & Probability Theory",
      "C++20 & High-Performance Python",
      "Time-Series Econometrics & Machine Learning",
      "Financial Derivatives Pricing (Black-Scholes, Monte Carlo)",
      "Algorithmic Risk Management"
    ],
    educationalPathways: [
      "B.S. in Mathematics, Physics, Computer Science, or Financial Engineering",
      "M.S. in Quantitative Finance / Mathematical Finance",
      "Ph.D. in Physics, Applied Math, or Computational Engineering"
    ],
    alternativePathways: [
      "Quantitative trading competitions (QuantConnect, WorldQuant Brain)",
      "Open-source algorithmic trading strategy development",
      "Kaggle financial forecasting competitions"
    ],
    exampleProjects: [
      {
        title: "High-Frequency Limit Order Book Simulator",
        description: "Build a C++ simulator analyzing market impact and slippage for algorithmic execution.",
        deliverable: "C++ repository with performance latency benchmarks under 10 microseconds"
      }
    ],
    relevantOpportunities: [
      "QuantConnect Global Student Cup 2026",
      "Thiel Fellowship Deep Tech Grant"
    ],
    peopleToLearnFrom: [
      { name: "Jim Simons", title: "Founder", organization: "Renaissance Technologies", note: "Pioneer of quantitative math-driven hedge fund trading." },
      { name: "Dr. Emanuel Derman", title: "Financial Engineer", organization: "Columbia University / Ex-Goldman Sachs", note: "Author of 'My Life as a Quant'." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Solve Quant Puzzles", action: "Practice brainteasers and probability questions from classic quant interview guides." },
      { stepNumber: 2, title: "Backtest a Strategy", action: "Use Python and backtrader to evaluate a mean-reversion trading strategy." },
      { stepNumber: 3, title: "Enter QuantConnect Cup", action: "Register and submit an algorithm to live simulation leaderboards." }
    ],
    keyMilestones: [
      "First algorithmic strategy deployed to live market production",
      "Achieved Sharpe ratio > 2.5 on multi-asset portfolio",
      "Head of Quantitative Research or Fund Partner"
    ],
    iconName: "TrendingUp"
  },
  {
    id: "macro-economist",
    title: "Applied Economist & Market Analyst",
    category: "Economics",
    growthRate: "+14% Annual",
    salaryRange: "$110k - $220k",
    description: "Analyzes macroeconomic indicators, trade patterns, central bank policies, and microeconomic behavior to inform government policy and corporate strategy.",
    involves: "Building econometric regression models, evaluating labor market policies, running counterfactual simulations, and briefing policymakers on economic forecasts.",
    whyItMatters: "Guides interest rates, taxation policy, inflation mitigation, trade agreements, and poverty reduction strategies worldwide.",
    requiredSkills: [
      "Econometrics & Causal Inference (Difference-in-Differences, RDD)",
      "STATA, R, & Python Economic Data Stack",
      "Macroeconomic Theory & Dynamic Stochastic General Equilibrium (DSGE)",
      "Data Visualization & Policy Synthesis",
      "Game Theory & Mechanism Design"
    ],
    educationalPathways: [
      "B.A. or B.S. in Economics, Mathematics, or Statistics",
      "Ph.D. in Economics (Essential for Central Banks & Top Academia)",
      "M.A. in Applied Economics or Public Policy"
    ],
    alternativePathways: [
      "Economic consulting firm analyst tracks (NERA, Cornerstone)",
      "Policy research analyst at World Bank / IMF / Fed regional banks",
      "Data Analyst transition into economic forecasting"
    ],
    exampleProjects: [
      {
        title: "Minimum Wage Increase Causal Impact Study",
        description: "Apply synthetic control methods to measure local employment effects following state wage law changes.",
        deliverable: "Empirical paper with regression output and policy recommendations"
      }
    ],
    relevantOpportunities: [
      "Rhodes Scholarship for International Economics",
      "UNICEF Economic Policy Research Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Esther Duflo", title: "Nobel Laureate in Economics", organization: "MIT", note: "Pioneer in randomized control trials for global poverty alleviation." },
      { name: "Dr. Raj Chetty", title: "Director", organization: "Opportunity Insights / Harvard", note: "Leader in big-data economic mobility research." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Master Econometric Regression", action: "Learn instrument variables and regression discontinuity in R." },
      { stepNumber: 2, title: "Analyze Federal Reserve Data", action: "Fetch macroeconomic series using FRED API and build inflation forecast plots." },
      { stepNumber: 3, title: "Submit Working Paper", action: "Present undergraduate thesis research at an economics student conference." }
    ],
    keyMilestones: [
      "Published empirical paper in top economics journal (AER, QJE)",
      "Chief Economist at international financial institution or central bank",
      "Advised cabinet-level government body on tax policy reform"
    ],
    iconName: "BarChart3"
  },
  {
    id: "climate-scientist",
    title: "Climate Scientist & Earth System Scientist",
    category: "Science",
    growthRate: "+22% Annual",
    salaryRange: "$95k - $185k",
    description: "Investigates planetary climate dynamics, carbon cycles, ocean currents, and atmosphere interactions using satellite remote sensing and supercomputers.",
    involves: "Running Earth system models, analyzing satellite hyperspectral imagery, measuring polar ice core samples, and quantifying carbon sequestration capacity.",
    whyItMatters: "Provides essential empirical data driving global climate policy, renewable energy transitions, and coastal resilience planning.",
    requiredSkills: [
      "Remote Sensing & GIS (Google Earth Engine, QGIS)",
      "Atmospheric & Oceanic Physics",
      "Python for Geospatial Data (Xarray, NetCDF, Rasterio)",
      "Numerical Supercomputing Simulation",
      "Climate Risk & Carbon Accounting"
    ],
    educationalPathways: [
      "B.S. in Earth System Science, Meteorology, Environmental Science, or Physics",
      "Ph.D. in Climate Dynamics, Oceanography, or Atmospheric Science",
      "Postdoctoral Research Fellowships at NASA / NOAA / NCAR"
    ],
    alternativePathways: [
      "Climate Tech software startup engineering",
      "Sustainability consulting & corporate carbon accounting",
      "Open-source GIS community contributor"
    ],
    exampleProjects: [
      {
        title: "Satellite Forest Biomass Carbon Mapper",
        description: "Process Sentinel-2 imagery to estimate carbon density across rainforest reserves.",
        deliverable: "Interactive geospatial web map and carbon offset verification report"
      }
    ],
    relevantOpportunities: [
      "XPRIZE Carbon Removal Student Award",
      "NASA Student Space Payload Competition 2026"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Katharine Hayhoe", title: "Chief Scientist", organization: "The Nature Conservancy / Texas Tech", note: "Renowned climate scientist and communicator." },
      { name: "Dr. Michael Mann", title: "Director", organization: "Penn Center for Science & Sustainability", note: "Pioneer in historical paleoclimate reconstructions." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Explore Google Earth Engine", action: "Run JavaScript/Python scripts analyzing satellite vegetation indices (NDVI)." },
      { stepNumber: 2, title: "Download CMIP6 Climate Data", action: "Plot regional temperature projections using Xarray in Python." },
      { stepNumber: 3, title: "Join Climate Tech Hackathon", action: "Participate in XPRIZE student challenge or NASA Space Apps." }
    ],
    keyMilestones: [
      "Authored chapter or report section for IPCC Climate Assessment",
      "Deployed Earth-observation satellite algorithm used by global monitoring bodies",
      "Founded scalable ocean or direct-air carbon removal venture"
    ],
    iconName: "Globe"
  },
  {
    id: "distributed-systems",
    title: "Distributed Systems & Infrastructure Engineer",
    category: "Technology",
    growthRate: "+30% Annual",
    salaryRange: "$140k - $260k",
    description: "Architects fault-tolerant, high-throughput backend computing infrastructures powering cloud platforms, databases, and global streaming systems.",
    involves: "Designing Raft consensus engines, optimizing gRPC protocols, tuning Kubernetes orchestrators, and ensuring zero-downtime microservice architecture.",
    whyItMatters: "Forms the invisible digital bedrock supporting banking networks, cloud infrastructure, AI inference pipelines, and instant communication.",
    requiredSkills: [
      "Go, Rust, & C++ Systems Programming",
      "Distributed Consensus Algorithms (Paxos, Raft)",
      "Networking Protocols (TCP/IP, gRPC, QUIC, HTTP/3)",
      "Database Internals & LSM-Trees",
      "Container Orchestration (Docker, Kubernetes)"
    ],
    educationalPathways: [
      "B.S. or M.S. in Computer Science or Computer Engineering",
      "University Distributed Systems & Operating Systems Research Labs"
    ],
    alternativePathways: [
      "Contributions to CNCF open-source projects (Kubeflow, Etcd, Envoy)",
      "Site Reliability Engineering (SRE) career growth track",
      "DevOps and Cloud Architecture certification pathways"
    ],
    exampleProjects: [
      {
        title: "Key-Value Store with Raft Consensus",
        description: "Write a distributed, fault-tolerant key-value database in Go or Rust.",
        deliverable: "Open-source repo passing Jepsen consistency tests"
      }
    ],
    relevantOpportunities: [
      "QuantConnect Distributed Systems Cup",
      "OpenAI High-Scale AI Infrastructure Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Martin Kleppmann", title: "Researcher & Author", organization: "University of Cambridge", note: "Author of 'Designing Data-Intensive Applications'." },
      { name: "Jeff Dean", title: "Chief Scientist", organization: "Google DeepMind / Google Research", note: "Co-creator of MapReduce, BigTable, and TensorFlow." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Read Raft Consensus Paper", action: "Understand leader election and log replication steps thoroughly." },
      { stepNumber: 2, title: "Build a gRPC Microservice", action: "Create a multi-node client-server streaming application in Go." },
      { stepNumber: 3, title: "Contribute to CNCF", action: "Pick a beginner issue in Kubernetes or Envoy GitHub repos." }
    ],
    keyMilestones: [
      "Built systems supporting 1,000,000+ requests per second at 99.999% uptime",
      "Created or maintain a widely adopted open-source cloud database",
      "Principal Systems Architect at major cloud infrastructure provider"
    ],
    iconName: "Server"
  },
  {
    id: "data-scientist",
    title: "Senior Data Scientist & Analytics Engineer",
    category: "Data Science",
    growthRate: "+32% Annual",
    salaryRange: "$125k - $230k",
    description: "Transforms vast unstructured and structured datasets into actionable predictive insights, statistical models, and decision intelligence systems.",
    involves: "Building predictive ML pipelines, designing A/B experiment frameworks, analyzing customer lifetime metrics, and creating data pipelines with dbt and Snowflake.",
    whyItMatters: "Empowers companies and healthcare systems to make evidence-based, data-driven decisions that minimize waste and optimize outcomes.",
    requiredSkills: [
      "Python Data Stack (Pandas, Polars, Scikit-Learn)",
      "Advanced SQL & Data Warehouse Modeling (Snowflake, BigQuery)",
      "A/B Testing, Experimentation & Statistical Inference",
      "Data Pipeline Engineering (dbt, Airflow)",
      "Executive Data Storytelling & Dashboarding (Tableau, Streamlit)"
    ],
    educationalPathways: [
      "B.S. in Data Science, Statistics, Computer Science, or Mathematics",
      "M.S. in Data Science / Business Analytics",
      "University Applied Data Analytics Labs"
    ],
    alternativePathways: [
      "Kaggle Grandmaster competitive data science track",
      "Data Analytics bootcamps paired with portfolio projects",
      "Transition from business analyst or software development"
    ],
    exampleProjects: [
      {
        title: "Predictive Churn & LTV Pipeline",
        description: "Build an end-to-end ML model predicting user subscription churn with automated dbt data transformations.",
        deliverable: "Live Streamlit app showcasing model SHAP feature importance and financial ROI"
      }
    ],
    relevantOpportunities: [
      "OpenAI Student Data & AI Hackathon",
      "UNICEF Global Data Science Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Cassie Kozyrkov", title: "Chief Decision Scientist", organization: "Ex-Google", note: "Pioneer in decision intelligence and accessible data science." },
      { name: "Hadley Wickham", title: "Chief Data Scientist", organization: "Posit (RStudio)", note: "Creator of Tidyverse data manipulation framework." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Master Advanced SQL", action: "Practice window functions, CTEs, and query optimization." },
      { stepNumber: 2, title: "Compete on Kaggle", action: "Join an active tabular data competition and publish a notebook." },
      { stepNumber: 3, title: "Deploy Streamlit Dashboard", action: "Host an interactive data app on Streamlit Cloud." }
    ],
    keyMilestones: [
      "Built production prediction engine driving $5M+ bottom-line improvement",
      "Designed experimentation platform running thousands of simultaneous A/B tests",
      "Head of Data Science or Chief Data Officer"
    ],
    iconName: "Database"
  },
  {
    id: "cryptographer-math",
    title: "Applied Mathematician & Post-Quantum Cryptographer",
    category: "Mathematics",
    growthRate: "+26% Annual",
    salaryRange: "$130k - $250k",
    description: "Develops mathematical proofs, lattice-based encryption algorithms, and zero-knowledge verification protocols protecting digital security.",
    involves: "Proving cryptographic soundness theorems, implementing NTRU / Kyber lattice schemes, coding zk-SNARK verifiers, and analyzing quantum threats.",
    whyItMatters: "Safeguards world banking, privacy, national defense, and blockchain infrastructure against future quantum computer decryption threats.",
    requiredSkills: [
      "Abstract Algebra, Number Theory & Lattice Mathematics",
      "Zero-Knowledge Proof Construction (zk-SNARKs, PLONK)",
      "Rust & C Implementation of Cryptographic Primitives",
      "Post-Quantum NIST Standards (ML-KEM, ML-DSA)",
      "Formal Methods & Protocol Verification"
    ],
    educationalPathways: [
      "B.S. in Pure / Applied Mathematics or Computer Science",
      "Ph.D. in Mathematics, Cryptography, or Theoretical Computer Science",
      "Postdoctoral Research in Quantum-Resistant Algorithms"
    ],
    alternativePathways: [
      "Zero-Knowledge developer bootcamps (ZKP Guild, ZK-Hack)",
      "Open-source crypto library security audits & bug bounties",
      "Independent mathematical research and arXiv preprints"
    ],
    exampleProjects: [
      {
        title: "zk-SNARK Private Voting Protocol",
        description: "Implement a zero-knowledge proof circuit verifying eligible voters without revealing identities.",
        deliverable: "Circom/Rust repository with benchmarked proof generation time under 1 second"
      }
    ],
    relevantOpportunities: [
      "Rigetti Post-Quantum Cryptography Grant 2026",
      "Thiel Fellowship Deep Tech Grant"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Shafi Goldwasser", title: "Turing Award Winner", organization: "MIT / Simons Institute", note: "Co-inventor of zero-knowledge proofs and probabilistic encryption." },
      { name: "Dr. Dan Boneh", title: "Professor of CS & Math", organization: "Stanford University", note: "Leading cryptography researcher and educator." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Study Circom / Halo2", action: "Write your first zero-knowledge circuit for range proofs." },
      { stepNumber: 2, title: "Review NIST PQC Standards", action: "Read the spec sheets for Kyber and Dilithium post-quantum algorithms." },
      { stepNumber: 3, title: "Participate in ZK Hack", action: "Solve puzzle challenges finding bugs in cryptographic implementations." }
    ],
    keyMilestones: [
      "NIST adoption or standardization contribution for cryptographic algorithm",
      "Created zk-rollup or privacy protocol securing $1B+ value",
      "Tenured Professor of Mathematics or Chief Cryptographer"
    ],
    iconName: "Binary"
  },
  {
    id: "quantum-physicist",
    title: "Quantum Physicist & Device Engineer",
    category: "Physics",
    growthRate: "+30% Annual",
    salaryRange: "$135k - $240k",
    description: "Researches superconducting qubits, ion traps, and photonic circuits to build next-generation quantum computers and quantum sensors.",
    involves: "Operating dilution refrigerators at millikelvin temperatures, designing microwave control pulses, simulating Hamiltonian dynamics, and mitigating qubit decoherence.",
    whyItMatters: "Unlocks exponentially faster computation for molecular simulation, materials discovery, optimization, and fundamental science.",
    requiredSkills: [
      "Quantum Mechanics & Open Quantum System Dynamics",
      "Superconducting Circuit Design / Photonics / Ion Traps",
      "Qiskit, Pennylane, & PyQuil SDKs",
      "Cryogenic Electronics & Microwave Engineering",
      "Cleanroom Fabrication Technologies"
    ],
    educationalPathways: [
      "B.S. in Physics, Applied Physics, or Electrical Engineering",
      "Ph.D. in Experimental Quantum Physics or Nano-electronics",
      "National Lab Postdoctoral Research (Fermilab, Argonne, IBM Research)"
    ],
    alternativePathways: [
      "Quantum Software Developer track using Qiskit certifications",
      "Transition from microwave hardware engineering",
      "Quantum computing open-source hackathons"
    ],
    exampleProjects: [
      {
        title: "VQE Molecular Energy Solver",
        description: "Implement Variational Quantum Eigensolver algorithm on noisy intermediate-scale quantum (NISQ) devices.",
        deliverable: "Qiskit notebook simulating Lithium Hydride ground state energy curves"
      }
    ],
    relevantOpportunities: [
      "Rigetti Quantum Hardware & Software Fellowship",
      "Oxford Transatlantic Quantum Exchange Program"
    ],
    peopleToLearnFrom: [
      { name: "Dr. John Martinis", title: "Quantum Physicist", organization: "UC Santa Barbara / Ex-Google Quantum", note: "Led Google team that achieved quantum supremacy." },
      { name: "Dr. Michelle Simmons", title: "Director", organization: "Silicon Quantum Computing / UNSW", note: "Pioneer in atomic-scale silicon quantum computing." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Complete Qiskit Developer Cert", action: "Pass IBM Quantum developer exam and run circuits on real hardware." },
      { stepNumber: 2, title: "Simulate Decoherence", action: "Model pulse calibration errors using QuTiP in Python." },
      { stepNumber: 3, title: "Apply to Oxford Quantum Exchange", action: "Prepare research statement for transatlantic study abroad." }
    ],
    keyMilestones: [
      "Fabricated superconducting qubit chip with 100+ microsecond coherence time",
      "Published quantum supremacy or error correction milestone paper",
      "Chief Quantum Hardware Officer at commercial quantum company"
    ],
    iconName: "Atom"
  },
  {
    id: "green-chemist",
    title: "Medicinal & Green Chemistry Innovator",
    category: "Chemistry",
    growthRate: "+17% Annual",
    salaryRange: "$105k - $195k",
    description: "Synthesizes bio-degradable polymers, novel pharmacological compounds, and energy storage electrolytes that reduce toxic chemical waste.",
    involves: "Running NMR and Mass Spectrometry analyses, performing organic synthesis reactions, applying computational chemistry docking algorithms, and designing eco-friendly catalysts.",
    whyItMatters: "Eliminates non-recyclable plastics, creates life-saving pharmaceuticals, and develops non-toxic battery chemistry for clean energy transitions.",
    requiredSkills: [
      "Organic Synthesis & Retrosynthetic Analysis",
      "Analytical Spectroscopy (NMR, HPLC, MS)",
      "Computational Chemistry & Molecular Docking (PyMOL, Gaussian)",
      "Green Chemistry Principles & Life Cycle Assessment",
      "Laboratory Safety & Quality Assurance (GLP)"
    ],
    educationalPathways: [
      "B.S. in Chemistry, Biochemistry, or Chemical Engineering",
      "Ph.D. in Organic Chemistry, Medicinal Chemistry, or Polymer Science",
      "Pharma Industry Research Fellowships"
    ],
    alternativePathways: [
      "Chemical testing technician and laboratory specialist tracks",
      "Computational drug discovery software developer role",
      "Environmental testing analyst in municipal or private sectors"
    ],
    exampleProjects: [
      {
        title: "Algae-Derived Biodegradable Polymer",
        description: "Synthesize a bio-based plastic substitute that fully degrades in marine water in under 90 days.",
        deliverable: "Lab trial synthesis log and degradation rate data study"
      }
    ],
    relevantOpportunities: [
      "XPRIZE Sustainable Materials Student Grant",
      "UNICEF Clean Tech Research Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Carolyn Bertozzi", title: "Nobel Laureate in Chemistry", organization: "Stanford University", note: "Pioneer of bioorthogonal chemistry." },
      { name: "Dr. Paul Anastas", title: "Director", organization: "Center for Green Chemistry at Yale", note: "Father of Green Chemistry principles." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Master NMR Spectrum Interpretation", action: "Practice resolving 1H and 13C spectrum peaks for organic unknown compounds." },
      { stepNumber: 2, title: "Run AutoDock Vina", action: "Perform virtual screening of small molecules against protein targets." },
      { stepNumber: 3, title: "Join Green Chemistry Student Chapter", action: "Participate in ACS sustainable synthesis projects." }
    ],
    keyMilestones: [
      "Patented novel small-molecule drug candidate or bio-polymer catalyst",
      "Scaled eco-friendly chemical process to metric-ton manufacturing",
      "Head of Medicinal Chemistry at major biotechnology firm"
    ],
    iconName: "FlaskConical"
  },
  {
    id: "computational-biologist",
    title: "Computational Biologist & Genome Engineer",
    category: "Biology",
    growthRate: "+27% Annual",
    salaryRange: "$115k - $210k",
    description: "Applies algorithms, machine learning, and high-throughput sequencing to decode genomic sequences, cellular mechanisms, and evolutionary biology.",
    involves: "Analyzing single-cell RNA-seq datasets, designing CRISPR gene-editing target guides, modeling protein folding dynamics with AlphaFold, and discovering biomarkers.",
    whyItMatters: "Unlocks gene therapies curing hereditary blindness, sickle cell disease, cancer immunotherapy, and synthetic biology breakthroughs.",
    requiredSkills: [
      "Bioinformatics Pipelines (Nextflow, Snakemake)",
      "Python & R Genomic Analysis Stack (Biopython, Seurat, Scanpy)",
      "Protein Structure Modeling (AlphaFold3, ESMFold)",
      "CRISPR Design & Functional Genomics",
      "High-Performance Computing & Cloud Genomics"
    ],
    educationalPathways: [
      "B.S. in Computational Biology, Bioengineering, or Molecular Genetics",
      "Ph.D. in Bioinformatics, Systems Biology, or Genomics",
      "Broad Institute / Sanger Institute Postdoctoral Fellowships"
    ],
    alternativePathways: [
      "Transition from Data Science into Biotech software engineering",
      "Open-source genomic tool maintenance",
      "Bioinformatics bootcamps and certification tracks"
    ],
    exampleProjects: [
      {
        title: "Single-Cell Immune Cell Atlas Visualizer",
        description: "Process 50,000 PBMC cell transcriptomes to identify rare T-cell subtypes during immunotherapy.",
        deliverable: "Interactive UMAP visualization portal with marker gene analysis"
      }
    ],
    relevantOpportunities: [
      "Google DeepMind Computational Biology Fellowship",
      "Stanford Coterminal Program in Bioengineering"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Jennifer Doudna", title: "Nobel Laureate", organization: "UC Berkeley / IGI", note: "Co-inventor of CRISPR-Cas9 genome editing." },
      { name: "Dr. Eric Lander", title: "Founding Director", organization: "Broad Institute of MIT and Harvard", note: "Leader in human genomics and systems biology." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Analyze Public GEO Dataset", action: "Download RNA-seq data from NCBI GEO and run differential expression in R." },
      { stepNumber: 2, title: "Predict Protein Structure", action: "Run AlphaFold on a novel protein sequence using Google Colab." },
      { stepNumber: 3, title: "Submit Poster to ISMB", action: "Present bioinformatics project at international computational biology conference." }
    ],
    keyMilestones: [
      "Discovered novel disease-causing genetic variant published in Nature/Cell",
      "Designed CRISPR guide RNA deployed in clinical gene therapy trial",
      "VP of Computational Biology at genomics therapeutics company"
    ],
    iconName: "Dna"
  },
  {
    id: "social-impact-researcher",
    title: "Social Impact Researcher & Demographer",
    category: "Social Sciences",
    growthRate: "+12% Annual",
    salaryRange: "$85k - $160k",
    description: "Studies human behavior, demographic shifts, socioeconomic inequality, and community dynamics to guide urban planning and social policy.",
    involves: "Designing mixed-methods field surveys, executing census statistical modeling, analyzing spatial inequality maps, and advising non-profit foundations.",
    whyItMatters: "Ensures public services, housing, education funding, and disaster response reach vulnerable populations equitably.",
    requiredSkills: [
      "Qualitative & Quantitative Mixed Research Methods",
      "Spatial Demography & Census Analysis (R, Census API)",
      "Survey Design & Field Interview Techniques",
      "Program Evaluation & Counterfactual Assessment",
      "Ethical Human Subject Research (IRB)"
    ],
    educationalPathways: [
      "B.A. or B.S. in Sociology, Demography, Anthropology, or Human Geography",
      "M.A. or Ph.D. in Social Research, Population Studies, or Urban Studies",
      "Fellowships at Pew Research Center or Urban Institute"
    ],
    alternativePathways: [
      "UX Researcher roles in technology firms",
      "Non-profit policy analyst and advocacy organizing",
      "Community survey director in local government agencies"
    ],
    exampleProjects: [
      {
        title: "Urban Transit Desert Mobility Report",
        description: "Combine census demographic data with GTFS transit routes to map low-income commuting barriers.",
        deliverable: "Interactive spatial storymap and policy recommendation briefing"
      }
    ],
    relevantOpportunities: [
      "UNICEF Global Youth & Community Research Fellowship",
      "Rhodes Scholarship for Social Policy"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Matthew Desmond", title: "Sociologist & Author", organization: "Princeton University", note: "Pulitzer Prize-winning author on housing and poverty." },
      { name: "Dr. Alondra Nelson", title: "Professor of Social Science", organization: "Institute for Advanced Study", note: "Pioneer in science, technology, and social equity policy." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Query Census Data API", action: "Extract income and demographic variables using tidycensus in R." },
      { stepNumber: 2, title: "Conduct Focus Group Interviews", action: "Draft IRB-compliant interview guide for a local community study." },
      { stepNumber: 3, title: "Publish Policy Brief", action: "Submit research findings to a municipal policy blog or journal." }
    ],
    keyMilestones: [
      "Authored major national demographic report shaping census policy",
      "Designed evaluation framework for $100M+ social welfare initiative",
      "Director of Research at global philanthropic foundation"
    ],
    iconName: "Users"
  },
  {
    id: "cognitive-psychologist",
    title: "Cognitive Scientist & Clinical Neuropsychologist",
    category: "Psychology",
    growthRate: "+19% Annual",
    salaryRange: "$100k - $190k",
    description: "Investigates human memory, perception, decision-making, and brain function to treat neurological conditions and design intuitive human-computer interfaces.",
    involves: "Administering neuropsychological test batteries, conducting fMRI / EEG neuroimaging experiments, modeling cognitive decision trees, and treating patients.",
    whyItMatters: "Restores cognitive function following traumatic brain injury, mitigates neurodegenerative diseases, and ensures technology aligns with human mental models.",
    requiredSkills: [
      "Neuropsychological Assessment Protocols",
      "fMRI / EEG Neuroimaging Analysis (FSL, EEGLAB, MNE)",
      "Cognitive Behavioral Experiment Design (PsychoPy)",
      "Statistical Modeling of Decision Making",
      "Clinical Patient Counseling & Rehabilitation"
    ],
    educationalPathways: [
      "B.S. in Psychology, Cognitive Science, or Neuroscience",
      "Ph.D. or Psy.D. in Clinical Neuropsychology or Cognitive Psychology",
      "Postdoctoral Clinical Neuropsychology Residency (ABPP Board Eligible)"
    ],
    alternativePathways: [
      "UX Researcher / Human Factors Specialist in tech companies",
      "Neurotech startup product specialist",
      "Behavioral Design Consultant for health startups"
    ],
    exampleProjects: [
      {
        title: "EEG Attention Load Measurement during Multitasking",
        description: "Record 32-channel EEG signals while users switch tasks to identify cognitive fatigue markers.",
        deliverable: "Research paper with signal processing pipeline and ergonomic UI guidelines"
      }
    ],
    relevantOpportunities: [
      "Stanford Coterminal M.S. in Symbolic Systems",
      "UNICEF Behavioral Science Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Daniel Kahneman", title: "Nobel Laureate in Economics / Psychology", organization: "Princeton University", note: "Author of 'Thinking, Fast and Slow'." },
      { name: "Dr. Alison Gopnik", title: "Cognitive Development Researcher", organization: "UC Berkeley", note: "Leading authority on infant learning and probabilistic mind models." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Code a PsychoPy Experiment", action: "Build a Stroop or N-Back working memory task in Python." },
      { stepNumber: 2, title: "Analyze Open EEG Dataset", action: "Filter line noise and plot ERP wave components using MNE-Python." },
      { stepNumber: 3, title: "Shadow Neuropsychologist", action: "Observe clinical cognitive testing sessions at a university medical center." }
    ],
    keyMilestones: [
      "Board Certified Clinical Neuropsychologist (ABPP)",
      "Discovered neural biomarker for early stage cognitive decline",
      "Head of Human Factors & Cognitive Science at neurotech leader"
    ],
    iconName: "Brain"
  },
  {
    id: "edtech-curriculum",
    title: "EdTech Curriculum Innovator & Learning Scientist",
    category: "Education",
    growthRate: "+16% Annual",
    salaryRange: "$85k - $160k",
    description: "Designs adaptive learning systems, Gamified STEM curricula, and personalized educational tools that democratize access to high-quality learning.",
    involves: "Mapping learning taxonomy frameworks, analyzing student engagement analytics, building interactive STEM simulations, and training educators.",
    whyItMatters: "Breaks down educational inequality, empowering learners worldwide to master critical skills regardless of geography or background.",
    requiredSkills: [
      "Learning Experience Design (LXD) & Pedagogy",
      "Educational Analytics & Mastery Assessment Modeling",
      "Interactive Curriculum Authoring & Gamification",
      "Instructional Video & Media Production",
      "Accessibility Standards (WCAG / Universal Design for Learning)"
    ],
    educationalPathways: [
      "B.A. or B.S. in Education, Cognitive Science, or STEM fields",
      "M.Ed. or Ph.D. in Learning Sciences, EdTech, or Instructional Design",
      "Teacher Residency Programs & Classroom Experience"
    ],
    alternativePathways: [
      "Transition from K-12 STEM teaching or university TA roles",
      "EdTech startup instructional design roles",
      "Open-source educational content creator (YouTube, Khan Academy)"
    ],
    exampleProjects: [
      {
        title: "Interactive Quantum Mechanics for High Schoolers",
        description: "Create a web-based gamified simulation introducing wave-particle duality without complex math requirements.",
        deliverable: "Interactive web app and 4-week classroom lesson plan"
      }
    ],
    relevantOpportunities: [
      "UNICEF STEM Education Youth Mentorship Program",
      "Thiel Fellowship Grant for Educational Tech"
    ],
    peopleToLearnFrom: [
      { name: "Sal Khan", title: "Founder", organization: "Khan Academy", note: "Pioneer in free world-class online learning." },
      { name: "Dr. Mitchel Resnick", title: "Professor of Learning Research", organization: "MIT Media Lab", note: "Creator of Scratch visual coding language." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Design a 3-Lesson Module", action: "Create a learning journey with clear mastery checks for a technical topic." },
      { stepNumber: 2, title: "Test with Real Students", action: "Run a workshop pilot with local high school students and measure learning gains." },
      { stepNumber: 3, title: "Apply for UNICEF Mentorship", action: "Join peer mentoring initiatives on AURA Passport." }
    ],
    keyMilestones: [
      "Curriculum reached 1,000,000+ active global learners",
      "Designed adaptive AI tutor adopted by national school system",
      "Chief Learning Officer at major global educational platform"
    ],
    iconName: "GraduationCap"
  },
  {
    id: "digital-humanist",
    title: "Digital Humanities Researcher & Cultural Archivist",
    category: "Humanities",
    growthRate: "+11% Annual",
    salaryRange: "$75k - $140k",
    description: "Applies natural language processing, 3D laser scanning, and archival digitization to preserve, analyze, and revitalize cultural heritage.",
    involves: "Building text-mining engines for historical manuscripts, 3D scanning ancient artifacts, curating digital museum exhibitions, and running archival databases.",
    whyItMatters: "Preserves endangered languages, historical records, and diverse cultural narratives for future generations in digital formats.",
    requiredSkills: [
      "Text Mining & Natural Language Processing for Historical Texts",
      "Photogrammetry & 3D Scanning for Artifacts",
      "Metadata Standards (TEI, Dublin Core, MARC)",
      "Digital Archival Curation & Omeka / IIIF Standards",
      "Historiography & Cultural Analysis"
    ],
    educationalPathways: [
      "B.A. in History, Literature, Classics, or Art History",
      "M.S. in Library & Information Science (MLIS) or M.A. in Digital Humanities",
      "Ph.D. in Humanities with Digital Humanities Concentration"
    ],
    alternativePathways: [
      "Museum curation and digital archivist apprenticeships",
      "Open-source heritage preservation projects (Wikimedia, Internet Archive)",
      "Digital media production for historical institutions"
    ],
    exampleProjects: [
      {
        title: "19th Century Maritime Diary NLP Corpus",
        description: "Digitize and transcribe handwritten ship logs, applying NER to map trade routes.",
        deliverable: "Interactive geospatial timeline map and searchable TEI corpus"
      }
    ],
    relevantOpportunities: [
      "Oxford Rhodes Scholarship in Digital Humanities",
      "UNICEF Cultural Heritage Preservation Grant"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Dan Cohen", title: "Vice Provost for Information Services", organization: "Northeastern University", note: "Pioneer in digital history and open culture." },
      { name: "Dr. Sarah Bond", title: "History Professor & Digital Curation Specialist", organization: "University of Iowa", note: "Expert on ancient history and digital ethics." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Learn TEI XML Encoding", action: "Encode a historical manuscript page with standard TEI tags." },
      { stepNumber: 2, title: "Build an Omeka Exhibition", action: "Curate a 10-item digital collection with rich metadata entries." },
      { stepNumber: 3, title: "Apply Photogrammetry", action: "Create a 3D model of a physical object using Meshroom/Polycam." }
    ],
    keyMilestones: [
      "Created national digital archive preserving endangered cultural heritage",
      "Published computational humanities paper in major journal",
      "Head of Digital Collections at Smithsonian or Library of Congress"
    ],
    iconName: "BookOpen"
  },
  {
    id: "historical-analyst",
    title: "Historical Analyst & Public Historian",
    category: "History",
    growthRate: "+10% Annual",
    salaryRange: "$70k - $135k",
    description: "Investigates past political, economic, and social events to provide context for contemporary geopolitical crises and legal precedence.",
    involves: "Conducting primary source archival research, authoring historical monographs, consulting on historical documentaries, and evaluating legal history briefs.",
    whyItMatters: "Prevents societal repetition of past mistakes and provides essential context for understanding modern global conflicts.",
    requiredSkills: [
      "Primary Source Archival Investigation",
      "Historiographical Synthesis & Critical Evaluation",
      "Foreign Language Translation & Paleography",
      "Public Narrative Writing & Documentary Storytelling",
      "Analytical Historical Mapping"
    ],
    educationalPathways: [
      "B.A. in History, International History, or Political Economy",
      "M.A. or Ph.D. in History",
      "Archival Fellowships at National Archives or Presidential Libraries"
    ],
    alternativePathways: [
      "Journalism and foreign policy analysis career paths",
      "Museum education and historical site management",
      "Independent history podcasting and public scholarship"
    ],
    exampleProjects: [
      {
        title: "Diplomatic History of Post-War Treaties Brief",
        description: "Analyze declassified diplomatic cables to map negotiation breakthroughs during historical boundary disputes.",
        deliverable: "Monograph published in undergraduate history journal"
      }
    ],
    relevantOpportunities: [
      "Rhodes Scholarship for Historical Studies at Oxford",
      "UNICEF Peacebuilding History Research Grant"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Yuval Noah Harari", title: "Historian & Author", organization: "Hebrew University of Jerusalem", note: "Author of 'Sapiens: A Brief History of Humankind'." },
      { name: "Dr. Jill Lepore", title: "History Professor & Writer", organization: "Harvard University / The New Yorker", note: "Renowned public historian and author." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Visit Local Archives", action: "Conduct primary document research in university special collections." },
      { stepNumber: 2, title: "Write an Op-Ed", action: "Connect a current news event to a historical precedent for a student newspaper." },
      { stepNumber: 3, title: "Present at History Symposium", action: "Submit senior thesis proposal to regional undergraduate history conference." }
    ],
    keyMilestones: [
      "Authored award-winning historical book or biography",
      "Chief Historian for international diplomatic body or museum",
      "Tenured History Professor at research university"
    ],
    iconName: "Landmark"
  },
  {
    id: "policy-analyst-political",
    title: "Global Governance & Political Strategist",
    category: "Political Science",
    growthRate: "+14% Annual",
    salaryRange: "$90k - $180k",
    description: "Analyzes electoral dynamics, legislative policies, geopolitical alliances, and democratic institutions to guide government strategy.",
    involves: "Modeling voter behavior, drafting legislative amendments, tracking geopolitical security risks, and advising parliamentary committees.",
    whyItMatters: "Protects democratic processes, enhances institutional transparency, and prevents international escalation.",
    requiredSkills: [
      "Comparative Political Systems & Legislative Procedure",
      "Quantitative Political Methodology & Polling Analysis",
      "Policy Brief Drafting & Speechwriting",
      "Geopolitical Risk Assessment",
      "Stakeholder Coalition Building"
    ],
    educationalPathways: [
      "B.A. in Political Science, Government, or Public Policy",
      "M.P.P. (Master of Public Policy) or M.A. in International Affairs",
      "Ph.D. in Political Science or Government"
    ],
    alternativePathways: [
      "Legislative Assistant roles in congressional or parliamentary offices",
      "Political campaign data strategy and field organizing",
      "Think tank policy research assistant tracks"
    ],
    exampleProjects: [
      {
        title: "Electoral Redistricting Fairness Index",
        description: "Model gerrymandering compactness metrics across 50 congressional districts using Python.",
        deliverable: "Published redistricting audit tool and legislative advocacy brief"
      }
    ],
    relevantOpportunities: [
      "Rhodes Scholarship for Political Science at Oxford",
      "UNICEF Global Policy Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Condoleezza Rice", title: "Director", organization: "Hoover Institution / Ex-Secretary of State", note: "Expert on international relations and national security." },
      { name: "Dr. Francis Fukuyama", title: "Senior Fellow", organization: "Stanford University", note: "Author on political order and state building." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Draft a Legislative Memo", action: "Write a 2-page policy option brief for a state representative on clean energy." },
      { stepNumber: 2, title: "Analyze Polling Data", action: "Query FiveThirtyEight open datasets and run cross-tabulations in R." },
      { stepNumber: 3, title: "Intern on Capitol Hill / Parliament", action: "Secure a summer legislative internship." }
    ],
    keyMilestones: [
      "Drafted key bill enacted into national law",
      "Chief Political Officer or Senior Advisor to Head of State",
      "Published seminal text on democratic institution resilience"
    ],
    iconName: "ShieldAlert"
  },
  {
    id: "computational-sociologist",
    title: "Computational Sociologist & Community Organizer",
    category: "Sociology",
    growthRate: "+13% Annual",
    salaryRange: "$80k - $155k",
    description: "Combines big data network analysis with qualitative field research to understand social movements, online polarization, and urban inequality.",
    involves: "Mapping social media network graphs, conducting ethnographic neighborhood interviews, measuring algorithmic bias, and leading grass-roots coalitions.",
    whyItMatters: "Helps societies understand collective digital behavior, combat polarization, and build resilient local communities.",
    requiredSkills: [
      "Social Network Analysis (Gephi, NetworkX)",
      "Qualitative Fieldwork & Ethnography",
      "Natural Language Processing for Social Media",
      "Community Mobilization & Campaign Strategy",
      "Sociological Theory & Inequality Metrics"
    ],
    educationalPathways: [
      "B.A. in Sociology, Social Policy, or Community Development",
      "Ph.D. in Sociology or Computational Social Science",
      "Postdoctoral Fellowships in Computational Social Science"
    ],
    alternativePathways: [
      "Community organizer roles in grass-roots advocacy networks",
      "Trust & Safety Analyst roles at social platforms",
      "Non-profit coalition director tracks"
    ],
    exampleProjects: [
      {
        title: "Online Misinformation Diffusion Graph",
        description: "Map retweets and viral spread of health rumors across 100k social media accounts.",
        deliverable: "Interactive Gephi network visualizer and counter-narrative report"
      }
    ],
    relevantOpportunities: [
      "UNICEF Community Resilience & Youth Research Grant",
      "Rhodes Scholarship for Social Sciences"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Zeynep Tufekci", title: "Professor & Columnist", organization: "Princeton University / NYT", note: "Leading sociologist studying technology and social movements." },
      { name: "Dr. Duncan Watts", title: "Professor of Sociology & CS", organization: "University of Pennsylvania", note: "Pioneer in small-world networks and computational social science." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Build a NetworkX Graph", action: "Scrape open Twitter/Reddit discussions and plot centrality metrics." },
      { stepNumber: 2, title: "Conduct Ethnographic Study", action: "Log 20 hours of field observations in a community center." },
      { stepNumber: 3, title: "Organize Community Workshop", action: "Host a civic workshop addressing digital literacy." }
    ],
    keyMilestones: [
      "Led national grass-roots coalition securing housing rights legislation",
      "Published computational social science paper in PNAS",
      "Director of Institute for Social Network Research"
    ],
    iconName: "Share2"
  },
  {
    id: "tech-ethicist",
    title: "Ethics of Technology & Philosophy Specialist",
    category: "Philosophy",
    growthRate: "+20% Annual",
    salaryRange: "$95k - $185k",
    description: "Evaluates moral, epistemological, and existential questions surrounding AI autonomy, bioethics, consciousness, and human agency.",
    involves: "Authoring AI safety red-teaming guidelines, auditing algorithmic fairness frameworks, chairing bioethics committees, and writing philosophical papers.",
    whyItMatters: "Ensures human dignity, moral accountability, and ethical reasoning guide technological progress.",
    requiredSkills: [
      "Formal Logic & Epistemology",
      "Applied Ethics & Normative Frameworks (Utilitarianism, Deontology)",
      "Technical Understanding of AI / Bio-engineering",
      "Ethical Audit & Safety Red-Teaming Methodologies",
      "Philosophical Argumentation & Writing"
    ],
    educationalPathways: [
      "B.A. in Philosophy, Symbolic Systems, or Ethics",
      "Ph.D. in Philosophy with specialization in Applied Ethics or Epistemology",
      "Fellowships at Centers for Human-Compatible AI / Bioethics Centers"
    ],
    alternativePathways: [
      "Trust & Safety / AI Governance roles in tech companies",
      "Policy research analyst at technology ethics think tanks",
      "Bioethics consultant in hospital networks"
    ],
    exampleProjects: [
      {
        title: "Autonomous Vehicle Moral Decision Matrix Audit",
        description: "Analyze edge-case accident scenarios in self-driving software against ethical framework standards.",
        deliverable: "Philosophical white paper and ethical test suite specification"
      }
    ],
    relevantOpportunities: [
      "OpenAI AI Safety & Alignment Hackathon",
      "Rhodes Scholarship for Philosophy at Oxford"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Nick Bostrom", title: "Philosopher & Author", organization: "Oxford Future of Humanity Institute", note: "Author of 'Superintelligence'." },
      { name: "Dr. Shannon Vallor", title: "Chair in Ethics of Data & AI", organization: "University of Edinburgh", note: "Author of 'Technology and the Virtues'." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Write an Ethics Audit Report", action: "Audit a popular recommendation algorithm for bias and transparency." },
      { stepNumber: 2, title: "Submit Philosophy Essay", action: "Submit paper to an undergraduate philosophy journal." },
      { stepNumber: 3, title: "Join AI Safety Reading Group", action: "Discuss alignment papers with campus AI safety research clubs." }
    ],
    keyMilestones: [
      "Authored global ethical guidelines adopted by international AI standard bodies",
      "Chief Ethics Officer at leading AI research lab",
      "Tenured Philosophy Chair specializing in Ethics of Technology"
    ],
    iconName: "Compass"
  },
  {
    id: "literary-editor",
    title: "Narrative Strategist & Literary Editor",
    category: "Literature",
    growthRate: "+10% Annual",
    salaryRange: "$65k - $130k",
    description: "Shapes compelling manuscripts, interactive digital storytelling, narrative arcs, and editorial publications across traditional and digital formats.",
    involves: "Editing fiction and non-fiction manuscripts, scripting interactive narrative games, curating literary journals, and managing publishing workflows.",
    whyItMatters: "Cultivates empathy, preserves storytelling tradition, and provides narrative clarity in a cluttered media landscape.",
    requiredSkills: [
      "Developmental Editing & Line Editing",
      "Narrative Arc Architecture & Character Design",
      "Interactive Choice-Based Storyboarding (Inkle, Twine)",
      "Publishing Market Analysis & Acquisition",
      "Copyediting & Style Guide Mastery (Chicago Manual)"
    ],
    educationalPathways: [
      "B.A. in English Literature, Creative Writing, or Comparative Literature",
      "M.F.A. in Creative Writing or M.S. in Publishing",
      "Editorial Internships at major publishing houses (Penguin Random House, HarperCollins)"
    ],
    alternativePathways: [
      "Game Writer / Narrative Designer in video game studios",
      "Independent literary magazine founder and editor",
      "Substack / digital newsletter creator track"
    ],
    exampleProjects: [
      {
        title: "Branching Interactive Narrative Game Script",
        description: "Write a 30,000-word choice-based interactive story in Twine exploring climate futures.",
        deliverable: "Playable web story game with 8 distinct ending arcs"
      }
    ],
    relevantOpportunities: [
      "Rhodes Scholarship in English Literature at Oxford",
      "UNICEF Youth Storytelling Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Kazuo Ishiguro", title: "Nobel Laureate in Literature", organization: "Author", note: "Renowned novelist exploring memory and technology." },
      { name: "Toni Morrison", title: "Literary Legend & Editor", organization: "Ex-Random House", note: "Champion of diverse voices and literary craft." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Build a Twine Narrative", action: "Publish a short interactive game script online." },
      { stepNumber: 2, title: "Edit Campus Literary Journal", action: "Join the editorial board for student fiction and essay submissions." },
      { stepNumber: 3, title: "Query Literary Agents", action: "Draft a book proposal query letter for a completed manuscript." }
    ],
    keyMilestones: [
      "Edited National Book Award or Pulitzer Prize winning manuscript",
      "Lead Narrative Designer on blockbuster AAA game title",
      "Executive Editor or Publisher at premier literary house"
    ],
    iconName: "Feather"
  },
  {
    id: "computational-linguist",
    title: "Computational Linguist & Translator",
    category: "Languages",
    growthRate: "+22% Annual",
    salaryRange: "$90k - $175k",
    description: "Studies syntax, phonetics, and semantics across human languages to build natural language models, machine translation, and speech systems.",
    involves: "Annotating low-resource language treebanks, building phonetic speech recognizers, evaluating machine translation BLEU scores, and analyzing multi-lingual embeddings.",
    whyItMatters: "Connects global populations across language barriers and ensures indigenous and regional languages are preserved in digital systems.",
    requiredSkills: [
      "Morphology, Syntax, & Phonetics Theories",
      "Python for NLP (NLTK, spaCy, Hugging Face Transformers)",
      "Cross-Lingual Representation Alignment",
      "Speech Processing (Wav2Vec, Whisper)",
      "Multilingual Translation & Localization"
    ],
    educationalPathways: [
      "B.A. or B.S. in Linguistics, Computer Science, or Modern Languages",
      "M.S. or Ph.D. in Computational Linguistics / Natural Language Processing",
      "Language Resource Center Fellowships"
    ],
    alternativePathways: [
      "Translation & Localization Project Management tracks",
      "Open-source language technology contributions (Common Voice, Marian NMT)",
      "Data Annotation Specialist for multilingual AI systems"
    ],
    exampleProjects: [
      {
        title: "Low-Resource Indigenous Language Translator",
        description: "Fine-tune a translation model for a language with fewer than 10,000 parallel sentence pairs.",
        deliverable: "Open-source dataset and web translation API"
      }
    ],
    relevantOpportunities: [
      "OpenAI Multilingual Speech & Language Fellowship",
      "Rhodes Scholarship for Linguistics"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Noam Chomsky", title: "Linguist & Philosopher", organization: "MIT / University of Arizona", note: "Founder of modern generative linguistics." },
      { name: "Dr. Emily M. Bender", title: "Professor of Computational Linguistics", organization: "University of Washington", note: "Expert on linguistic structure and ethical NLP." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Annotate a Dependency Treebank", action: "Parse sentences using Universal Dependencies guidelines." },
      { stepNumber: 2, title: "Fine-tune Whisper Model", action: "Adapt OpenAI Whisper for a regional dialect audio dataset." },
      { stepNumber: 3, title: "Contribute to Mozilla Common Voice", action: "Record or validate speech samples in your native languages." }
    ],
    keyMilestones: [
      "Built machine translation system preserving endangered regional language",
      "Shipped real-time cross-lingual speech translation tool used by millions",
      "Head of Multilingual AI at international tech enterprise"
    ],
    iconName: "Languages"
  },
  {
    id: "uiux-designer",
    title: "Human-Centered UI/UX & Product Designer",
    category: "Design",
    growthRate: "+21% Annual",
    salaryRange: "$95k - $180k",
    description: "Crafts accessible, beautiful, and effortless digital interfaces, design systems, and user interactions across web, mobile, and spatial computing platforms.",
    involves: "Building Figma component libraries, conducting usability testing, designing micro-interactions, creating design tokens, and ensuring WCAG AAA accessibility.",
    whyItMatters: "Eliminates frustration, makes technology accessible to people of all abilities, and creates joy through intuitive software design.",
    requiredSkills: [
      "Figma Advanced Prototyping & Auto-Layout",
      "Design Systems Architecture & Token Management",
      "Usability Testing & User Research Methods",
      "Micro-Interactions & Motion Design (Rive, Framer)",
      "Accessibility & Inclusive Design Standards (WCAG 2.1)"
    ],
    educationalPathways: [
      "B.F.A. or B.S. in Interaction Design, Graphic Design, or Human-Computer Interaction (HCI)",
      "M.D.M. or M.HCI at Human-Computer Interaction Institutes (e.g. CMU MHCI)",
      "Design Agency Apprenticeships"
    ],
    alternativePathways: [
      "UI/UX Design Bootcamps paired with robust case study portfolios",
      "Self-taught product designer track with open-source project contributions",
      "Transition from Front-End Web Development"
    ],
    exampleProjects: [
      {
        title: "Accessible Banking App for Visually Impaired Users",
        description: "Design a screen-reader optimized mobile banking flow with custom tactile and haptic feedback specifications.",
        deliverable: "Interactive Figma prototype and comprehensive design system case study"
      }
    ],
    relevantOpportunities: [
      "OpenAI UI/UX Design Hackathon Award",
      "Thiel Fellowship Grant for Product Designers"
    ],
    peopleToLearnFrom: [
      { name: "Don Norman", title: "Co-Founder", organization: "Nielsen Norman Group", note: "Author of 'The Design of Everyday Things'." },
      { name: "Julie Zhou", title: "Ex-VP of Product Design", organization: "Meta / Author", note: "Author of 'The Making of a Manager'." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Create a Design System", action: "Build a 20-component accessible UI kit in Figma with dark/light modes." },
      { stepNumber: 2, title: "Conduct 5 Usability Tests", action: "Record screen sessions of users attempting tasks on your prototype." },
      { stepNumber: 3, title: "Publish Case Study", action: "Write a detailed Medium/Bento case study explaining design rationale." }
    ],
    keyMilestones: [
      "Designed interface used daily by 10,000,000+ active users",
      "Created design system adopted across global enterprise product suite",
      "VP of Design or Chief Design Officer"
    ],
    iconName: "Palette"
  },
  {
    id: "sustainable-architect",
    title: "Sustainable Urban Architect & Computational Designer",
    category: "Architecture",
    growthRate: "+15% Annual",
    salaryRange: "$85k - $165k",
    description: "Designs net-zero carbon buildings, climate-resilient urban infrastructure, and parametric structures using biophilic materials and generative algorithms.",
    involves: "Drafting Rhino/Grasshopper parametric geometry, running energy modeling software (Ecotect, EnergyPlus), designing timber structures, and site planning.",
    whyItMatters: "Buildings account for ~40% of global carbon emissions; sustainable architecture is critical to stopping climate change and creating livable cities.",
    requiredSkills: [
      "Rhino 3D & Grasshopper Parametric Modeling",
      "BIM & Revit Architecture Documentation",
      "Building Energy & Solar Radiation Analysis",
      "Mass Timber & Circular Bio-Materials Construction",
      "Urban Zoning & Structural Mechanics"
    ],
    educationalPathways: [
      "B.Arch. (5-Year Professional Degree) or M.Arch. (Master of Architecture)",
      "Architect Registration Examination (ARE) Licensing Board Track",
      "Postgraduate Degree in Sustainable Urbanism / Computational Design"
    ],
    alternativePathways: [
      "Computational design specialist roles in engineering consultancies",
      "3D architectural visualization & architectural VR design",
      "Construction technology & modular fabrication startups"
    ],
    exampleProjects: [
      {
        title: "Net-Zero Mass Timber Student Housing Complex",
        description: "Design a 6-story mass timber dormitory utilizing passive solar heating and rainwater harvesting.",
        deliverable: "Full architectural render portfolio, Grasshopper daylight script, and embodied carbon audit"
      }
    ],
    relevantOpportunities: [
      "XPRIZE Sustainable Building Student Award",
      "NASA Space Habitat Student Design Competition"
    ],
    peopleToLearnFrom: [
      { name: "Bjarke Ingels", title: "Founder", organization: "BIG (Bjarke Ingels Group)", note: "Pioneer in hedonistic sustainability and bold architecture." },
      { name: "Neri Oxman", title: "Architect & Designer", organization: "OXMAN / Ex-MIT Media Lab", note: "Pioneer in material ecology and bio-architecture." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Master Grasshopper Parametric Scripting", action: "Build a dynamic shading facade that responds to solar angle vectors." },
      { stepNumber: 2, title: "Run Embodied Carbon Calculation", action: "Compare steel vs. mass timber structural carbon in Tally." },
      { stepNumber: 3, title: "Submit to Architecture Student Competition", action: "Enter the AIA COTE Top Ten Student Awards." }
    ],
    keyMilestones: [
      "Licensed Architect (NCARB / RIBA)",
      "Completed LEED Platinum / Living Building Challenge certified project",
      "Design Principal at international architecture firm"
    ],
    iconName: "Building"
  },
  {
    id: "immersive-media",
    title: "Immersive Media & Documentary Producer",
    category: "Media",
    growthRate: "+18% Annual",
    salaryRange: "$75k - $150k",
    description: "Produces VR/AR spatial experiences, documentary films, interactive streaming media, and digital journalism that inform and inspire global audiences.",
    involves: "Directing 360-degree video capture, editing in Premiere/DaVinci, building spatial audio environments in FMOD, and pitching documentaries to film festivals.",
    whyItMatters: "Transports audiences directly into world events, fostering deep empathy and bringing hidden stories to public awareness.",
    requiredSkills: [
      "Documentary Directing & Cinematography",
      "Video Editing (DaVinci Resolve, Premiere Pro)",
      "Spatial Audio & Ambisonic Sound Design (FMOD, Wwise)",
      "Unity / Unreal Engine Spatial Media Production",
      "Investigative Story Pitching & Festival Distribution"
    ],
    educationalPathways: [
      "B.A. or B.F.A. in Film Production, Digital Media, or Journalism",
      "M.F.A. in Documentary Film or Interactive Media Arts (e.g. NYU ITP)",
      "Film Festival Fellowships (Sundance Institute, Tribeca Film Institute)"
    ],
    alternativePathways: [
      "Independent YouTube / Vimeo documentary creator channel",
      "VR / AR media developer in agency studios",
      "Podcast producer and audio documentary story director"
    ],
    exampleProjects: [
      {
        title: "Glacial Retreat VR Spatial Documentary",
        description: "Film a 10-minute 360-degree VR documentary tracking melting ice caps with spatial ambisonic audio.",
        deliverable: "VR documentary film selected for student film festival screening"
      }
    ],
    relevantOpportunities: [
      "UNICEF Youth Media & Storytelling Grant",
      "Rhodes Scholarship in Media & Communications"
    ],
    peopleToLearnFrom: [
      { name: "Nonny de la Peña", title: "Founding Director", organization: "NarrativeIX / Ex-Emblematic Group", note: "Godmother of immersive VR journalism." },
      { name: "Ken Burns", title: "Documentary Filmmaker", organization: "Florentine Films", note: "Master of historical documentary storytelling." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Shoot a 3-Minute Mini Doc", action: "Film and edit a character profile using natural lighting and crisp mic audio." },
      { stepNumber: 2, title: "Build an AR Spatial Scene", action: "Create an AR lens overlaying archival video onto a historical location." },
      { stepNumber: 3, title: "Submit to Film Festival", action: "Enter student category at Tribeca, Sundance, or regional doc festivals." }
    ],
    keyMilestones: [
      "Documentary film premiered at Sundance or Tribeca Film Festival",
      "Emmy or Peabody Award winner for investigative media project",
      "Founder of independent media studio or Executive Producer"
    ],
    iconName: "Video"
  },
  {
    id: "strategic-comm",
    title: "Strategic Communications Specialist",
    category: "Communication",
    growthRate: "+13% Annual",
    salaryRange: "$70k - $145k",
    description: "Architects messaging campaigns, crisis communication plans, and public relation strategies for mission-driven organizations and global brands.",
    involves: "Drafting press releases, managing executive media relations, orchestrating crisis response playbooks, and analyzing public brand sentiment metrics.",
    whyItMatters: "Maintains organizational trust, protects public reputations, and clearly communicates complex technical information during crises.",
    requiredSkills: [
      "Crisis Communication & Risk Management",
      "Executive Speechwriting & Press Release Drafting",
      "Media Relations & Journalist Pitching",
      "Brand Positioning & Public Sentiment Analytics",
      "Multi-Channel Campaign Strategy"
    ],
    educationalPathways: [
      "B.A. in Strategic Communication, Public Relations, or Media Studies",
      "M.A. in Strategic Communication or Corporate Affairs",
      "Public Relations Agency Internships"
    ],
    alternativePathways: [
      "Journalism transition into corporate communications",
      "Digital marketing and social brand manager tracks",
      "Political campaign press secretary roles"
    ],
    exampleProjects: [
      {
        title: "Cybersecurity Breach Crisis Communication Playbook",
        description: "Develop a step-by-step crisis communication response plan for a simulated corporate data leak.",
        deliverable: "Comprehensive crisis manual, press briefing templates, and Q&A guides"
      }
    ],
    relevantOpportunities: [
      "UNICEF Global Strategic Communications Fellowship",
      "Rhodes Scholarship for Media & Public Policy"
    ],
    peopleToLearnFrom: [
      { name: "Richard Edelman", title: "CEO", organization: "Edelman", note: "Global leader in public relations and trust barometer research." },
      { name: "Peggy Noonan", title: "Columnist & Former Presidential Speechwriter", organization: "The Wall Street Journal", note: "Master of political speechwriting and public discourse." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Draft a Press Kit", action: "Create a media kit with press release, executive bio, and Q&A sheet for a product." },
      { stepNumber: 2, title: "Pitch a Local Story", action: "Write a pitch email to a local journalist highlighting a campus innovation." },
      { stepNumber: 3, title: "Manage PR for Student Event", action: "Lead publicity for a major campus symposium or hackathon." }
    ],
    keyMilestones: [
      "Managed crisis communications during high-stakes national media event",
      "Featured client story on front page of New York Times / Wall Street Journal",
      "Chief Communications Officer (CCO) at Fortune 500 company"
    ],
    iconName: "Megaphone"
  },
  {
    id: "data-journalist",
    title: "Data Journalist & Investigative Tech Reporter",
    category: "Journalism",
    growthRate: "+12% Annual",
    salaryRange: "$70k - $140k",
    description: "Investigates corporate opacity, governmental corruption, and algorithmic bias by scraping datasets, analyzing records, and publishing groundbreaking reports.",
    involves: "Filing FOIA public record requests, scraping databases in Python, verifying leaked document caches, and building interactive data news visualizations.",
    whyItMatters: "Holds powerful institutions accountable, uncovers hidden systemic abuses, and informs democratic citizens with verified facts.",
    requiredSkills: [
      "Investigative Reporting & Source Protection (Signal, SecureDrop)",
      "Python Data Scraping & Wrangling (BeautifulSoup, Pandas)",
      "Public Records & FOIA Law Requests",
      "Interactive News Visualization (D3.js, Observable, Flourish)",
      "Journalistic Ethics & Defamation Law Verification"
    ],
    educationalPathways: [
      "B.A. in Journalism, Data Science, Political Science, or English",
      "M.S. in Data Journalism (e.g., Columbia Journalism School)",
      "Newsroom Internships at investigative outlets (ProPublica, NYT, ICIJ)"
    ],
    alternativePathways: [
      "Transition from Data Analyst into freelance investigative reporting",
      "Open-Source Intelligence (OSINT) research networks (Bellingcat)",
      "Independent investigative newsletter publishing"
    ],
    exampleProjects: [
      {
        title: "Municipal Police Budget & Overtime Investigation",
        description: "Scrape 10 years of public payroll records to uncover systemic unverified overtime expenditures.",
        deliverable: "Published news article with interactive D3.js chart breakdown"
      }
    ],
    relevantOpportunities: [
      "OpenAI Data Journalism Fellowship",
      "Rhodes Scholarship for Investigative Journalism"
    ],
    peopleToLearnFrom: [
      { name: "Julia Angwin", title: "Investigative Tech Journalist", organization: "The Markup / Ex-ProPublica", note: "Pioneer in algorithmic accountability journalism." },
      { name: "Eliot Higgins", title: "Founder", organization: "Bellingcat", note: "Pioneer in open-source intelligence (OSINT) investigation." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "File a FOIA Request", action: "Submit an official public records request to a local government agency." },
      { stepNumber: 2, title: "Build a D3.js Graphic", action: "Create an interactive chart for a student news article using Observable." },
      { stepNumber: 3, title: "Join Investigative Reporters & Editors (IRE)", action: "Attend student workshops on data journalism techniques." }
    ],
    keyMilestones: [
      "Pulitzer Prize or George Polk Award for Investigative Reporting",
      "Broke major international news story leading to congressional reform",
      "Executive Editor or Managing Director at premier investigative newsroom"
    ],
    iconName: "Newspaper"
  },
  {
    id: "public-policy-director",
    title: "Public Policy Director & Governance Specialist",
    category: "Public Policy",
    growthRate: "+15% Annual",
    salaryRange: "$100k - $210k",
    description: "Evaluates legislative proposals, regulatory frameworks, and government programs to solve housing shortages, healthcare access, and economic inequality.",
    involves: "Drafting regulatory policy papers, testifying before legislative committees, conducting cost-benefit analyses, and negotiating multi-agency programs.",
    whyItMatters: "Translates research insights into actionable laws and public infrastructure that protect citizens and promote shared prosperity.",
    requiredSkills: [
      "Cost-Benefit Analysis & Regulatory Impact Assessment",
      "Policy Drafting & Legislative Writing",
      "Stakeholder Advocacy & Coalition Negotiation",
      "Quantitative Program Evaluation",
      "Administrative Law & Constitutional Guardrails"
    ],
    educationalPathways: [
      "B.A. or B.S. in Public Policy, Economics, or Political Science",
      "M.P.P. (Master of Public Policy) or M.P.A. (Master of Public Administration)",
      "Presidential Management Fellows (PMF) Program"
    ],
    alternativePathways: [
      "Non-profit policy director and community advocate roles",
      "Government agency research analyst career tracks",
      "Think tank policy research fellow positions"
    ],
    exampleProjects: [
      {
        title: "State Housing Affordability Policy Reform",
        description: "Draft a policy package evaluating zoning deregulation effects on middle-income rental prices.",
        deliverable: "Comprehensive regulatory impact report and model bill draft"
      }
    ],
    relevantOpportunities: [
      "Rhodes Scholarship in Public Policy at Oxford",
      "UNICEF Global Public Policy Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Robert Reich", title: "Professor & Author", organization: "UC Berkeley / Ex-Labor Secretary", note: "Renowned public policy expert and commentator." },
      { name: "Samantha Power", title: "Administrator", organization: "USAID / Ex-UN Ambassador", note: "Leader in foreign policy, human rights, and development." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Write a Policy Memo", action: "Draft a 3-page policy brief recommending solutions for local water infrastructure." },
      { stepNumber: 2, title: "Perform Cost-Benefit Analysis", action: "Calculate net present value for a municipal solar investment project." },
      { stepNumber: 3, title: "Apply for PMF Fellowship", action: "Prepare application for federal public policy leadership tracks." }
    ],
    keyMilestones: [
      "Authored landmark policy framework enacted by national government",
      "Cabinet Secretary or Director of Government Management Office",
      "President of leading international public policy institution"
    ],
    iconName: "FileText"
  },
  {
    id: "diplomatic-advisor",
    title: "Diplomatic Advisor & Global Security Specialist",
    category: "International Relations",
    growthRate: "+12% Annual",
    salaryRange: "$95k - $190k",
    description: "Navigates foreign relations, international treaty negotiations, arms control, and cross-border humanitarian missions across global embassies.",
    involves: "Drafting diplomatic cables, negotiating bilateral trade agreements, monitoring international conflict zones, and representing governments at the United Nations.",
    whyItMatters: "Prevents international warfare, coordinates global climate and trade treaties, and protects human rights globally.",
    requiredSkills: [
      "Diplomatic Protocol & Bilateral Negotiation",
      "Foreign Language Fluency (UN Languages)",
      "Geopolitical Security Analysis",
      "International Law & Treaty Enforcement",
      "Cross-Cultural Mediation & Crisis Resolution"
    ],
    educationalPathways: [
      "B.A. in International Relations, Foreign Service, or Global Studies",
      "M.S. in Foreign Service (MSFS) or M.A. in International Security",
      "Foreign Service Officer Examination (FSOE) Diplomatic Track"
    ],
    alternativePathways: [
      "International NGO program director (Red Cross, Doctors Without Borders)",
      "United Nations Young Professionals Programme (YPP)",
      "Geopolitical risk analyst in global consulting firms"
    ],
    exampleProjects: [
      {
        title: "Cross-Border Water Rights Negotiation Simulation",
        description: "Draft a bilateral treaty framework resolving dam usage disputes along an international river system.",
        deliverable: "Model international treaty agreement and diplomatic briefing dossier"
      }
    ],
    relevantOpportunities: [
      "Rhodes Scholarship for International Relations",
      "UNICEF Global Security & Peacebuilding Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Ambassador William J. Burns", title: "Director", organization: "CIA / Former Deputy Secretary of State", note: "Veteran career diplomat and author of 'The Back Channel'." },
      { name: "Dr. Anne-Marie Slaughter", title: "CEO", organization: "New America / Ex-State Dept Director", note: "Expert on foreign policy and international relations." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Pass Foreign Service Practice Test", action: "Evaluate knowledge of world history, US government, and situational judgment." },
      { stepNumber: 2, title: "Participate in Model UN", action: "Represent a delegation in security council treaty debates." },
      { stepNumber: 3, title: "Learn a Critical Language", action: "Achieve professional working proficiency in Arabic, Mandarin, or French." }
    ],
    keyMilestones: [
      "Appointed Ambassador to foreign nation or UN Security Council Representative",
      "Negotiated peace treaty or international climate accords",
      "Director of National Intelligence or Foreign Minister"
    ],
    iconName: "Globe2"
  },
  {
    id: "climate-restoration-analyst",
    title: "Ecosystem Restoration & Biodiversity Specialist",
    category: "Environmental Science",
    growthRate: "+20% Annual",
    salaryRange: "$80k - $155k",
    description: "Restores degraded wetlands, monitors endangered species populations, evaluates soil health, and advises governments on conservation biology.",
    involves: "Conducting field soil bio-assessments, deploying acoustic monitoring arrays in forests, modeling species migration under warming temperatures, and managing parks.",
    whyItMatters: "Halts global extinction events, restores critical natural water filtration systems, and builds natural defenses against storm surges.",
    requiredSkills: [
      "Conservation Biology & Ecology Field Sampling",
      "Environmental Impact Assessment (NEPA Compliance)",
      "GIS & Bio-Acoustic Monitoring Analysis",
      "Soil Chemistry & Wetland Hydrology",
      "Habitat Restoration Design"
    ],
    educationalPathways: [
      "B.S. in Environmental Science, Ecology, or Wildlife Biology",
      "M.S. or Ph.D. in Conservation Biology or Environmental Management",
      "State & National Park Service Field Internships"
    ],
    alternativePathways: [
      "Conservation NGO field officer roles (WWF, Nature Conservancy)",
      "Ecotourism guide and wildlife tracking specialist",
      "Private environmental consulting and site remediation"
    ],
    exampleProjects: [
      {
        title: "Coastal Wetland Mangrove Bio-Restoration Plan",
        description: "Design a 50-hectare mangrove replanting plan evaluating storm surge attenuation and blue carbon storage.",
        deliverable: "Environmental restoration blueprint and ecological monitoring protocol"
      }
    ],
    relevantOpportunities: [
      "XPRIZE Carbon Removal & Biodiversity Student Award",
      "NASA Environmental Remote Sensing Grant"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Jane Goodall", title: "UN Messenger of Peace", organization: "Jane Goodall Institute", note: "Pioneer in primatology and global conservation." },
      { name: "Dr. E.O. Wilson", title: "Legendary Biologist", organization: "Ex-Harvard University", note: "Pioneer of biodiversity and 'Half-Earth' proposal." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Conduct BioBlitz Field Audit", action: "Catalog 100 species in a local park using iNaturalist." },
      { stepNumber: 2, title: "Write an Environmental Impact Statement", action: "Analyze ecological impacts of a proposed local highway expansion." },
      { stepNumber: 3, title: "Apply for Nature Conservancy Internship", action: "Secure a summer field research fellowship." }
    ],
    keyMilestones: [
      "Led successful rewilding campaign establishing national wildlife refuge",
      "Authored regional biodiversity protection legislation",
      "Director of Environmental Protection Agency or Global Conservation Body"
    ],
    iconName: "Trees"
  },
  {
    id: "agritech-specialist",
    title: "Precision Agritech & Sustainable Food Systems Lead",
    category: "Agriculture",
    growthRate: "+22% Annual",
    salaryRange: "$85k - $160k",
    description: "Applies drone imagery, vertical farming, automated irrigation, and soil sensor mesh networks to maximize crop yield while minimizing water and chemical usage.",
    involves: "Deploying IoT soil moisture probes, analyzing multispectral crop drone maps, designing hydroponic nutrient formulas, and engineering drought-resistant crops.",
    whyItMatters: "Feeds a growing global population of 9+ billion people without expanding deforestation or depleting freshwater aquifers.",
    requiredSkills: [
      "Precision Agriculture IoT & Sensor Mesh Networks",
      "Drones & Multispectral Vegetation Analysis (NDVI)",
      "Hydroponic, Aeroponic & Vertical Farming Design",
      "Soil Microbiome & Regenerative Agriculture",
      "Agribusiness Supply Chain Management"
    ],
    educationalPathways: [
      "B.S. in Agricultural Science, Biological Systems Engineering, or Agronomy",
      "M.S. in Precision Agriculture, Sustainable Food Systems, or Horticulture",
      "University Agricultural Extension Research Programs"
    ],
    alternativePathways: [
      "Agritech startup engineering and vertical farm operations",
      "Farm management and regenerative agriculture certification tracks",
      "Robotic farming equipment technician pathways"
    ],
    exampleProjects: [
      {
        title: "Automated Solar-Powered Drip Irrigation System",
        description: "Build an IoT micro-controller system adjusting water delivery based on real-time soil moisture and weather forecasts.",
        deliverable: "Hardware schematic, sensor code, and 40% water savings data report"
      }
    ],
    relevantOpportunities: [
      "XPRIZE Sustainable Food Systems Award",
      "UNICEF Global Agricultural Innovation Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Norman Borlaug", title: "Father of the Green Revolution", organization: "Nobel Peace Laureate", note: "Saved over 1 billion people from starvation through high-yield agriculture." },
      { name: "Dr. Rattan Lal", title: "World Food Prize Laureate", organization: "Ohio State University", note: "Pioneer in soil carbon sequestration and regenerative agriculture." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Build an IoT Moisture Sensor", action: "Wire an Arduino sensor to a soil pot and log moisture readings over WiFi." },
      { stepNumber: 2, title: "Analyze Drone Farm Imagery", action: "Process multispectral TIFF files in QGIS to identify nitrogen deficiencies." },
      { stepNumber: 3, title: "Visit a Vertical Farm", action: "Tour a commercial urban hydroponic facility and study nutrient loop systems." }
    ],
    keyMilestones: [
      "Scaled precision agritech deployment across 100,000+ farmland acres",
      "Developed indoor farming system producing 10x yield with 95% less water",
      "Minister of Agriculture or Founder of billion-dollar Agritech enterprise"
    ],
    iconName: "Sprout"
  },
  {
    id: "synthetic-biologist",
    title: "Synthetic Biology & Biomanufacturing Lead",
    category: "Biotechnology",
    growthRate: "+32% Annual",
    salaryRange: "$120k - $220k",
    description: "Engineers cellular micro-factories (yeast, bacteria, mammalian cells) to produce clean biofuels, animal-free proteins, bioplastics, and life-saving medicines.",
    involves: "Designing DNA plasmids with Benchling, executing high-throughput electroporation, running bioreactor fermentation tanks, and purifying proteins.",
    whyItMatters: "Replaces petroleum-based manufacturing, slaughterhouses, and chemical synthesis with clean, programmable biological fermentation.",
    requiredSkills: [
      "DNA Assembly & Plasmid Engineering (Gibson, Golden Gate)",
      "Metabolic Pathway Engineering & Flux Analysis",
      "Bioreactor Operation & Scale-Up Fermentation",
      "Flow Cytometry & Protein Purification (FPLC)",
      "Biotechnology Intellectual Property & Bio-Safety (BSL-2)"
    ],
    educationalPathways: [
      "B.S. in Biotechnology, Bioengineering, Molecular Biology, or Chemical Engineering",
      "Ph.D. in Synthetic Biology, Metabolic Engineering, or Systems Biology",
      "iGEM (International Genetically Engineered Machine) Competition Teams"
    ],
    alternativePathways: [
      "Biotech lab technician and cell culture specialist positions",
      "Community bio-foundry / DIYbio open lab research",
      "Bio-informatics software development for genetic design"
    ],
    exampleProjects: [
      {
        title: "Yeast Strain Engineered to Synthesize Spider Silk",
        description: "Transform S. cerevisiae with spider silk fibroin gene circuits to ferment high-strength bio-fibers.",
        deliverable: "Fermentation yield report, protein gel analysis, and tensile strength test"
      }
    ],
    relevantOpportunities: [
      "Thiel Fellowship Grant for Biotech Founders",
      "Google DeepMind Computational Biology Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Dr. Drew Endy", title: "Professor of Bioengineering", organization: "Stanford University", note: "Pioneer in standardizing biological parts and synthetic biology." },
      { name: "Dr. George Church", title: "Genetics Professor", organization: "Harvard Medical School", note: "Pioneer in genome sequencing, synthesis, and de-extinction science." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Design a Plasmid in Benchling", action: "Construct a gfp reporter plasmid with inducible promoter sequences." },
      { stepNumber: 2, title: "Join Campus iGEM Team", action: "Participate in international synthetic biology competition." },
      { stepNumber: 3, title: "Run a 1L Fermentation Batch", action: "Operate a benchtop bioreactor optimizing oxygen transfer rates." }
    ],
    keyMilestones: [
      "Engineered microbial strain producing commercial product at scale (>10g/L)",
      "Co-founded biomanufacturing venture raising $50M+ Series A funding",
      "Chief Scientific Officer (CSO) at major biotechnology firm"
    ],
    iconName: "Microscope"
  },
  {
    id: "tech-founder",
    title: "Venture Builder & Deep Tech Founder",
    category: "Entrepreneurship",
    growthRate: "+35% Annual",
    salaryRange: "Founder Equity / $100k - $300k+",
    description: "Identifies major market inefficiencies, builds interdisciplinary founding teams, raises capital, and scales disruptive technological ventures from scratch.",
    involves: "Pitching venture capitalists, hiring founding engineers, conducting rapid customer validation, negotiating term sheets, and driving company strategy.",
    whyItMatters: "Turns scientific research into real-world products, creates thousands of high-wage jobs, and drives economic transformation.",
    requiredSkills: [
      "Product-Market Fit Validation & Customer Discovery",
      "Venture Capital Fundraising & Cap Table Economics",
      "Executional Velocity & Rapid Prototyping",
      "Talent Acquisition & Company Culture Creation",
      "Go-To-Market & Business Model Monetization"
    ],
    educationalPathways: [
      "B.S. in Computer Science, Engineering, Business, or any discipline",
      "University Incubator & Accelerator Programs (e.g. Stanford StartX, MIT 100K)",
      "Top Global Accelerators (Y Combinator, Techstars)"
    ],
    alternativePathways: [
      "Early employee (Employee #1-10) at high-growth venture-backed startups",
      "Venture studio founder-in-residence programs",
      "Self-funded bootstrap founder path with immediate cash-flow focus"
    ],
    exampleProjects: [
      {
        title: "0-to-1 Deep Tech Startup Pitch Deck",
        description: "Draft an 10-slide YC-style pitch deck, Financial model, and working MVP for an AI devtool.",
        deliverable: "Live working product MVP, investor deck, and 50 LOI user waitlist"
      }
    ],
    relevantOpportunities: [
      "Thiel Fellowship $100k Non-Dilutive Grant",
      "QuantConnect Venture Accelerator Grant",
      "OpenAI Student Startup Hackathon"
    ],
    peopleToLearnFrom: [
      { name: "Sam Altman", title: "CEO", organization: "OpenAI / Ex-Y Combinator", note: "Thought leader on startup scaling and frontier tech execution." },
      { name: "Paul Graham", title: "Co-Founder", organization: "Y Combinator", note: "Author of classic essays on startup strategy and founder mindset." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Talk to 20 Potential Customers", action: "Conduct structured interviews discovering pain points without selling." },
      { stepNumber: 2, title: "Ship a 48-Hour MVP", action: "Build a minimal working product prototype and launch on Product Hunt." },
      { stepNumber: 3, title: "Apply to Thiel Fellowship / YC", action: "Submit founder application for accelerator seed funding." }
    ],
    keyMilestones: [
      "Raised seed funding round from premier venture capital firms",
      "Scaled company to $1,000,000+ Annual Recurrent Revenue (ARR)",
      "Led company through successful IPO or acquisition exit"
    ],
    iconName: "Rocket"
  },
  {
    id: "mechatronics-technician",
    title: "Precision Mechatronics & Clean Energy Specialist",
    category: "Vocational and Skilled Careers",
    growthRate: "+24% Annual",
    salaryRange: "$75k - $140k",
    description: "Installs, diagnoses, and maintains advanced industrial automation systems, robotics lines, wind turbine generators, and battery storage microgrids.",
    involves: "Wiring Programmable Logic Controllers (PLCs), calibrating industrial arm sensors, troubleshooting hydraulic systems, and maintaining solar inverter arrays.",
    whyItMatters: "Keeps clean energy grids operational, maintains high-tech manufacturing, and powers modern physical infrastructure.",
    requiredSkills: [
      "Programmable Logic Controllers (PLC - Siemens, Allen-Bradley)",
      "Industrial Electrical Circuits & High-Voltage Safety (NFPA 70E)",
      "Hydraulic & Pneumatic Actuator Diagnostics",
      "Clean Energy Storage & Solar Inverter Systems",
      "Precision Mechanical Alignment & Calibration"
    ],
    educationalPathways: [
      "A.A.S. (Associate of Applied Science) in Mechatronics or Electrical Technology",
      "Certified Automation Professional (CAP) & Siemens Mechatronic Certifications",
      "Registered Apprenticeship Programs (IBEW / Department of Labor)"
    ],
    alternativePathways: [
      "Military technical specialist transition (Navy Nuke, Avionics)",
      "Factory technician fast-track apprenticeship programs",
      "Specialized clean energy installer certification bootcamps"
    ],
    exampleProjects: [
      {
        title: "Automated Sorting Conveyor PLC Loop",
        description: "Program an Allen-Bradley PLC with optic sensors to sort metallic components into target bins.",
        deliverable: "Ladder logic code diagram, wiring schematic, and live test run video"
      }
    ],
    relevantOpportunities: [
      "XPRIZE Clean Energy Technician Student Grant",
      "UNICEF Vocational Skilled Trades Fellowship"
    ],
    peopleToLearnFrom: [
      { name: "Mike Rowe", title: "Founder", organization: "mikeroweWORKS Foundation", note: "Advocate for skilled trades and vocational education." },
      { name: "Dr. Eli Whitney", title: "Industrial Pioneer", organization: "Historical", note: "Pioneer of interchangeable parts and manufacturing." }
    ],
    suggestedNextSteps: [
      { stepNumber: 1, title: "Learn PLC Ladder Logic", action: "Simulate a 3-stage conveyor belt program using LogixPro." },
      { stepNumber: 2, title: "Obtain OSHA 10/30 Card", action: "Complete industrial workplace safety certification." },
      { stepNumber: 3, title: "Enroll in Union Apprenticeship", action: "Apply to a local electrical or mechatronics apprenticeship program." }
    ],
    keyMilestones: [
      "Journeyman / Master Technician Certification",
      "Lead Commissioning Specialist for 100MW Solar / Battery Energy Facility",
      "Owner of high-tech industrial automation services firm"
    ],
    iconName: "Wrench"
  }
];
