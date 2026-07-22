import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI Client
  const getGenAI = () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is missing. AI features will run in smart fallback mode.");
      return null;
    }
    return new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // API Routes
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", app: "AURA Ecosystem" });
  });

  // AI Route: "Your Next Best Step" Generator
  app.post("/api/ai/next-best-step", async (req, res) => {
    try {
      const { userProfile, currentGoal, interestTag } = req.body;
      const ai = getGenAI();

      if (!ai) {
        // Fallback structured response if key isn't provided
        return res.json({
          recommendation: {
            title: "Join the Global Quantum Innovation Hackathon",
            type: "Opportunity",
            timeframe: "Next 7 Days",
            impactScore: "+150 AURA Points",
            description: `Based on your profile in ${userProfile?.major || "Computer Science"} with focus on ${interestTag || "AI & Web3"}, your next best strategic move is joining the upcoming quantum computing sprint.`,
            actionSteps: [
              "Complete your AURA Passport quantum skill verification quiz",
              "Connect with mentor Dr. Elena Vance in Human Library",
              "Join Co-Lab project 'Q-Crypt' looking for a frontend developer",
              "Submit early application before May 15 to claim early-bird mentorship"
            ],
            reasoning: "High match with your target role 'Full Stack AI Engineer' and high community demand."
          }
        });
      }

      const prompt = `You are the AURA AI Counselor, an intelligent guide for a global student opportunity ecosystem.
Student Profile: ${JSON.stringify(userProfile || { name: "Alex Chen", major: "Computer Science & AI", year: "Junior", skills: ["TypeScript", "Python", "React", "Machine Learning"] })}
Target Goal: ${currentGoal || "Land a Tier-1 Global AI Research Fellowship & Build Open Source Projects"}
Focus Tag: ${interestTag || "Artificial Intelligence & Distributed Systems"}

Analyze this student and generate "Your Next Best Step" recommendation in valid JSON.
Return JSON strictly with structure:
{
  "recommendation": {
    "title": "Short high-impact action title",
    "type": "Opportunity | Mentorship | Skill Pathway | Project Collaboration",
    "timeframe": "Immediate (1-3 days) or Short Term (1-2 weeks)",
    "impactScore": "+120 to +250 AURA Impact Points",
    "description": "Clear 2-sentence rationale on why this step amplifies their growth.",
    "actionSteps": ["Action step 1", "Action step 2", "Action step 3", "Action step 4"],
    "reasoning": "Deep strategic alignment explanation"
  }
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (err: any) {
      console.error("Error in /api/ai/next-best-step:", err);
      res.status(500).json({ error: "Failed to generate recommendation" });
    }
  });

  // AI Route: ASK AURA Guidance Generator
  app.post("/api/ai/ask-aura", async (req, res) => {
    try {
      const { question, userProfile } = req.body;
      const ai = getGenAI();

      const defaultQuestion = question || "I'm interested in mathematics and computers. What careers could I explore?";

      if (!ai) {
        // Fallback response generator tailored to question keywords if API key is not present
        const qLower = defaultQuestion.toLowerCase();

        let fallbackResult = {
          question: defaultQuestion,
          overviewHeading: "Intersection Analysis & Possibility Mapping",
          structuredGuidance: [
            "Mathematics and computer science share a powerful symbiotic relationship. While pure computer science focuses on building software systems, mathematical computer science unlocks algorithmic breakthroughs, artificial intelligence, cryptographic security, and computational modeling.",
            "Instead of choosing between abstract math and pragmatic coding, the most impactful modern careers lie precisely at their intersection. Your mathematical thinking provides the analytical rigor, while computer science provides the engine to run those ideas at global scale.",
            "Remember that career trajectories are dynamic experiments. Exploring these areas through hands-on projects and conversations with mentors will clarify what excites you most."
          ],
          possiblePathways: [
            {
              title: "Pathway A: Artificial Intelligence & Machine Learning Research",
              description: "Focus on designing new neural architectures, statistical learning theory, and optimization algorithms.",
              suitedFor: "Students who love probability, linear algebra, multivariable calculus, and building predictive models.",
              keyMilestones: [
                "Master PyTorch/TensorFlow and linear algebra fundamentals",
                "Replicate a foundational machine learning research paper",
                "Contribute to open-source AI projects in AURA Co-Lab"
              ]
            },
            {
              title: "Pathway B: Quantitative Finance & Algorithmic Trading",
              description: "Apply stochastic calculus, time-series forecasting, and high-frequency algorithms to financial markets.",
              suitedFor: "Students who enjoy fast-paced problem solving, probability games, and high-performance computing.",
              keyMilestones: [
                "Build a backtesting algorithmic engine in Python or C++",
                "Participate in quantitative trading hackathons",
                "Connect with Quantitative Analysts in AURA Human Library"
              ]
            },
            {
              title: "Pathway C: Cybersecurity & Modern Cryptography",
              description: "Develop post-quantum encryption, zero-knowledge proofs, and formal verification of complex software.",
              suitedFor: "Students fascinated by abstract algebra, number theory, discrete math, and digital privacy.",
              keyMilestones: [
                "Study zero-knowledge proof protocols (ZK-SNARKs)",
                "Participate in Capture-The-Flag (CTF) security competitions",
                "Verify a cryptographic skill badge in your AURA Passport"
              ]
            }
          ],
          reflectionQuestions: [
            "Do you enjoy proving abstract mathematical theorems, or do you prefer using math as a practical tool to solve computational problems?",
            "When working on a complex problem, do you feel more energized by writing software that runs fast, or discovering the underlying mathematical structure?",
            "What kind of daily impact appeals to you most: advancing scientific knowledge, building user-facing products, or securing critical systems?",
            "Who is one person currently working at this math-CS intersection whose work or journey intrigues you?"
          ],
          relevantAuraSections: [
            {
              sectionId: "career" as any,
              title: "Career Radar & Skill Vectors",
              description: "Explore market demand, required skill stacks, and typical salary bands for ML Researchers, Quants, and Cryptographers.",
              badgeLabel: "EXPLORE ROLES"
            },
            {
              sectionId: "real_journeys" as any,
              title: "Real Student Journeys",
              description: "Read unedited timelines of students who transitioned from Class 10 math passion into MIT & Oxford AI labs.",
              badgeLabel: "REAL STORIES"
            },
            {
              sectionId: "human_library" as any,
              title: "Human Library Mentors",
              description: "Book 1:1 exploratory conversations with senior researchers and algorithms engineers.",
              badgeLabel: "TALK TO HUMANS"
            },
            {
              sectionId: "colab" as any,
              title: "Co-Lab Projects",
              description: "Join or initiate a collaborative open-source math & algorithm project with peers.",
              badgeLabel: "BUILD TOGETHER"
            }
          ],
          suggestedNextSteps: [
            {
              title: "Formulate an Exploratory Hypothesis",
              timeframe: "Today (15 mins)",
              action: "Write down 2 small projects—one AI focused and one cryptography focused—and spend 1 hour reading introduction papers.",
              contentType: "guidance" as const
            },
            {
              title: "Verify Core Math & CS Foundations",
              timeframe: "This Week",
              action: "Complete the Linear Algebra and Python verification challenges in your AURA Passport.",
              contentType: "verified_info" as const
            },
            {
              title: "Read Student Experience in Real Journeys",
              timeframe: "This Week",
              action: "Examine Rohan's journey from IMO Math Olympiad to DeepMind Intern.",
              contentType: "user_community" as const
            },
            {
              title: "Explore External Research Grants",
              timeframe: "Next 2 Weeks",
              action: "Look into summer research fellowship opportunities at university labs (e.g., REU programs or high school research honors).",
              contentType: "external_opportunity" as const
            }
          ]
        };

        if (qLower.includes("abroad") || qLower.includes("study abroad") || qLower.includes("university")) {
          fallbackResult = {
            question: defaultQuestion,
            overviewHeading: "Global Academic Exploration Framework",
            structuredGuidance: [
              "Studying abroad is far more than selecting a university ranking list; it is a holistic alignment of academic philosophy, research opportunities, cultural adaptation, and long-term residency or career goals.",
              "Top global institutions evaluate candidates holistically: academic excellence, demonstrated intellectual curiosity through independent projects, strong faculty recommendations, and authentic leadership or community impact.",
              "Start by identifying the country systems that suit your learning style. For example, US universities emphasize broad liberal arts exploration before declaring a major, while UK and European universities require early specialization."
            ],
            possiblePathways: [
              {
                title: "Pathway A: US Holistic Liberal Arts & Research Universities",
                description: "4-year flexible curriculum, opportunity to double major or do undergraduate research early.",
                suitedFor: "Students who want multidisciplinary exposure, campus involvement, and holistic admissions evaluation.",
                keyMilestones: [
                  "Build a distinct extracurricular profile with verified AURA Passport projects",
                  "Prepare standardized tests if required (SAT/ACT) and TOEFL/IELTS",
                  "Draft compelling personal essays detailing your intellectual journey"
                ]
              },
              {
                title: "Pathway B: UK & European Focused Honors Degrees",
                description: "3-year specialized intensive study directly in your subject area with heavy subject interviews.",
                suitedFor: "Students with deep, focused passion for a single discipline who want direct subject immersion.",
                keyMilestones: [
                  "Excel in subject-specific AP/A-Level exams or Olympiads",
                  "Prepare for subject admissions tests (e.g., MAT, STEP, PAT, TSA)",
                  "Craft aUCAS personal statement focused 80%+ on academic reading & projects"
                ]
              }
            ],
            reflectionQuestions: [
              "Do you thrive when exploring multiple diverse subjects simultaneously, or do you prefer immersing 100% in a single domain?",
              "How comfortable are you living in a different culture and navigating independence far from home?",
              "What financial model makes sense for your family (full financial aid, scholarships, or self-funded study)?",
              "What specific research facilities or professors abroad align with your current curiosity?"
            ],
            relevantAuraSections: [
              {
                sectionId: "real_journeys" as any,
                title: "Study Abroad Real Journeys",
                description: "Examine exact timelines and decision points of students who secured admissions to Stanford, Oxford, and NUS.",
                badgeLabel: "SUCCESS STORIES"
              },
              {
                sectionId: "human_library" as any,
                title: "Global Student Mentors",
                description: "Speak directly with current international students studying in the US, UK, Canada, and Europe.",
                badgeLabel: "1:1 MENTORSHIP"
              },
              {
                sectionId: "passport" as any,
                title: "AURA Credential Passport",
                description: "Bundle your verified academic badges and project proof into an exportable global dossier.",
                badgeLabel: "PROOF DOSSIER"
              }
            ],
            suggestedNextSteps: [
              {
                title: "Map Country Requirements Matrix",
                timeframe: "This Week",
                action: "Create a comparison chart of 3 target countries regarding application deadlines, costs, and testing requirements.",
                contentType: "guidance" as const
              },
              {
                title: "Review Verified Financial Aid & Scholarship Data",
                timeframe: "This Month",
                action: "Check official university portals for need-blind international admissions policies.",
                contentType: "verified_info" as const
              },
              {
                title: "Connect with International Student Alumni",
                timeframe: "Next 2 Weeks",
                action: "Schedule a conversation with an AURA Human Library mentor currently attending your target university.",
                contentType: "user_community" as const
              },
              {
                title: "Explore External Global Scholarships",
                timeframe: "Upcoming Season",
                action: "Research external foundations providing study abroad grants (e.g., Rhodes, Gates Cambridge, Inlaks, Fulbright).",
                contentType: "external_opportunity" as const
              }
            ]
          };
        } else if (qLower.includes("research") || qLower.includes("enter research")) {
          fallbackResult = {
            question: defaultQuestion,
            overviewHeading: "De-mystifying Undergraduate & Early Research",
            structuredGuidance: [
              "Entering academic research does not require waiting for a Ph.D. program. Modern research begins with asking precise, unanswered questions, conducting thorough literature reviews, and building small-scale experiments.",
              "Professors and research groups value students who show genuine initiative, have read recent papers from their lab, and possess practical tools (data analysis, coding, lab techniques, or math modeling).",
              "Focus initially on learning how to read scientific literature critically before trying to invent entirely new fields."
            ],
            possiblePathways: [
              {
                title: "Pathway A: Cold Emailing & Lab Assistantship",
                description: "Identify 5-10 professors doing work you admire, digest their recent 3 papers, and send concise emails offering assistance.",
                suitedFor: "Proactive students eager to learn in established university labs.",
                keyMilestones: [
                  "Read 3 recent papers from target lab",
                  "Prepare a 1-page research resume highlighting technical skills",
                  "Send tailored 150-word email referencing specific open questions in their work"
                ]
              },
              {
                title: "Pathway B: Independent Student Research Project",
                description: "Identify an open dataset or computational problem, conduct a systematic literature review, and publish a preprint.",
                suitedFor: "Self-driven students with strong self-study habits.",
                keyMilestones: [
                  "Formulate a narrow, solvable research question",
                  "Find a mentor in AURA Human Library to review your methodology",
                  "Write a structured paper draft following IEEE/arXiv formatting"
                ]
              }
            ],
            reflectionQuestions: [
              "What is one scientific paper or article you read recently that made you wonder 'Why does this work this way?'",
              "Are you more drawn to experimental/computational work, theoretical formulation, or field data collection?",
              "How do you handle situations where an experiment fails or yields unexpected results?",
              "What technical tools (Python, R, LaTeX, CAD, lab equipment) do you currently know or want to learn?"
            ],
            relevantAuraSections: [
              {
                sectionId: "human_library" as any,
                title: "Academic & Research Mentors",
                description: "Find Postdocs and Ph.D. candidates eager to advise high school and undergraduate researchers.",
                badgeLabel: "RESEARCH ADVISORS"
              },
              {
                sectionId: "colab" as any,
                title: "Co-Lab Research Projects",
                description: "Join ongoing peer research initiatives or recruit co-authors for a literature review.",
                badgeLabel: "COLLABORATE"
              },
              {
                sectionId: "passport" as any,
                title: "Research Skill Verification",
                description: "Log your literature reviews, datasets, and preprints on your immutable AURA Passport.",
                badgeLabel: "VERIFY RESEARCH"
              }
            ],
            suggestedNextSteps: [
              {
                title: "Conduct a 3-Paper Literature Synthesis",
                timeframe: "This Week",
                action: "Select one narrow topic and read 3 peer-reviewed open access papers on Google Scholar or arXiv.",
                contentType: "guidance" as const
              },
              {
                title: "Verify Research Methodology Credentials",
                timeframe: "This Month",
                action: "Complete the Scientific Writing & Literature Review quiz in AURA Passport.",
                contentType: "verified_info" as const
              },
              {
                title: "Ask a Ph.D. Student Mentor",
                timeframe: "Next Week",
                action: "Send a message to a researcher in Human Library to ask about their first research breakthrough.",
                contentType: "user_community" as const
              },
              {
                title: "Apply for Summer Research Programs",
                timeframe: "Upcoming Deadline",
                action: "Search for external high school / undergrad summer research fellowships (e.g. RSI, RISE, REU).",
                contentType: "external_opportunity" as const
              }
            ]
          };
        } else if (qLower.includes("project") || qLower.includes("project idea")) {
          fallbackResult = {
            question: defaultQuestion,
            overviewHeading: "Scaffolding High-Impact Student Projects",
            structuredGuidance: [
              "Great student projects don't come from waiting for inspiration; they come from identifying real friction in your immediate community or exploring an intriguing technical intersection.",
              "The best portfolio projects demonstrate complete execution: solving a real problem, publishing clean code/documentation, receiving user feedback, and documenting key learnings.",
              "Aim for a project scale that can produce a working prototype in 2-3 weeks, then iterate based on feedback."
            ],
            possiblePathways: [
              {
                title: "Pathway A: Social Impact & Local Community Solution",
                description: "Build an app, dashboard, or hardware tool that solves an immediate bottleneck for local schools, non-profits, or small businesses.",
                suitedFor: "Students motivated by tangible human impact and user interaction.",
                keyMilestones: [
                  "Interview 3 potential users to understand their pain point",
                  "Build a minimal working prototype (MVP) in 14 days",
                  "Deploy publicly and collect user feedback"
                ]
              },
              {
                title: "Pathway B: Technical Exploration & Re-implementation",
                description: "Re-build a simplified version of a complex technology from scratch (e.g., mini database engine, custom neural net, compiler, or crypto wallet).",
                suitedFor: "Students who want deep technical mastery and impressive GitHub portfolios.",
                keyMilestones: [
                  "Study the original architecture spec or paper",
                  "Build zero-dependency prototype in Python, Rust, or TypeScript",
                  "Write a comprehensive technical post-mortem blog"
                ]
              }
            ],
            reflectionQuestions: [
              "What is a minor inconvenience or problem you or your friends experienced in the past week?",
              "Do you want this project to showcase user-facing product design or deep backend technical mastery?",
              "Who could collaborate with you to complement your current skill set?",
              "What would a successful 30-day version of this project look like?"
            ],
            relevantAuraSections: [
              {
                sectionId: "colab" as any,
                title: "AURA Co-Lab Workspace",
                description: "Post your project idea to recruit teammates, designers, or backend co-builders.",
                badgeLabel: "FIND TEAMMATES"
              },
              {
                sectionId: "passport" as any,
                title: "Project Proof Attestation",
                description: "Link your GitHub repository and demo URL to receive peer review and a verified project badge.",
                badgeLabel: "CERTIFY PROJECT"
              },
              {
                sectionId: "real_journeys" as any,
                title: "Inspiring Student Projects",
                description: "Browse actual projects built by students that led to grants, hackathon wins, and college admissions.",
                badgeLabel: "SEE EXAMPLES"
              }
            ],
            suggestedNextSteps: [
              {
                title: "Draft a 1-Page Project Blueprint",
                timeframe: "Today (30 mins)",
                action: "Define Problem Statement, Target User, Core Features (MVP), and Tech Stack.",
                contentType: "guidance" as const
              },
              {
                title: "Attest Project Milestone in Passport",
                timeframe: "After MVP",
                action: "Submit repository link for cryptographic verification on AURA Passport.",
                contentType: "verified_info" as const
              },
              {
                title: "Post Brief on AURA Community",
                timeframe: "This Week",
                action: "Share your blueprint in AURA Co-Lab to get constructive feedback from fellow builders.",
                contentType: "user_community" as const
              },
              {
                title: "Submit to Global Student Hackathons",
                timeframe: "Next Month",
                action: "Look for upcoming external hackathons (e.g. Major League Hacking, Devpost challenges) to showcase your project.",
                contentType: "external_opportunity" as const
              }
            ]
          };
        }

        return res.json({ result: fallbackResult });
      }

      const prompt = `You are ASK AURA - "Your guide for exploring possibilities."
You are an intelligent, empathetic, and highly structured AI guide for high school and university students exploring academic, research, career, and project paths.

CRITICAL DISCLAIMS & MANDATES:
1. Do NOT pretend to have access to verified real-time opportunity data unless explicitly provided.
2. The AI helps students think, reflect, and explore rather than making life decisions for them.
3. Always clearly distinguish between content types:
   - "guidance" (AI-generated exploratory ideas/perspectives)
   - "verified_info" (official academic credentials, accredited programs, verified facts)
   - "user_community" (student stories, peer experiences, community advice)
   - "external_opportunity" (external hackathons, scholarships, university labs)

Student Question: "${defaultQuestion}"
Student Profile Context: ${JSON.stringify(userProfile || { major: "General Student", year: "High School / Undergrad" })}

Generate structured guidance in strict valid JSON with this exact schema:
{
  "result": {
    "question": "${defaultQuestion}",
    "overviewHeading": "High level synthesizing title",
    "structuredGuidance": [
      "Paragraph 1 analyzing the question, domain, and fundamental mindsets.",
      "Paragraph 2 highlighting trade-offs, modern trends, and balance.",
      "Paragraph 3 encouraging exploration and experimental mindset."
    ],
    "possiblePathways": [
      {
        "title": "Pathway Title (e.g. Pathway A: ...)",
        "description": "Clear 2-sentence description of this route.",
        "suitedFor": "Who thrives in this pathway",
        "keyMilestones": ["Milestone 1", "Milestone 2", "Milestone 3"]
      },
      {
        "title": "Pathway Title (e.g. Pathway B: ...)",
        "description": "Clear 2-sentence description of this route.",
        "suitedFor": "Who thrives in this pathway",
        "keyMilestones": ["Milestone 1", "Milestone 2", "Milestone 3"]
      }
    ],
    "reflectionQuestions": [
      "Deep self-reflection question 1?",
      "Deep self-reflection question 2?",
      "Deep self-reflection question 3?",
      "Deep self-reflection question 4?"
    ],
    "relevantAuraSections": [
      {
        "sectionId": "passport" or "career" or "human_library" or "colab" or "real_journeys",
        "title": "Section Title",
        "description": "Why the student should visit this section for this question.",
        "badgeLabel": "ACTION BADGE"
      },
      {
        "sectionId": "career" or "human_library" or "colab" or "real_journeys",
        "title": "Section Title",
        "description": "Why the student should visit this section for this question.",
        "badgeLabel": "ACTION BADGE"
      },
      {
        "sectionId": "colab" or "human_library" or "real_journeys",
        "title": "Section Title",
        "description": "Why the student should visit this section for this question.",
        "badgeLabel": "ACTION BADGE"
      }
    ],
    "suggestedNextSteps": [
      {
        "title": "Title of step",
        "timeframe": "Timeframe e.g. Today / This Week",
        "action": "Concrete small actionable instruction.",
        "contentType": "guidance"
      },
      {
        "title": "Title of step",
        "timeframe": "Timeframe",
        "action": "Concrete small actionable instruction.",
        "contentType": "verified_info"
      },
      {
        "title": "Title of step",
        "timeframe": "Timeframe",
        "action": "Concrete small actionable instruction.",
        "contentType": "user_community"
      },
      {
        "title": "Title of step",
        "timeframe": "Timeframe",
        "action": "Concrete small actionable instruction.",
        "contentType": "external_opportunity"
      }
    ]
  }
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (err: any) {
      console.error("Error in /api/ai/ask-aura:", err);
      res.status(500).json({ error: "Failed to generate Ask AURA guidance" });
    }
  });

  // AI Route: Career Roadmap Generator
  app.post("/api/ai/career-roadmap", async (req, res) => {
    try {
      const { targetRole, background } = req.body;
      const ai = getGenAI();

      if (!ai) {
        return res.json({
          roadmap: {
            targetRole: targetRole || "AI Research Scientist",
            estimatedTimeframe: "6 - 12 Months",
            stages: [
              {
                phase: "Phase 1: Foundational Mastery",
                skills: ["Linear Algebra", "PyTorch Core", "Transformers Architecture"],
                milestone: "Publish a benchmarked open-source paper reproduction on GitHub",
                recommendedOpportunities: ["AURA AI Research Fellowship", "Deep Learning Summer Camp"]
              },
              {
                phase: "Phase 2: Project & Co-Lab Execution",
                skills: ["Distributed Training", "CUDA Basics", "Model Quantization"],
                milestone: "Lead a 3-person team in AURA Co-Lab to build an LLM agent",
                recommendedOpportunities: ["Global AI Hackathon", "Human Library 1:1 with Senior Researcher"]
              },
              {
                phase: "Phase 3: Industry & Global Impact",
                skills: ["System Design", "Research Writing", "Grant Pitching"],
                milestone: "Apply for Tier-1 Fellowship and present at AURA Global Summit",
                recommendedOpportunities: ["CERN Openlab Internship", "MIT Media Lab Visiting Fellow"]
              }
            ]
          }
        });
      }

      const prompt = `You are an expert career strategist for the AURA Global Student Ecosystem.
Generate a tailored 3-phase career roadmap for target role: "${targetRole}" with student background "${background || "Computer Science Student"}".
Return valid JSON matching this schema:
{
  "roadmap": {
    "targetRole": "${targetRole}",
    "estimatedTimeframe": "Timeframe string e.g. 6-12 Months",
    "stages": [
      {
        "phase": "Phase 1 Title",
        "skills": ["Skill 1", "Skill 2", "Skill 3"],
        "milestone": "Concrete milestone goal",
        "recommendedOpportunities": ["Opp 1", "Opp 2"]
      },
      {
        "phase": "Phase 2 Title",
        "skills": ["Skill 1", "Skill 2", "Skill 3"],
        "milestone": "Concrete milestone goal",
        "recommendedOpportunities": ["Opp 1", "Opp 2"]
      },
      {
        "phase": "Phase 3 Title",
        "skills": ["Skill 1", "Skill 2", "Skill 3"],
        "milestone": "Concrete milestone goal",
        "recommendedOpportunities": ["Opp 1", "Opp 2"]
      }
    ]
  }
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json"
        }
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);
      res.json(parsed);
    } catch (err: any) {
      console.error("Error in /api/ai/career-roadmap:", err);
      res.status(500).json({ error: "Failed to generate roadmap" });
    }
  });

  // Vite Middleware in Dev Mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AURA Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
