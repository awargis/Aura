import { MapOpportunityItem, MapLocationHub, MapCategory } from '../types';

export const MAP_CATEGORIES_CONFIG: {
  id: MapCategory;
  label: string;
  emoji: string;
  iconName: string;
  colorClass: string;
  badgeBg: string;
  borderClass: string;
}[] = [
  { id: 'Universities', label: 'Universities', emoji: '🎓', iconName: 'GraduationCap', colorClass: 'text-indigo-400', badgeBg: 'bg-indigo-500/15 text-indigo-300', borderClass: 'border-indigo-500/30' },
  { id: 'Research', label: 'Research', emoji: '🔬', iconName: 'FlaskConical', colorClass: 'text-cyan-400', badgeBg: 'bg-cyan-500/15 text-cyan-300', borderClass: 'border-cyan-500/30' },
  { id: 'Startups', label: 'Startups', emoji: '🚀', iconName: 'Rocket', colorClass: 'text-amber-400', badgeBg: 'bg-amber-500/15 text-amber-300', borderClass: 'border-amber-500/30' },
  { id: 'Competitions', label: 'Competitions', emoji: '🏆', iconName: 'Trophy', colorClass: 'text-rose-400', badgeBg: 'bg-rose-500/15 text-rose-300', borderClass: 'border-rose-500/30' },
  { id: 'Internships', label: 'Internships', emoji: '💼', iconName: 'Briefcase', colorClass: 'text-blue-400', badgeBg: 'bg-blue-500/15 text-blue-300', borderClass: 'border-blue-500/30' },
  { id: 'Social Impact', label: 'Social Impact', emoji: '🌱', iconName: 'HeartHandshake', colorClass: 'text-emerald-400', badgeBg: 'bg-emerald-500/15 text-emerald-300', borderClass: 'border-emerald-500/30' },
  { id: 'Scholarships', label: 'Scholarships', emoji: '💰', iconName: 'DollarSign', colorClass: 'text-purple-400', badgeBg: 'bg-purple-500/15 text-purple-300', borderClass: 'border-purple-500/30' },
];

