import { HelpRequestItem } from '../types';

export const initialHelpRequests: HelpRequestItem[] = [
  {
    id: 'help-1',
    title: 'Choosing between PhD in Quantum Information vs Machine Learning Engineer role at OpenAI',
    content: 'I recently received an offer for an ML Engineer position focused on infrastructure and a fully-funded PhD offer at MIT Physics/EECS. My long-term goal is leading quantum-classical hybrid system research. I am torn between immediate industry experience with large GPU clusters vs deep thesis research.',
    category: 'Career Decision',
    educationLevel: 'Undergraduate (Yr 3-4)',
    expectedHelpType: '1:1 Advice & Mentorship',
    skillsOrInterests: ['Quantum Computing', 'LLM Infrastructure', 'Career Roadmap', 'MIT'],
    authorName: 'Aarav Patel',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    authorUniversity: 'IIT Bombay • CS Senior',
    authorStudentsHelped: 42,
    createdAt: '3 hours ago',
    status: 'Solved',
    viewsCount: 680,
    isSaved: true,
    responses: [
      {
        id: 'resp-1-1',
        authorName: 'Dr. Marcus Vance',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        authorUniversity: 'Stanford AI Lab Postdoc',
        authorStudentsHelped: 184,
        authorBadge: 'AURA Senior Scholar',
        content: 'If your end goal is research leadership in hybrid quantum-AI architectures, the MIT PhD gives you fundamental credibility and freedom to publish foundational algorithms that standard industry roles won\'t allow. Furthermore, industry AI labs frequently hire PhD grads at higher research scientist bands.',
        createdAt: '2 hours ago',
        helpfulCount: 45,
        isMostHelpful: true,
        resourcesAttached: ['https://mit.edu/quantum-lab-guide', 'https://arxiv.org/abs/quantum-hybrid-review']
      },
      {
        id: 'resp-1-2',
        authorName: 'Elena Rostova',
        authorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
        authorUniversity: 'CERN & MIT Quantum Scientist',
        authorStudentsHelped: 156,
        authorBadge: 'CERN Fellow',
        content: 'I faced this exact choice in 2021. You can defer your MIT PhD for 1 year if OpenAI allows a fixed 12-month engineering fellowship. Feel free to book a 1:1 chat in Human Library to walk through my deferred roadmap template!',
        createdAt: '1 hour ago',
        helpfulCount: 28,
        isMostHelpful: false
      }
    ]
  },
  {
    id: 'help-2',
    title: 'Need review on my 1-page CV for Google Summer of Code (GSoC) 2026',
    content: 'I am applying for GSoC with the PyTorch / ONNX open-source organization. I have 2 pull requests merged and a C++ tensor optimizer benchmark project. I need feedback on how to highlight impact metrics over basic course descriptions.',
    category: 'Resume',
    educationLevel: 'Undergraduate (Yr 1-2)',
    expectedHelpType: 'Resume & SOP Review',
    skillsOrInterests: ['GSoC', 'C++', 'PyTorch', 'Open Source', 'Resume Review'],
    authorName: 'Mateo Rossi',
    authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    authorUniversity: 'Politecnico di Milano • CS Sophomore',
    authorStudentsHelped: 14,
    createdAt: '5 hours ago',
    status: 'Help Provided',
    viewsCount: 410,
    responses: [
      {
        id: 'resp-2-1',
        authorName: 'Chloe Bennett',
        authorAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=200',
        authorUniversity: 'UC Berkeley • GSoC Alumna',
        authorStudentsHelped: 64,
        authorBadge: 'GSoC Mentor',
        content: 'Your C++ benchmark section should quantify speedups: "Reduced tensor memory allocation overhead by 24% across 10K iterations" instead of "Worked on memory allocator". Move your GitHub PR links to the top row under your header!',
        createdAt: '3 hours ago',
        helpfulCount: 19,
        isMostHelpful: true
      }
    ]
  },
  {
    id: 'help-3',
    title: 'How to prepare for ETH Zürich Quantum Science & Engineering Master\'s entrance exam?',
    content: 'I am preparing for the ETH Zürich MSc admission test in Advanced Electrodynamics and Linear Algebra. What specific problem sets from past years reflect the difficulty level? Looking for study roadmap suggestions and recommended textbooks.',
    category: 'Exam Preparation',
    educationLevel: 'Undergraduate (Yr 3-4)',
    expectedHelpType: 'Resource & Textbook Recommendation',
    skillsOrInterests: ['ETH Zürich', 'Electrodynamics', 'Linear Algebra', 'Exam Prep'],
    authorName: 'Siddharth Nair',
    authorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    authorUniversity: 'NUS Singapore • Physics',
    authorStudentsHelped: 29,
    createdAt: '1 day ago',
    status: 'Help Provided',
    viewsCount: 520,
    responses: [
      {
        id: 'resp-3-1',
        authorName: 'Sofia Chen',
        authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
        authorUniversity: 'ETH Zürich MSc Student',
        authorStudentsHelped: 32,
        authorBadge: 'ETH Ambassador',
        content: 'Focus heavily on Griffiths\' "Introduction to Electrodynamics" Chapter 9-11 and Axler\'s "Linear Algebra Done Right". ETH past exam archives are available open-access on the VMP student association library wiki. I attached the study checklist below!',
        createdAt: '18 hours ago',
        helpfulCount: 38,
        isMostHelpful: true,
        resourcesAttached: ['https://vmp.ethz.ch/exam-archive', 'https://ethz.ch/phys-master-prep']
      }
    ]
  },
  {
    id: 'help-4',
    title: 'Facing CUDA out-of-memory error with batch size = 1 in 3D Medical Segmentation UNet',
    content: 'When running 3D CT scan volumetric slices (512x512x128) through my PyTorch 3D UNet model, VRAM spikes to 24GB on my RTX 4090 even with gradient accumulation. How can I implement gradient checkpointing or mixed precision memory savings correctly?',
    category: 'Technical Problem',
    educationLevel: 'Master\'s Student',
    expectedHelpType: 'Code & Technical Review',
    skillsOrInterests: ['PyTorch', 'CUDA', '3D Segmentation', 'Medical AI'],
    authorName: 'Ling Zhang',
    authorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    authorUniversity: 'Tsinghua University • Biomedical Engineering',
    authorStudentsHelped: 21,
    createdAt: '4 hours ago',
    status: 'Open for Help',
    viewsCount: 310,
    responses: [
      {
        id: 'resp-4-1',
        authorName: 'Devon Vance',
        authorAvatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&q=80&w=200',
        authorUniversity: 'MIT EECS',
        authorStudentsHelped: 95,
        authorBadge: 'Systems Expert',
        content: 'Wrap your inner conv blocks with `torch.utils.checkpoint.checkpoint()`. Also, use 16-bit brain floating point `torch.bfloat16` with MONAI sliding window inferencer. Here is the exact PyTorch code snippet:',
        createdAt: '2 hours ago',
        helpfulCount: 16,
        isMostHelpful: true,
        codeSnippet: `from torch.utils.checkpoint import checkpoint\n\ndef forward(self, x):\n    # Save 60% VRAM in 3D convs\n    out = checkpoint(self.encoder_layer, x, preserve_rng_state=False)\n    return out`
      }
    ]
  },
  {
    id: 'help-5',
    title: 'How to write a winning motivation essay for the DAAD German Academic Exchange Scholarship?',
    content: 'I am preparing my scholarship application for Germany (DAAD) for Master\'s studies in Renewable Energy Systems. What specific structure works best for explaining cultural motivation and academic alignment with German industry research?',
    category: 'Scholarship',
    educationLevel: 'Undergraduate (Yr 3-4)',
    expectedHelpType: 'Resume & SOP Review',
    skillsOrInterests: ['DAAD', 'Germany Study Abroad', 'Scholarship Essay', 'Renewable Energy'],
    authorName: 'Kavita Sundaram',
    authorAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200',
    authorUniversity: 'Anna University • Electrical Eng',
    authorStudentsHelped: 19,
    createdAt: '1 day ago',
    status: 'Help Provided',
    viewsCount: 480,
    responses: [
      {
        id: 'resp-5-1',
        authorName: 'Kovacs Zoltan',
        authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
        authorUniversity: 'TU Munich • DAAD Scholar',
        authorStudentsHelped: 89,
        authorBadge: 'DAAD Scholar',
        content: 'Structure your 2-page essay into 3 parts: 1) Technical skill gap you intend to solve, 2) Specific lab or professor at your target German university (e.g. Fraunhofer Institute), 3) How you will pay it forward back in your home country upon graduation.',
        createdAt: '12 hours ago',
        helpfulCount: 27,
        isMostHelpful: true
      }
    ]
  }
];