export const MAP_LOCATIONS: MapLocationHub[] = [
  {
    id: 'loc-sf',
    name: 'San Francisco & Silicon Valley',
    country: 'United States',
    region: 'North America',
    coordinates: { x: 19, y: 38, lat: 37.77, lng: -122.41 },
    description: 'The global birthplace of AI foundation models, frontier venture capital, and rapid startup acceleration.',
    opportunitiesCount: 4
  },
  {
    id: 'loc-boston',
    name: 'Boston & Cambridge Hub (MIT & Harvard)',
    country: 'United States',
    region: 'North America',
    coordinates: { x: 29, y: 34, lat: 42.36, lng: -71.05 },
    description: 'World capital of biotech, quantum information science, and academic research labs.',
    opportunitiesCount: 4
  },
  {
    id: 'loc-london',
    name: 'London & Oxford Tech Triangle',
    country: 'United Kingdom',
    region: 'Europe',
    coordinates: { x: 48, y: 28, lat: 51.50, lng: -0.12 },
    description: 'Premier European deep-tech center housing DeepMind, Oxford Clarendon, and global fellowship trusts.',
    opportunitiesCount: 5
  },
  {
    id: 'loc-geneva',
    name: 'Zurich & Geneva (CERN & ETH)',
    country: 'Switzerland',
    region: 'Europe',
    coordinates: { x: 52, y: 30, lat: 46.20, lng: 6.14 },
    description: 'High-energy physics at CERN and world-class robotics and quantum computing at ETH Zurich.',
    opportunitiesCount: 3
  },
  {
    id: 'loc-toronto',
    name: 'Toronto & Montreal Vector AI Hub',
    country: 'Canada',
    region: 'North America',
    coordinates: { x: 27, y: 32, lat: 43.65, lng: -79.38 },
    description: 'Pioneering machine learning and deep learning research institutes (Vector Institute & Mila).',
    opportunitiesCount: 2
  },
  {
    id: 'loc-singapore',
    name: 'Singapore Innovation & NUS Hub',
    country: 'Singapore',
    region: 'Asia-Pacific',
    coordinates: { x: 78, y: 60, lat: 1.35, lng: 103.81 },
    description: 'Southeast Asia gateway for deep-tech innovation, university research grants, and smart nation AI.',
    opportunitiesCount: 3
  },
  {
    id: 'loc-tokyo',
    name: 'Tokyo & Kyoto AI/Robotics Labs',
    country: 'Japan',
    region: 'Asia-Pacific',
    coordinates: { x: 88, y: 38, lat: 35.67, lng: 139.65 },
    description: 'Advanced robotics, material science AI, and Japanese government research scholarships (MEXT).',
    opportunitiesCount: 2
  },
  {
    id: 'loc-bangalore',
    name: 'Bangalore DeepTech & IIT Hub',
    country: 'India',
    region: 'Asia-Pacific',
    coordinates: { x: 71, y: 52, lat: 12.97, lng: 77.59 },
    description: 'India tech epicenter for software engineering excellence, national research fellowships, and startups.',
    opportunitiesCount: 3
  },
  {
    id: 'loc-sydney',
    name: 'Sydney & Melbourne Quantum Hub',
    country: 'Australia',
    region: 'Asia-Pacific',
    coordinates: { x: 91, y: 82, lat: -33.86, lng: 151.20 },
    description: 'CSIRO quantum hardware research, spatial ecology AI, and Pacific scholar grants.',
    opportunitiesCount: 2
  },
  {
    id: 'loc-nairobi',
    name: 'Nairobi Silicon Savannah',
    country: 'Kenya',
    region: 'Africa',
    coordinates: { x: 58, y: 62, lat: -1.29, lng: 36.82 },
    description: 'East Africa tech capital leading climate tech, fintech innovation, and youth social impact fellowships.',
    opportunitiesCount: 2
  },
  {
    id: 'loc-saopaulo',
    name: 'São Paulo Tech Venture Hub',
    country: 'Brazil',
    region: 'Latin America',
    coordinates: { x: 35, y: 72, lat: -23.55, lng: -46.63 },
    description: 'Latin America premier innovation accelerator and social impact technology initiatives.',
    opportunitiesCount: 2
  },
  {
    id: 'loc-remote',
    name: 'Global Remote & Virtual Hub',
    country: 'Worldwide',
    region: 'Global Remote',
    coordinates: { x: 50, y: 15, lat: 0, lng: 0 },
    description: 'Decentralized hackathons, open-source micro-grants, and remote student fellowships accessible anywhere.',
    opportunitiesCount: 4
  }
];

export const DEMO_MAP_OPPORTUNITIES: MapOpportunityItem[] = [
  // UNIVERSITIES
  {
    id: 'map-opp-1',
    title: 'Stanford Graduate AI Specialization Early Admissions',
    category: 'Universities',
    categoryEmoji: '🎓',
    organization: 'Stanford University School of Engineering',
    locationName: 'San Francisco & Silicon Valley',
    country: 'United States',
    coordinates: { x: 19, y: 38, lat: 37.77, lng: -122.41 },
    fundingOrPrize: 'Teaching Assistantships & Full Tuition Waiver Available',
    deadline: 'Aug 28, 2026',
    eligibility: 'Enrolled STEM undergraduates or graduating seniors with GPA >= 3.5.',
    description: 'Accelerated graduate path focusing on multi-modal foundational AI architectures, computer vision, and autonomous agent systems.',
    requirements: [
      'Official academic transcript with strong math/CS core',
      'Statement of Purpose detailing AI research trajectory',
      '2 letters of academic recommendation'
    ],
    applyUrl: 'https://cs.stanford.edu/admissions/grad',
    isVerifiedDemoData: true,
    tags: ['Stanford', 'MS CS', 'AI Systems', 'Graduate']
  },
  {
    id: 'map-opp-2',
    title: 'MIT Media Lab Undergraduate Research Fellowship',
    category: 'Universities',
    categoryEmoji: '🎓',
    organization: 'Massachusetts Institute of Technology (MIT)',
    locationName: 'Boston & Cambridge Hub (MIT & Harvard)',
    country: 'United States',
    coordinates: { x: 29, y: 34, lat: 42.36, lng: -71.05 },
    fundingOrPrize: '$8,500 Term Stipend + On-Campus Housing Grant',
    deadline: 'Sept 15, 2026',
    eligibility: 'Global university undergraduates in CS, Design, Physics, or Synthetic Biology.',
    description: 'Conduct interdisciplinary research at the intersection of human-computer interaction, neuro-engineering, and generative AI.',
    requirements: [
      'Portfolio of interactive projects or published preprints',
      'Brief 300-word proposal for Media Lab research group',
      'Demonstrated coding/prototyping mastery'
    ],
    applyUrl: 'https://media.mit.edu/fellowships',
    isVerifiedDemoData: true,
    tags: ['MIT', 'Media Lab', 'Interdisciplinary', 'Research']
  },
  {
    id: 'map-opp-3',
    title: 'NUS School of Computing Global Doctoral Fellowship',
    category: 'Universities',
    categoryEmoji: '🎓',
    organization: 'National University of Singapore (NUS)',
    locationName: 'Singapore Innovation & NUS Hub',
    country: 'Singapore',
    coordinates: { x: 78, y: 60, lat: 1.35, lng: 103.81 },
    fundingOrPrize: 'Full Tuition Waiver + S$3,200 Monthly Stipend + Conference Travel Fund',
    deadline: 'Oct 01, 2026',
    eligibility: 'High-performing Bachelor or Master graduates in Computer Science or Data Science.',
    description: 'Full 4-year PhD fellowship in trustworthy AI, cloud security, and high-performance parallel computing in Asia tech hub.',
    requirements: [
      'First-class honors or equivalent academic record',
      'GRE / TOEFL score if applicable',
      'Research statement in distributed AI systems'
    ],
    applyUrl: 'https://comp.nus.edu.sg/pg/phd/',
    isVerifiedDemoData: true,
    tags: ['NUS', 'PhD Fellowship', 'Singapore', 'Full Funding']
  },

  // RESEARCH
  {
    id: 'map-opp-4',
    title: 'CERN Quantum & High Energy Physics Student Fellowship',
    category: 'Research',
    categoryEmoji: '🔬',
    organization: 'CERN OpenLab',
    locationName: 'Zurich & Geneva (CERN & ETH)',
    country: 'Switzerland',
    coordinates: { x: 52, y: 30, lat: 46.20, lng: 6.14 },
    fundingOrPrize: '3,450 CHF Monthly Allowance + Travel Coverage + Housing',
    deadline: 'Jan 31, 2027',
    eligibility: 'Undergraduate and Master students in physics, mathematics, or computer science.',
    description: 'Spend 9-12 weeks at CERN Geneva developing quantum algorithms for LHC particle collision detector data analysis.',
    requirements: [
      'Enrolled university student with 3+ semesters completed',
      'Proficiency in Python/C++ and linear algebra',
      'AURA Passport Verified Research Badge'
    ],
    applyUrl: 'https://openlab.cern/fellowships',
    isVerifiedDemoData: true,
    tags: ['CERN', 'Quantum Physics', 'Geneva', 'Fellowship']
  },
  {
    id: 'map-opp-5',
    title: 'DeepMind London AI Residency & Research Scientist Track',
    category: 'Research',
    categoryEmoji: '🔬',
    organization: 'Google DeepMind London',
    locationName: 'London & Oxford Tech Triangle',
    country: 'United Kingdom',
    coordinates: { x: 48, y: 28, lat: 51.50, lng: -0.12 },
    fundingOrPrize: '£65,000 Annual Salary + Relocation + Health Benefits',
    deadline: 'Nov 15, 2026',
    eligibility: 'Graduating STEM students or early-career researchers looking to push frontiers in deep reinforcement learning.',
    description: '12-month full-time research residency working directly alongside senior scientists on foundational AI models, RL, and AlphaFold applications.',
    requirements: [
      'Strong PyTorch/JAX implementation skills',
      'Deep understanding of probability and optimization',
      'Code samples or ArXiv preprints'
    ],
    applyUrl: 'https://deepmind.google/careers/residency',
    isVerifiedDemoData: true,
    tags: ['DeepMind', 'London', 'AI Residency', 'PyTorch']
  },
  {
    id: 'map-opp-6',
    title: 'Vector Institute AI Postgraduate Research Grant',
    category: 'Research',
    categoryEmoji: '🔬',
    organization: 'Vector Institute for Artificial Intelligence',
    locationName: 'Toronto & Montreal Vector AI Hub',
    country: 'Canada',
    coordinates: { x: 27, y: 32, lat: 43.65, lng: -79.38 },
    fundingOrPrize: '$50,000 CAD Research Grant + Vector Supercomputing Cluster Access',
    deadline: 'Aug 15, 2026',
    eligibility: 'Students admitted to Ontario university AI graduate programs.',
    description: 'Collaborate with world-renowned AI researchers on generative AI, computer vision, and healthcare ML models.',
    requirements: [
      'Enrollment in accredited Canadian graduate program',
      'Endorsement from Vector Faculty Affiliate',
      'Project proposal in trustworthy machine learning'
    ],
    applyUrl: 'https://vectorinstitute.ai/research-grants',
    isVerifiedDemoData: true,
    tags: ['Vector Institute', 'Toronto', 'AI Research', 'Canada']
  },

  // STARTUPS
  {
    id: 'map-opp-7',
    title: 'Y Combinator AI Founder Residency & $500k Uncapped Investment',
    category: 'Startups',
    categoryEmoji: '🚀',
    organization: 'Y Combinator',
    locationName: 'San Francisco & Silicon Valley',
    country: 'United States',
    coordinates: { x: 19, y: 38, lat: 37.77, lng: -122.41 },
    fundingOrPrize: '$500,000 Investment + 3-Month Batch Acceleration in SF',
    deadline: 'Oct 10, 2026',
    eligibility: 'Technical student co-founders building disruptive software or hardware AI products.',
    description: 'The world premier startup accelerator program in San Francisco providing 1:1 partner office hours, pitch coaching, and investor demo day.',
    requirements: [
      'Functioning software MVP or prototype',
      'Technical co-founder team with strong execution velocity',
      '10-minute video submission & application form'
    ],
    applyUrl: 'https://ycombinator.com/apply',
    isVerifiedDemoData: true,
    tags: ['Y Combinator', 'Silicon Valley', 'Startup', '$500k Investment']
  },
  {
    id: 'map-opp-8',
    title: 'Entrepreneur First London Deep-Tech Founder Batch',
    category: 'Startups',
    categoryEmoji: '🚀',
    organization: 'Entrepreneur First (EF)',
    locationName: 'London & Oxford Tech Triangle',
    country: 'United Kingdom',
    coordinates: { x: 48, y: 28, lat: 51.50, lng: -0.12 },
    fundingOrPrize: '£2,000 Monthly Stipend + Up to £100k Pre-Seed Investment',
    deadline: 'Sept 01, 2026',
    eligibility: 'Outlier STEM graduates, PhDs, and engineers without a co-founder or company idea yet.',
    description: 'Find a co-founder before you even have a company idea. EF pairs exceptional technical individuals to build venture-backed startups in London.',
    requirements: [
      'Exceptional technical edge (PhD, Olympiad, or core developer)',
      'High ambition to build a venture-scale technology business',
      'Full-time commitment during 3-month cohort'
    ],
    applyUrl: 'https://joinef.com/london-batch',
    isVerifiedDemoData: true,
    tags: ['Entrepreneur First', 'London', 'Co-Founder Search', 'Pre-Seed']
  },
  {
    id: 'map-opp-9',
    title: 'Silicon Savannah AgriTech & Climate Startup Seed Fund',
    category: 'Startups',
    categoryEmoji: '🚀',
    organization: 'Nairobi Tech Hub & AURA Ventures',
    locationName: 'Nairobi Silicon Savannah',
    country: 'Kenya',
    coordinates: { x: 58, y: 62, lat: -1.29, lng: 36.82 },
    fundingOrPrize: '$35,000 Seed Grant + Local Pilot Mentorship & Farm Network',
    deadline: 'Nov 01, 2026',
    eligibility: 'African university students and young entrepreneurs leveraging satellite AI or IoT for agriculture.',
    description: 'Accelerate tech solutions for climate resilience, smallholder farm yield optimization, and clean energy in East Africa.',
    requirements: [
      'Early prototype deployed or tested in field',
      'Student team based in Africa',
      'Measurable social and environmental impact metrics'
    ],
    applyUrl: 'https://nairobitch.org/climate-grant',
    isVerifiedDemoData: true,
    tags: ['Nairobi', 'Climate Tech', 'Startup Grant', 'Africa']
  },

  // COMPETITIONS
  {
    id: 'map-opp-10',
    title: 'QuantConnect Global Algorithmic Trading Cup 2026',
    category: 'Competitions',
    categoryEmoji: '🏆',
    organization: 'QuantConnect & Citadel Securities',
    locationName: 'Global Remote & Virtual Hub',
    country: 'Worldwide',
    coordinates: { x: 50, y: 15, lat: 0, lng: 0 },
    fundingOrPrize: '$100,000 Cash Prize Pool + Wall Street Quant Interview Invites',
    deadline: 'Aug 20, 2026',
    eligibility: 'Global university students proficient in Python, C#, or quantitative math.',
    description: 'Design, backtest, and submit automated algorithmic trading models on live market data feeds in a 4-week online trading competition.',
    requirements: [
      'Verified student QuantConnect account',
      'Python backtest code with Sharpe Ratio > 1.5 and max drawdown < 15%',
      'Documentation report explaining strategy alpha thesis'
    ],
    applyUrl: 'https://quantconnect.com/cup-2026',
    isVerifiedDemoData: true,
    tags: ['Quant', 'Algorithmic Trading', 'Global Remote', '$100k Prize']
  },
  {
    id: 'map-opp-11',
    title: 'ETH Global Zurich Web3 & AI Hackathon',
    category: 'Competitions',
    categoryEmoji: '🏆',
    organization: 'ETH Global & ETH Zurich',
    locationName: 'Zurich & Geneva (CERN & ETH)',
    country: 'Switzerland',
    coordinates: { x: 52, y: 30, lat: 46.20, lng: 6.14 },
    fundingOrPrize: '$150,000 Bounty Prize Pool + Travel Grants Available',
    deadline: 'Oct 24, 2026',
    eligibility: 'Student developers, designers, and researchers building decentralized AI & zero-knowledge crypto systems.',
    description: '36-hour intensive hackathon at ETH Zurich building autonomous agent marketplaces, zero-knowledge proofs, and smart contracts.',
    requirements: [
      'GitHub account with recent code commits',
      'Team of 1 to 5 hackers',
      'Live working prototype demo at end of weekend'
    ],
    applyUrl: 'https://ethglobal.com/events/zurich2026',
    isVerifiedDemoData: true,
    tags: ['ETH Zurich', 'Hackathon', 'Zero-Knowledge', '$150k Bounties']
  },
  {
    id: 'map-opp-12',
    title: 'NASA Space Apps Challenge Satellite AI Open Payload',
    category: 'Competitions',
    categoryEmoji: '🏆',
    organization: 'NASA Goddard & European Space Agency',
    locationName: 'Global Remote & Virtual Hub',
    country: 'Worldwide',
    coordinates: { x: 50, y: 15, lat: 0, lng: 0 },
    fundingOrPrize: 'NASA Rocket Launch Invitation + $20,000 Supercomputing Grant',
    deadline: 'Sept 10, 2026',
    eligibility: 'Open to student teams globally. High school and university categories.',
    description: 'Build open-source machine learning models to detect climate anomalies, wildfire risks, or oceanic shifts using NASA Landsat satellite imagery.',
    requirements: [
      'Open-source GitHub repository',
      '2-minute video presentation',
      'Data pipeline leveraging NASA Open Data APIs'
    ],
    applyUrl: 'https://spaceapps.nasa.gov/challenge',
    isVerifiedDemoData: true,
    tags: ['NASA', 'Space Tech', 'Satellite AI', 'Open Source']
  },

  // INTERNSHIPS
  {
    id: 'map-opp-13',
    title: 'OpenAI Frontier Model Systems Engineering Intern',
    category: 'Internships',
    categoryEmoji: '💼',
    organization: 'OpenAI',
    locationName: 'San Francisco & Silicon Valley',
    country: 'United States',
    coordinates: { x: 19, y: 38, lat: 37.77, lng: -122.41 },
    fundingOrPrize: '$65 / Hour Salary ($11,200/Mo) + Corporate Housing in SF',
    deadline: 'Sept 30, 2026',
    eligibility: 'Enrolled CS, EE, or Applied Math students graduating in 2027 or 2028.',
    description: 'Work directly inside OpenAI San Francisco headquarters building distributed training kernels, inference acceleration, and model evaluation suites.',
    requirements: [
      'Proficiency in C++, Rust, or PyTorch',
      'Understanding of GPU memory hierarchies and distributed systems',
      'Strong algorithmic problem solving skills'
    ],
    applyUrl: 'https://openai.com/careers/internships',
    isVerifiedDemoData: true,
    tags: ['OpenAI', 'San Francisco', 'Internship', 'Distributed Systems']
  },
  {
    id: 'map-opp-14',
    title: 'Google Brain AI Research Intern (Asia-Pacific)',
    category: 'Internships',
    categoryEmoji: '💼',
    organization: 'Google Research Asia',
    locationName: 'Bangalore DeepTech & IIT Hub',
    country: 'India',
    coordinates: { x: 71, y: 52, lat: 12.97, lng: 77.59 },
    fundingOrPrize: '₹120,000 Monthly Stipend + Relocation & Meal Allowance',
    deadline: 'Aug 30, 2026',
    eligibility: 'Undergraduate and Master students studying in Asia-Pacific universities.',
    description: '12-week summer research internship at Google Bangalore focus area: multi-lingual speech processing, computer vision, and lightweight edge ML.',
    requirements: [
      'Enrolled in CS or EE degree program',
      'Demonstrated experience with TensorFlow / JAX / PyTorch',
      'Publication record or strong GitHub project history'
    ],
    applyUrl: 'https://careers.google.com/internships',
    isVerifiedDemoData: true,
    tags: ['Google Research', 'Bangalore', 'AI Intern', 'Speech AI']
  },

  // SOCIAL IMPACT
  {
    id: 'map-opp-15',
    title: 'UNICEF Digital Inclusion STEM Youth Volunteer Corps',
    category: 'Social Impact',
    categoryEmoji: '🌱',
    organization: 'UNICEF Innovation & AURA Foundation',
    locationName: 'Global Remote & Virtual Hub',
    country: 'Worldwide',
    coordinates: { x: 50, y: 15, lat: 0, lng: 0 },
    fundingOrPrize: 'UNICEF Official Certificate + $1,500 Micro-Grant for Local Mentorship',
    deadline: 'Dec 31, 2026',
    eligibility: 'University students passionate about closing the digital divide in rural communities.',
    description: 'Dedicate 2 hours per week to mentor high school students in low-resource schools, teaching Python fundamentals and digital literacy.',
    requirements: [
      'Commitment of 2 hours/week for 3 months',
      'Completion of UNICEF Safeguarding & Mentorship Training',
      'AURA Passport Community Endorsement'
    ],
    applyUrl: 'https://unicef.org/innovation/volunteers',
    isVerifiedDemoData: true,
    tags: ['UNICEF', 'Social Impact', 'Mentorship', 'Global Remote']
  },
  {
    id: 'map-opp-16',
    title: 'Latin America STEM Equity Tech Initiative',
    category: 'Social Impact',
    categoryEmoji: '🌱',
    organization: 'São Paulo Tech Alliance & UNESCO',
    locationName: 'São Paulo Tech Venture Hub',
    country: 'Brazil',
    coordinates: { x: 35, y: 72, lat: -23.55, lng: -46.63 },
    fundingOrPrize: '$5,000 Project Support Grant + 1:1 Executive Mentorship',
    deadline: 'Oct 15, 2026',
    eligibility: 'Undergraduate students residing in Latin America organizing open science or coding bootcamps.',
    description: 'Empower underrepresented youth across Brazil and South America through open technology workshops and computational thinking projects.',
    requirements: [
      'Community outreach action plan',
      'Student group leadership history',
      'Language fluency in Portuguese or Spanish'
    ],
    applyUrl: 'https://unesco.org/stem-latam',
    isVerifiedDemoData: true,
    tags: ['São Paulo', 'Brazil', 'UNESCO', 'Social Impact']
  },

  // SCHOLARSHIPS
  {
    id: 'map-opp-17',
    title: 'Oxford Clarendon Full Post-Graduate Scholarship',
    category: 'Scholarships',
    categoryEmoji: '💰',
    organization: 'University of Oxford',
    locationName: 'London & Oxford Tech Triangle',
    country: 'United Kingdom',
    coordinates: { x: 48, y: 28, lat: 51.50, lng: -0.12 },
    fundingOrPrize: '100% Full Course Fees + £18,622 Annual Tax-Free Living Stipend',
    deadline: 'Jan 10, 2027',
    eligibility: 'All graduate applicants to Oxford University regardless of nationality.',
    description: 'Oxford premier graduate scholarship awarded purely on academic excellence and research potential across all master and doctoral degrees.',
    requirements: [
      'Submission of Oxford University graduate admission application by January deadline',
      'Top 1% academic class standing',
      'Outstanding research reference letters'
    ],
    applyUrl: 'https://ox.ac.uk/clarendon',
    isVerifiedDemoData: true,
    tags: ['Oxford', 'Clarendon', 'Full Scholarship', 'UK']
  },
  {
    id: 'map-opp-18',
    title: 'Gates Cambridge International Research Trust Grant',
    category: 'Scholarships',
    categoryEmoji: '💰',
    organization: 'University of Cambridge & Bill and Melinda Gates Foundation',
    locationName: 'London & Oxford Tech Triangle',
    country: 'United Kingdom',
    coordinates: { x: 48, y: 28, lat: 51.50, lng: -0.12 },
    fundingOrPrize: 'Full Tuition + £20,000 Annual Living Allowance + Family Allowance + Flights',
    deadline: 'Dec 05, 2026',
    eligibility: 'Citizens of any country outside the United Kingdom applying to full-time Cambridge degree.',
    description: 'Scholarship for outstanding scholars who show leadership capacity and commitment to improving the lives of others through research.',
    requirements: [
      'Gates Cambridge reference letter detailing commitment to improving society',
      'Academic excellence in undergraduate degree',
      'Compelling personal essay'
    ],
    applyUrl: 'https://gatescambridge.org/apply',
    isVerifiedDemoData: true,
    tags: ['Gates Cambridge', 'Full Funding', 'UK', 'Leadership']
  },
  {
    id: 'map-opp-19',
    title: 'Knight-Hennessy Scholars at Stanford University',
    category: 'Scholarships',
    categoryEmoji: '💰',
    organization: 'Stanford University Knight-Hennessy Scholars Trust',
    locationName: 'San Francisco & Silicon Valley',
    country: 'United States',
    coordinates: { x: 19, y: 38, lat: 37.77, lng: -122.41 },
    fundingOrPrize: 'Up to 3 Years Full Funding (Tuition + Living Stipend + Academic Expenses)',
    deadline: 'Oct 08, 2026',
    eligibility: 'Students of all citizenships applying to any graduate degree at Stanford.',
    description: 'Multidisciplinary leadership community that prepares leaders to address complex global challenges through collaboration at Stanford.',
    requirements: [
      'Apply concurrently to Stanford graduate program and Knight-Hennessy application',
      'Video submission and 3 short essay prompts',
      'Independence of thought and purposeful leadership traits'
    ],
    applyUrl: 'https://knight-hennessy.stanford.edu/',
    isVerifiedDemoData: true,
    tags: ['Knight-Hennessy', 'Stanford', 'Full Scholarship', 'Leadership']
  },
  {
    id: 'map-opp-20',
    title: 'MEXT Japanese Government Research Student Scholarship',
    category: 'Scholarships',
    categoryEmoji: '💰',
    organization: 'Ministry of Education, Culture, Sports, Science and Tech (MEXT)',
    locationName: 'Tokyo & Kyoto AI/Robotics Labs',
    country: 'Japan',
    coordinates: { x: 88, y: 38, lat: 35.67, lng: 139.65 },
    fundingOrPrize: '143,000 JPY Monthly Allowance + Full University Tuition + Roundtrip Airfare',
    deadline: 'Sept 20, 2026',
    eligibility: 'International STEM graduates under 35 years old seeking research study in Japan.',
    description: 'Full Japanese government scholarship to study robotics, AI, or advanced engineering at top national universities in Tokyo, Kyoto, or Osaka.',
    requirements: [
      'Embassy recommendation or Japanese university acceptance letter',
      'Medical exam certificate',
      'Research plan detailing target Japanese laboratory'
    ],
    applyUrl: 'https://mext.go.jp/scholarships',
    isVerifiedDemoData: true,
    tags: ['MEXT', 'Japan', 'Full Scholarship', 'Robotics']
  },
  {
    id: 'map-opp-21',
    title: 'AURA Open Science Micro-Grants for Independent Researchers',
    category: 'Scholarships',
    categoryEmoji: '💰',
    organization: 'AURA Global Foundation & Open Source Trust',
    locationName: 'Global Remote & Virtual Hub',
    country: 'Worldwide',
    coordinates: { x: 50, y: 15, lat: 0, lng: 0 },
    fundingOrPrize: '$2,500 - $10,000 Unencumbered Compute & Equipment Grant',
    deadline: 'Rolling Monthly',
    eligibility: 'High school, undergraduate, or self-taught researchers publishing open-source research.',
    description: 'Direct fast-track funding for student researchers needing GPU compute hours, dataset hosting, or publication fee coverage.',
    requirements: [
      'Public GitHub repository or ArXiv preprint draft',
      '1-page budget breakdown for GPU compute or equipment',
      'Commitment to publish research under Creative Commons / MIT license'
    ],
    applyUrl: 'https://aura.org/micro-grants',
    isVerifiedDemoData: true,
    tags: ['AURA Grant', 'Open Science', 'Compute Grant', 'Rolling']
  }
];
