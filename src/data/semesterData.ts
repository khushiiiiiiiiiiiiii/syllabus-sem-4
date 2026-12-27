export interface CourseUnit {
  number: number;
  title: string;
  hours: number;
  topics: string[];
  useCase?: string;
}

export interface CourseLab {
  id: string;
  title: string;
  mappedCO: string;
  isCapstone?: boolean;
  objectives: string[];
  extensions?: string[];
  scenario?: string;
  tools?: string[];
  rubric?: { label: string; weight: number }[];
}

export interface CodingSession {
  id: string;
  number: number;
  title: string;
  hours: number;
  problems: string[];
}

export interface OpenElectiveOption {
  id: string;
  number: number;
  title: string;
  tagline: string;
  perspective: string;
  outcomes: string[];
  units: CourseUnit[];
  capstoneSummary: string;
  deliverables: string[];
  tools: string[];
  textbook: string;
  reference: string;
}

export interface Course {
  id: string;
  sn: number;
  code: string;
  altCodeNote?: string;
  category: 'Major' | 'DSE' | 'OEC' | 'AEC' | 'SEC' | 'Project' | 'CS';
  title: string;
  shortTitle: string;
  ltp: string;
  credits: number;
  contactHours: string;
  prerequisite: string;
  perspective: string;
  projectHighlight: string;
  outcomes: { id: string; text: string }[];
  units: CourseUnit[];
  labs: CourseLab[];
  codingSessions?: CodingSession[];
  textbooks: string[];
  references?: string[];
  frameId: string;
  accentNote: string;
}

export interface ProjectItem {
  id: string;
  courseId: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  type: 'Capstone' | 'Minor Project' | 'Lab Project' | 'Portfolio' | 'Elective Capstone';
  summary: string;
  deliverables: string[];
  tools: string[];
  mappedCO: string;
  rubric?: { label: string; weight: number }[];
  isElectiveId?: string;
}

export interface VisualFrame {
  id: string;
  src: string;
  title: string;
  caption: string;
  motionClass: string;
  aspect: 'wide' | 'portrait' | 'landscape';
  focalPosition?: string;
  note: string;
}

export const PDF_SYLLABUS_URL = '/assets/aistudio/Semester-4-BTech-CSE-AIML_05b9276e.pdf';

export const VISUAL_FRAMES: VisualFrame[] = [
  {
    id: 'blindfold',
    src: '/src/assets/images/gojo_hero_blindfold_1798381725985.jpg',
    title: 'Blindfold Unveiled',
    caption: 'Crystalline gaze emerging through cobalt energy ribbons',
    motionClass: 'animate-kb-a',
    aspect: 'wide',
    focalPosition: 'center 25%',
    note: 'Hero Motion Frame',
  },
  {
    id: 'eyes',
    src: '/src/assets/images/gojo_frame_eyes_1798381725043.jpg',
    title: 'Six Eyes Nebula',
    caption: 'Cosmic iris reflections framed in silver wind',
    motionClass: 'animate-kb-eyes',
    aspect: 'wide',
    focalPosition: 'center center',
    note: 'Close-Up Key Frame',
  },
  {
    id: 'infinity',
    src: '/src/assets/images/gojo_frame_infinity_1798381727722.jpg',
    title: 'Limitless Blue',
    caption: 'Warped spatial ripples converging around a sapphire core',
    motionClass: 'animate-kb-b',
    aspect: 'landscape',
    focalPosition: 'center 30%',
    note: 'Action Key Frame',
  },
  {
    id: 'void',
    src: '/src/assets/images/gojo_frame_void_1798381728900.jpg',
    title: 'Infinite Void',
    caption: 'Concentric cobalt arcs shattering across deep obsidian space',
    motionClass: 'animate-kb-a',
    aspect: 'wide',
    focalPosition: 'center center',
    note: 'Domain Key Frame',
  },
  {
    id: 'portrait',
    src: '/src/assets/images/gojo_frame_portrait_1798381729898.jpg',
    title: 'Midnight Shades',
    caption: 'Round dark frames lowered under electric blue rim light',
    motionClass: 'animate-kb-portrait',
    aspect: 'portrait',
    focalPosition: 'center 18%',
    note: 'Editorial Portrait',
  },
  {
    id: 'rain',
    src: '/src/assets/images/gojo_frame_rain_1798381728772.jpg',
    title: 'Shinjuku Rain',
    caption: 'Calm reflection beneath dark sapphire Tokyo rain',
    motionClass: 'animate-kb-b',
    aspect: 'landscape',
    focalPosition: 'center 25%',
    note: 'Atmospheric Still',
  },
];

export const OPEN_ELECTIVES: OpenElectiveOption[] = [
  {
    id: 'oec-creative-coding',
    number: 1,
    title: 'Creative Coding & Generative Art',
    tagline: 'Algorithms, Perlin noise, fractals & synesthesia with p5.js',
    perspective:
      'Introduces the expressive and artistic side of computing through creative coding. Explore algorithms and code as mediums for generative visuals, sound, and interactive art using p5.js and JavaScript.',
    outcomes: [
      'Understand the fundamentals of creative coding and generative art.',
      'Use JavaScript and p5.js to create interactive, visually dynamic programs.',
      'Apply design and computational thinking to produce creative works.',
      'Explore randomness, noise, and algorithms in visual composition.',
      'Develop digital art projects expressing personal or cultural themes.',
    ],
    units: [
      {
        number: 1,
        title: 'Introduction to Creative Coding',
        hours: 10,
        topics: [
          'What is creative coding? History and philosophy',
          'Generative art and algorithmic aesthetics',
          'Introduction to p5.js and JavaScript basics',
          'Drawing shapes, colors, and animation in code',
        ],
      },
      {
        number: 2,
        title: 'Motion and Interaction',
        hours: 10,
        topics: [
          'Coordinates, motion, and object behaviors',
          'Responding to user input (mouse, keyboard)',
          'Building interactive sketches',
          'Real-time graphics and performance',
        ],
      },
      {
        number: 3,
        title: 'Generative Design Techniques',
        hours: 13,
        topics: [
          'Randomness, Perlin noise, and pattern generation',
          'Recursion, symmetry, and fractals',
          'Text and typography in generative art',
          'Sound, visuals, and synesthesia',
        ],
      },
      {
        number: 4,
        title: 'Final Project and Art for Social Good',
        hours: 12,
        topics: [
          'Designing and iterating generative art projects',
          'Documenting code and artistic intent',
          'Ethics and accessibility in creative technology',
          'Final exhibition or online portfolio',
        ],
      },
    ],
    capstoneSummary:
      'Design, iterate, and exhibit an interactive generative art piece with documented code, artistic intent, and accessibility considerations.',
    deliverables: [
      'Interactive p5.js generative sketches',
      'Code & artistic intent documentation',
      'Final exhibition / online art portfolio',
    ],
    tools: ['JavaScript', 'p5.js', 'Perlin Noise', 'Web Audio API'],
    textbook: 'McCarthy, L., & Reas, C. (2015). Getting Started with p5.js. Maker Media.',
    reference: 'Shiffman, D. (2012). The Nature of Code. natureofcode.com',
  },
  {
    id: 'oec-hci-ux',
    number: 2,
    title: 'Human-Computer Interaction (HCI) & UX Principles',
    tagline: 'User research, Nielsen heuristics & clickable Figma prototypes',
    perspective:
      'Explores the design and evaluation of user-centered digital systems, covering HCI principles, usability heuristics, interaction design, wireframing, prototyping, and user research with tools like Figma.',
    outcomes: [
      'Understand HCI concepts and the human-centered design process.',
      'Conduct user research and usability evaluation.',
      'Create low- and high-fidelity prototypes using UX tools.',
      'Apply design principles for usability, accessibility, and aesthetics.',
      'Communicate design decisions through documentation and user feedback.',
    ],
    units: [
      {
        number: 1,
        title: 'Introduction to HCI and UX',
        hours: 10,
        topics: [
          'HCI history, human factors, and cognitive psychology',
          "UX vs UI, usability heuristics (Nielsen's principles)",
          'Affordances, feedback, and user flows',
        ],
      },
      {
        number: 2,
        title: 'User Research and Interaction Design',
        hours: 10,
        topics: [
          'Conducting interviews, observations, surveys',
          'Personas, scenarios, and storyboards',
          'Paper prototyping and design sketching',
        ],
      },
      {
        number: 3,
        title: 'Digital Prototyping and Evaluation',
        hours: 13,
        topics: [
          'Wireframing and clickable prototypes (Figma)',
          'Usability testing and heuristic evaluation',
          'A/B testing and analytics',
        ],
      },
      {
        number: 4,
        title: 'Accessibility, Ethics, and Final Project',
        hours: 12,
        topics: [
          'Iterative UX prototype refinement',
          'Documenting design rationale and user feedback',
          'Ethics and accessibility in interactive technology',
          'Final exhibition or online UX portfolio',
        ],
      },
    ],
    capstoneSummary:
      'Deliver a research-backed, accessibility-audited, clickable high-fidelity Figma prototype showcased in an online UX case study portfolio.',
    deliverables: [
      'User interview synthesis, personas & storyboards',
      'Clickable Figma wireframe & high-fi prototype',
      'Usability heuristic & A/B testing report',
      'Final UX portfolio exhibition',
    ],
    tools: ['Figma', 'Heuristic Evaluation', 'A/B Testing', 'Paper Prototyping'],
    textbook: 'Rogers, Y., Sharp, H., & Preece, J. (2011). Interaction Design: Beyond HCI. Wiley.',
    reference: 'Norman, D. (2013). The Design of Everyday Things. Basic Books.',
  },
  {
    id: 'oec-storytelling',
    number: 3,
    title: 'Digital Storytelling & Communication Tools',
    tagline: 'Visual narratives, multimedia production & podcasting',
    perspective:
      'Teaches how to craft and share powerful stories using digital media—exploring narrative techniques, visual communication, video editing, and podcast production with Canva, Adobe Spark, and publishing platforms.',
    outcomes: [
      'Understand elements of narrative structure and storytelling frameworks.',
      'Use digital tools to design visual and multimedia stories.',
      'Create impactful presentations, videos, or podcasts.',
      'Develop storytelling strategies for personal branding or advocacy.',
      'Critically analyze digital media narratives for audience engagement.',
    ],
    units: [
      {
        number: 1,
        title: 'Storytelling Foundations',
        hours: 10,
        topics: [
          'Elements of story: plot, character, setting',
          'Story arcs and digital adaptation',
          'Branding through narrative',
        ],
      },
      {
        number: 2,
        title: 'Visual and Multimedia Communication',
        hours: 11,
        topics: [
          'Design principles for visual storytelling',
          'Creating infographics and social posts (Canva)',
          'Video editing basics and animation (Adobe Spark)',
        ],
      },
      {
        number: 3,
        title: 'Audio and Podcasting',
        hours: 12,
        topics: [
          'Podcast planning, scripting, and recording',
          'Tools for editing and publishing',
          'Storyboarding for multimedia stories',
        ],
      },
      {
        number: 4,
        title: 'Publishing and Impact',
        hours: 12,
        topics: [
          'Digital storytelling for social impact',
          'Content strategy for platforms (YouTube, Instagram, etc.)',
          'Final project: publish a story-driven digital piece',
        ],
      },
    ],
    capstoneSummary:
      'Produce and publish a complete story-driven multimedia piece (video essay, interactive infographic campaign, or scripted podcast episode) with a platform rollout strategy.',
    deliverables: [
      'Story arc blueprint & multimedia storyboard',
      'Infographic & social media visual suite',
      'Scripted & edited podcast or video piece',
      'Published social-impact storytelling campaign',
    ],
    tools: ['Canva', 'Adobe Spark', 'Podcast Audio Editors', 'YouTube / Social Platforms'],
    textbook: 'Alexander, B. (2011). The New Digital Storytelling. Praeger.',
    reference: 'Lambert, J. (2013). Digital Storytelling: Capturing Lives, Creating Community. Routledge.',
  },
  {
    id: 'oec-sustainability',
    number: 4,
    title: 'Sustainable Innovation & Tech for Good',
    tagline: 'UN SDGs, green computing, AI for climate & ethical impact',
    perspective:
      'Explores how technology acts as a force for sustainable development and social impact, emphasizing systems thinking, ethical tech, environmental footprint, and global UN SDGs.',
    outcomes: [
      'Understand principles of sustainable development and responsible innovation.',
      'Analyze tech solutions in the context of environmental and social impact.',
      'Apply design thinking to frame and address sustainability challenges.',
      'Explore the intersection of emerging technologies and social innovation.',
      'Propose a tech-for-good solution aligned with real-world problems.',
    ],
    units: [
      {
        number: 1,
        title: 'Introduction to Sustainable Innovation',
        hours: 10,
        topics: [
          'Sustainability principles and UN SDGs',
          'Systems thinking and life cycle perspective',
          'Tech for social impact: definitions and frameworks',
          'Case studies from global innovation hubs',
        ],
      },
      {
        number: 2,
        title: 'Ethical and Responsible Technology',
        hours: 10,
        topics: [
          'Environmental footprint of digital technologies',
          'Equity and access in innovation',
          'Bias, surveillance, and data privacy',
          'Inclusive innovation and co-design methods',
        ],
      },
      {
        number: 3,
        title: 'Emerging Technologies for Good',
        hours: 13,
        topics: [
          'Green computing and IoT for environment monitoring',
          'AI for climate resilience, health equity, education access',
          'Blockchain for transparency in social services',
          'Drones, AR/VR, and low-cost robotics for humanitarian work',
        ],
      },
      {
        number: 4,
        title: 'Design Thinking for Social Impact',
        hours: 12,
        topics: [
          'Problem framing and stakeholder empathy',
          'Ideation and prototyping sustainable solutions',
          'Theory of change and social business models',
          'Storytelling and pitching tech-for-good projects',
        ],
      },
    ],
    capstoneSummary:
      'Design and pitch a UN SDG-aligned tech-for-good prototype complete with life-cycle impact assessment, theory of change, and sustainable business model.',
    deliverables: [
      'Problem framing & stakeholder empathy map',
      'Ethical & environmental footprint assessment',
      'Theory of change & sustainable prototype pitch',
    ],
    tools: ['UN SDG Framework', 'Systems Mapping', 'Design Thinking', 'Green IoT / AI Concepts'],
    textbook: 'Bocken, N. et al. (2014). Sustainable Business Model Archetypes. J. Cleaner Production.',
    reference: 'Smith, A. et al. (2014). Grassroots Innovation Movements. J. Cleaner Production.',
  },
  {
    id: 'oec-entrepreneurship',
    number: 5,
    title: 'Entrepreneurship & MVP Prototyping with No-Code Tools',
    tagline: 'Lean startup, Bubble/Webflow MVPs & demo day pitching',
    perspective:
      'Hands-on course taking ideas from concept to working prototype using no-code tools, covering lean ideation, MVP design, business model viability, and founder pitching.',
    outcomes: [
      'Apply principles of startup ideation and lean methodology.',
      'Use no-code tools to build working prototypes for digital products.',
      'Design and iterate MVPs based on user feedback.',
      'Communicate and pitch startup concepts with clarity and confidence.',
      'Evaluate business model viability and product-market fit.',
    ],
    units: [
      {
        number: 1,
        title: 'Startup Ideation & Validation',
        hours: 10,
        topics: [
          'Problem identification and value proposition canvas',
          'Target audience, early adopters, and customer interviews',
          'Market analysis and competitor benchmarking',
          'Lean startup and build-measure-learn feedback loop',
        ],
      },
      {
        number: 2,
        title: 'MVP Design and Prototyping Tools',
        hours: 10,
        topics: [
          'Overview of no-code platforms (Bubble, Glide, Adalo, Webflow)',
          'Designing user flows and wireframes',
          'Building MVPs with drag-and-drop tools',
          'Testing MVPs with real users and collecting feedback',
        ],
      },
      {
        number: 3,
        title: 'Product-Market Fit and Business Modeling',
        hours: 13,
        topics: [
          'Minimum viable metrics and KPIs',
          'Revenue models and monetization strategies',
          'Business model canvas and lean canvas',
          'Legal, payment, and integration basics for no-code founders',
        ],
      },
      {
        number: 4,
        title: 'Pitching and Scaling',
        hours: 12,
        topics: [
          'Storytelling and elevator pitch techniques',
          'Creating compelling pitch decks and demos',
          'Growth strategies for MVPs',
          'Final demo day with peer and mentor feedback',
        ],
      },
    ],
    capstoneSummary:
      'Build a functional no-code digital MVP validated with early adopters, backed by a lean canvas, KPI plan, and final demo-day pitch deck.',
    deliverables: [
      'Value Proposition & Lean Business Model Canvas',
      'Live No-Code MVP (Bubble/Glide/Adalo/Webflow)',
      'User feedback iteration log & KPI tracker',
      'Final Demo Day pitch deck & elevator pitch',
    ],
    tools: ['Bubble', 'Glide', 'Adalo', 'Webflow', 'Lean Canvas'],
    textbook: 'Ries, E. (2011). The Lean Startup. Crown Business.',
    reference: 'Koenig, N., & Beaver, J. (2020). The No-Code Startup. Indie Publishing.',
  },
];

export const MINOR_PROJECT_TIMELINE = [
  { week: 'Week 0', status: 'Team Formation', deliverable: 'Form team of 2–4 students', action: 'Mentor verifies teams' },
  { week: 'Week 1', status: 'Draft → Submitted', deliverable: 'Project Proposal (2 pages + basic design)', action: 'Feasibility feedback' },
  { week: 'Week 2', status: 'Mentor-Approved', deliverable: 'Detailed Design Document (5–7 pages, IEEE)', action: 'Approve design' },
  { week: 'Weeks 3–4', status: 'Development', deliverable: 'Prototype / Module development start', action: 'Weekly progress reviews' },
  { week: 'Week 5', status: 'Mid-Review', deliverable: 'Mid-term Presentation + Demo video (3–5 min)', action: 'Phase B rubric (Mentor 15 / PEC 20)' },
  { week: 'Weeks 6–9', status: 'Iteration', deliverable: 'Development continuation & testing', action: 'Mentor inline feedback' },
  { week: 'Week 10', status: 'Draft → Submitted', deliverable: 'Draft Final Report + Final Prototype', action: 'Mentor feedback & revisions' },
  { week: 'Week 11', status: 'Mentor-Approved', deliverable: 'Final report submission readiness', action: 'Mark "Ready for Final"' },
  { week: 'Week 12', status: 'Final Review', deliverable: 'Final Demo Presentation + Report', action: 'Phase C rubric (Mentor 15 / PEC 20)' },
  { week: 'Week 13', status: 'Outreach', deliverable: 'Scholarly output or competition submission', action: 'Phase D score (0–10)' },
  { week: 'Week 14', status: 'Closed', deliverable: 'Reflection survey', action: 'Grade release & closure' },
];

export const MINOR_PROJECT_DELIVERABLES = [
  { artefact: 'Project Proposal', format: 'PDF (Dept template, 2 pp)', location: 'Proposal module' },
  { artefact: 'Design Document', format: 'PDF (5–7 pp, IEEE format)', location: 'Docs upload' },
  { artefact: 'Mid-term Presentation', format: 'PPT/PDF (10–15 slides)', location: 'Presentation module' },
  { artefact: 'Demo Video', format: 'MP4 link (YouTube unlisted / Drive)', location: 'Media tab' },
  { artefact: 'Final Report', format: 'IEEE 2-column PDF (12–15 pp)', location: 'Report upload' },
  { artefact: 'Scholarly Output', format: 'Submission PDF or award certificate', location: 'Evidence upload' },
];

export const MINOR_PROJECT_MODULES = [
  { name: 'Team Workspace', purpose: 'Task assignment, progress tracking, mentor chat' },
  { name: 'Milestone Engine', purpose: 'Proposal → Design Approval → Mid-term Review → Final Demo' },
  { name: 'Rubric Builder', purpose: 'Digital grading templates for mentors & PEC' },
  { name: 'Analytics Dashboard', purpose: 'Progress visualization, CO/PO attainment' },
  { name: 'Integrity Ledger', purpose: 'Submission audits, plagiarism monitoring' },
];

export const MINOR_PROJECT_ROLES = [
  { role: 'Student Team (2–4)', responsibility: 'Design, implement, test, document, present' },
  { role: 'Project Mentor', responsibility: 'Guide design & implementation, approve milestones, grade' },
  { role: 'PEC Committee', responsibility: 'Evaluate all phases, moderate marks, dispute resolution' },
  { role: 'Project Coordinator', responsibility: 'Configure deadlines, monitor progress, manage changes' },
  { role: 'Dept. Admin', responsibility: 'Oversight & export accreditation data' },
];

export const COURSES: Course[] = [
  {
    id: 'nand-to-tetris-2',
    sn: 1,
    code: 'ETCCNT401',
    category: 'Major',
    title: 'Nand to Tetris-II',
    shortTitle: 'Nand to Tetris-II',
    ltp: '3-0-2',
    credits: 4,
    contactHours: '45 hrs',
    prerequisite: 'Nand to Tetris-Part I (logic gates, machine language, computer architecture)',
    perspective:
      'Build a complete modern software stack from scratch: a Virtual Machine (VM) translator, a two-phase Jack compiler, and core OS libraries—culminating in a cross-compiled game running on your own Hack computer.',
    projectHighlight: 'Capstone: Full-Stack Jack Game/App (e.g., Hack-Paint, Breakout, 2048) + custom VM & Compiler',
    outcomes: [
      { id: 'CO1', text: 'Translate stack-based VM commands to optimized Hack assembly.' },
      { id: 'CO2', text: 'Construct a two-phase compiler (Jack → VM) with symbol management and static typing.' },
      { id: 'CO3', text: 'Implement memory, I/O, and math services forming a minimalist operating system.' },
      { id: 'CO4', text: 'Integrate, debug, and profile high-level Jack applications on the Hack platform.' },
      { id: 'CO5', text: 'Practice collaborative software engineering (issues, pull requests, code review).' },
    ],
    units: [
      {
        number: 1,
        title: 'Virtual Machine Architecture & Translator',
        hours: 10,
        topics: [
          'VM command taxonomy (arithmetic, memory access, branching, function call)',
          'Call stack layout, frame pointer maintenance, recursion support',
          'Code-generation patterns for VM → ASM (template method)',
          'Industrial parallel: JVM bytecode & WebAssembly comparison',
        ],
      },
      {
        number: 2,
        title: 'Compiler Front-End (Jack Language)',
        hours: 12,
        topics: [
          'Lexical analysis (token regex, finite-state scanners)',
          'LL(1) Recursive-descent parsing; parse tree vs AST',
          'Static vs field vs subroutine symbol tables; scope handling',
          'Semantic checks and error-reporting architecture',
        ],
      },
      {
        number: 3,
        title: 'Compiler Back-End & Optimization',
        hours: 12,
        topics: [
          'VM-code emission rules for expressions, control flow, methods',
          'Object model: "this", dynamic dispatch, constructor code',
          'Peephole optimizations: constant folding, dead push/pop elimination',
          'Pipelining compilation with Make/CMake & continuous tests',
        ],
      },
      {
        number: 4,
        title: 'Operating System & High-Level Applications',
        hours: 11,
        topics: [
          'Implementing Jack-level OS classes: Memory, Array, String, Math, Screen, Keyboard, Sys',
          'Event-loop pattern, basic graphics primitives, sprite animation',
          'Profiling & performance tuning using CPU emulator statistics',
          'Packaging applications: ROM image, documentation, demo showcase',
        ],
      },
    ],
    labs: [
      {
        id: 'ntt-lab-1',
        title: 'Lab 1 — Stack-VM Translator v1.0',
        mappedCO: 'CO 1',
        objectives: [
          'Implement arithmetic & logical VM commands → Hack ASM',
          'Handle push/pop for constant, local, argument, temp segments',
          'Develop automated testing harness comparing emulator traces',
          'Provide complexity report: instruction count per command class',
        ],
        extensions: ['Build a simple profiler counting execution frequency of each VM instruction to spot hotspots.'],
      },
      {
        id: 'ntt-lab-2',
        title: 'Lab 2 — VM Translator v2.0 (Control & Functions)',
        mappedCO: 'CO 2',
        objectives: [
          'Add branching (label, goto, if-goto) with unique label generator',
          'Implement call/return mechanism supporting nested & recursive calls',
          'Integrate with CI so every push triggers emulator regression suite',
        ],
        extensions: [
          'Analyze generated assembly for recursive stack frame growth/unwinding & overflow risk.',
          'Stretch: inline simple functions to reduce call overhead.',
        ],
      },
      {
        id: 'ntt-lab-3',
        title: 'Lab 3 — Jack Compiler: Front End',
        mappedCO: 'CO 3',
        objectives: [
          'Tokenizer emitting spec-compliant XML & JSON token streams',
          'Parser + AST dump with unit tests covering all Jack grammar rules',
          'Symbol table handling class, subroutine, static, field, and var scopes',
          'Semantic validator for type-checking, undeclared IDs, and call-arity mismatch',
        ],
        extensions: ['Implement a pretty-printer reconstructing formatted Jack code from the AST.'],
      },
      {
        id: 'ntt-lab-4',
        title: 'Lab 4 — Jack Compiler: Back End & OS Libraries',
        mappedCO: 'CO 3',
        objectives: [
          'VM-code generator emitting human-readable commentary',
          'Optimization pass removing redundant push-pop pairs',
          'Implement OS subset: Memory.alloc/deAlloc, String.new, Screen.drawPixel',
          'Integration test: compile and execute TetrisCore.jack on your toolchain',
        ],
        extensions: ['Investigate memory fragmentation in Memory.alloc/deAlloc and propose mitigation.'],
      },
      {
        id: 'ntt-lab-5',
        title: 'Lab 5 — Capstone: Full-Stack Jack Game / App',
        mappedCO: 'CO 4',
        isCapstone: true,
        objectives: [
          'Design phase: propose & storyboard a game or GUI utility (Hack-Paint, Breakout, 2048)',
          'Build phase: author in Jack, compile with your compiler, run on your VM/OS',
          'Performance phase: gather FPS / CPU-cycle stats and iterate for speed',
          'Release phase: GitHub repo + 5-minute demo video + technical report',
        ],
        extensions: [
          'Implement a basic VM debugger supporting breakpoints or step-by-step execution.',
          'Analyze potential VM/OS security vulnerabilities (direct memory access, buffer overflow) & mitigations.',
        ],
        rubric: [
          { label: 'Correctness', weight: 35 },
          { label: 'Performance', weight: 15 },
          { label: 'Code Quality', weight: 15 },
          { label: 'Innovation', weight: 15 },
          { label: 'Documentation / Demo', weight: 20 },
        ],
      },
    ],
    textbooks: [
      'Nisan, N., & Schocken, S. (2005). The Elements of Computing Systems. MIT Press.',
    ],
    frameId: 'void',
    accentNote: 'Systems & Compilers',
  },
  {
    id: 'advanced-ml',
    sn: 2,
    code: 'ETMLML402',
    category: 'DSE',
    title: 'Advanced Machine Learning',
    shortTitle: 'Advanced ML',
    ltp: '3-0-2',
    credits: 4,
    contactHours: '45 hrs',
    prerequisite: 'Basics of Machine Learning',
    perspective:
      'Focuses on higher-order ML algorithms and data engineering: tree-based ensembles, kernel methods, imbalanced sampling, feature engineering, rigorous Optuna tuning, SHAP interpretability, and Plotly/Bokeh dashboards.',
    projectHighlight: 'Capstone: Predicting Customer Churn with End-to-End ML Workflow & Interactive Dashboard',
    outcomes: [
      { id: 'CO1', text: 'Implement and fine-tune advanced supervised, unsupervised, and ensemble algorithms.' },
      { id: 'CO2', text: 'Engineer, transform, and select rich feature sets with statistical and algorithmic methods.' },
      { id: 'CO3', text: 'Optimize and evaluate complex models using advanced metrics and hyperparameter search.' },
      { id: 'CO4', text: 'Process and analyze large or noisy datasets.' },
      { id: 'CO5', text: 'Communicate insights using interactive dashboard-grade visualizations.' },
    ],
    units: [
      {
        number: 1,
        title: 'Advanced ML Algorithms',
        hours: 10,
        topics: [
          'Support Vector Machines: linear & kernel decision boundaries, soft-margin tuning',
          'Decision Trees: CART, impurity measures, pre/post-pruning, cost-complexity pruning',
          'Bagging, Extra Trees, Random Forests (OOB error, feature importance)',
          'Gradient Boosting (GBM), XGBoost, LightGBM, CatBoost',
          'Meta-ensembles: Stacking, Blending, Voting',
        ],
      },
      {
        number: 2,
        title: 'Advanced Model Evaluation & Hyperparameter Tuning',
        hours: 10,
        topics: [
          'ROC-AUC, PR-AUC (imbalanced sets), Matthews Correlation Coefficient, Lift & Gain charts',
          'Stratified K-Fold, Group K-Fold, Time Series Split',
          'Grid Search, Randomized Search, Bayesian optimization with Optuna/Hyperopt, early stopping',
          'AutoML practical use & limitations',
          'Model interpretability: permutation importance, SHAP & LIME',
        ],
      },
      {
        number: 3,
        title: 'Advanced Data Processing & Feature Engineering',
        hours: 12,
        topics: [
          'Polynomial/interaction terms, log/Box-Cox, target & mean encoding, entity embeddings',
          'Imputation: Iterative (MICE), k-NN imputation, missForest',
          'Outlier detection: robust z-scores, winsorization, Isolation Forest, Local Outlier Factor',
          'Dimensionality reduction: PCA, t-SNE, UMAP for manifold insight',
        ],
      },
      {
        number: 4,
        title: 'Feature Selection & Complex Data Transformations',
        hours: 13,
        topics: [
          'Filter (correlation, χ², mutual information, ANOVA), Wrapper (RFE, Boruta), Embedded (Lasso, Ridge, ElasticNet, SHAP)',
          'Higher-order polynomial, interaction, quantile & power transforms',
          'Time-series transforms: lag features, rolling statistics, differencing',
          'Interactive dashboards using Plotly & Bokeh',
        ],
      },
    ],
    labs: [
      {
        id: 'aml-lab-1',
        title: 'Lab 1 — Advanced ML Algorithms',
        mappedCO: 'CO 1',
        objectives: [
          'Implement SVMs (linear, RBF) with decision boundary visualization',
          'Train and prune CART Decision Trees and analyze feature splits',
          'Compare Random Forest vs Extra Trees and XGBoost vs LightGBM vs CatBoost',
          'Build meta-ensembles (stacking/blending/voting)',
        ],
        tools: ['scikit-learn', 'XGBoost', 'LightGBM', 'CatBoost', 'matplotlib', 'plotly'],
      },
      {
        id: 'aml-lab-2',
        title: 'Lab 2 — Model Evaluation & Hyperparameter Tuning',
        mappedCO: 'CO 3',
        objectives: [
          'Evaluate imbalanced classifiers using ROC-AUC, PR-AUC, MCC, and Gain charts',
          'Apply Stratified K-Fold, Group K-Fold, and Time Series Split validation',
          'Run Grid Search, Randomized Search, Optuna Bayesian tuning & early stopping',
          'Visualize SHAP, LIME, and permutation importance explanations',
        ],
      },
      {
        id: 'aml-lab-3',
        title: 'Lab 3 — Data Processing & Feature Engineering',
        mappedCO: 'CO 2 & CO 4',
        objectives: [
          'Generate polynomial, interaction, and log/Box-Cox transformed features',
          'Perform IterativeImputer (MICE), k-NN, and missForest imputation',
          'Detect/treat outliers using Isolation Forest, LOF, and Winsorization',
          'Apply PCA, t-SNE, and UMAP for high-dimensional visualization',
        ],
      },
      {
        id: 'aml-lab-4',
        title: 'Lab 4 — Feature Selection & Complex Transformations',
        mappedCO: 'CO 2 & CO 5',
        objectives: [
          'Apply Filter (corr, ANOVA, MI), Wrapper (RFE), and Embedded (Lasso/Ridge/ElasticNet/SHAP)',
          'Engineer time-series lag, rolling mean, and differencing features',
          'Build comparative feature & model insights dashboard in Plotly/Bokeh',
        ],
      },
      {
        id: 'aml-capstone',
        title: 'Capstone — Predicting Customer Churn (End-to-End ML)',
        mappedCO: 'CO 1–CO 5',
        isCapstone: true,
        objectives: [
          'Data Engineering: handle missing data (MICE, missForest), outliers (LOF, IForest), scaling & embeddings',
          'Modeling: train Random Forest, XGBoost, and CatBoost tuned via Optuna',
          'Evaluation: PR-AUC, ROC-AUC, Gain/Lift charts, SHAP & permutation importance',
          'Visualization: build interactive Plotly/Bokeh dashboard for stakeholders',
        ],
        scenario:
          'Telecom churn prediction on a large, noisy real-world customer dataset with class imbalance and high-cardinality features.',
        tools: ['Python', 'XGBoost', 'CatBoost', 'Optuna', 'SHAP', 'Plotly / Bokeh'],
      },
    ],
    textbooks: [
      'Müller, A. C., & Guido, S. (2016). Introduction to Machine Learning with Python. O’Reilly Media.',
    ],
    frameId: 'eyes',
    accentNote: 'AI & ML Specialization',
  },
  {
    id: 'cloud-devops',
    sn: 3,
    code: 'ETCCCD403',
    category: 'Major',
    title: 'Cloud Computing & DevOps',
    shortTitle: 'Cloud & DevOps',
    ltp: '3-0-2',
    credits: 4,
    contactHours: '45 hrs',
    prerequisite: 'Programming concepts and CLI familiarity',
    perspective:
      'Covers cloud service & deployment models, virtualization, Docker containerization, Kubernetes basics, CI/CD pipelines, Infrastructure as Code (Terraform/CloudFormation), and live cloud monitoring across AWS, Azure, and GCP.',
    projectHighlight: 'Capstone: Full Lifecycle Cloud-Based SaaS Web App (Docker, Terraform, CI/CD & CloudWatch)',
    outcomes: [
      { id: 'CO1', text: 'Understand cloud fundamentals, service/deployment models, virtualization, and Docker.' },
      { id: 'CO2', text: 'Explain and apply DevOps principles including CI/CD pipeline practices.' },
      { id: 'CO3', text: 'Deploy and manage applications on major cloud platforms via automation & IaC.' },
      { id: 'CO4', text: 'Implement basic CI/CD pipelines for application build, testing, and deployment.' },
    ],
    units: [
      {
        number: 1,
        title: 'Foundations of Cloud',
        hours: 13,
        topics: [
          'Cloud definition, characteristics, benefits, challenges',
          'Service models (IaaS, PaaS, SaaS) & deployment models (Public, Private, Hybrid, Community)',
          'Cloud infrastructure: data centers, servers, storage, networking',
          'Major providers: AWS, Azure, GCP; security & compliance basics',
        ],
        useCase: 'Selecting the optimal cloud model for privacy-sensitive enterprise workloads.',
      },
      {
        number: 2,
        title: 'Virtualization, Containers, and Orchestration',
        hours: 12,
        topics: [
          'Hypervisors (Type 1 & 2) and Virtual Machines',
          'Containers vs VMs; Docker Engine, Dockerfile, Images, Docker Hub',
          'Kubernetes basics: Pods, Deployments, Services',
        ],
        useCase: 'Packaging apps in Docker images and scaling containers in Kubernetes.',
      },
      {
        number: 3,
        title: 'DevOps Principles and Practices',
        hours: 10,
        topics: [
          'DevOps culture & CALMS principles',
          'Lifecycle: Plan, Code, Build, Test, Release, Deploy, Operate, Monitor',
          'CI/CD with Jenkins / GitLab CI / GitHub Actions & Git workflows',
          'Infrastructure as Code (IaC): Terraform & CloudFormation',
        ],
        useCase: 'Automating build/test pipelines and provisioning infra via code.',
      },
      {
        number: 4,
        title: 'Cloud Deployment, Automation, and Monitoring',
        hours: 10,
        topics: [
          'Deploying on cloud using CLI and web consoles',
          'Configuration management basics: Ansible / Chef',
          'Cloud monitoring & logging: CloudWatch, Azure Monitor',
          'Basics of serverless computing',
        ],
        useCase: 'Automating staging environments with alert thresholds & auto-scaling.',
      },
    ],
    labs: [
      {
        id: 'cd-lab-1',
        title: 'Lab 1 — Cloud Foundations & Deployment Models',
        mappedCO: 'CO 1',
        objectives: [
          'Compare IaaS, PaaS, SaaS services across AWS, Azure, and GCP',
          'Map public, private, and hybrid deployment models to scenarios',
          'Identify GDPR, HIPAA, and ISO 27001 controls inside cloud consoles',
        ],
        scenario: 'IT consulting team selecting cloud architecture for a privacy-sensitive healthcare startup.',
        tools: ['AWS / Azure / GCP Free Tier', 'Provider Docs'],
      },
      {
        id: 'cd-lab-2',
        title: 'Lab 2 — Dockerizing & Isolated Multi-Container Apps',
        mappedCO: 'CO 2',
        objectives: [
          'Create Dockerfiles for a Node.js or Flask sample web app',
          'Push and pull container images from Docker Hub',
          'Configure env vars, port mappings, and multi-container Docker Compose',
        ],
        scenario: 'Onboarding a legacy app into portable containers across dev and staging.',
        tools: ['Docker', 'Docker Compose', 'Docker Hub'],
      },
      {
        id: 'cd-lab-3',
        title: 'Lab 3 — DevOps CI/CD Pipelines & IaC',
        mappedCO: 'CO 3',
        objectives: [
          'Configure GitFlow / Feature Branch strategy',
          'Automate build & test via GitHub Actions or Jenkins',
          'Write Terraform or CloudFormation script provisioning tagged EC2 VM',
          'Auto-deploy application on every push',
        ],
        tools: ['Git', 'GitHub Actions', 'Jenkins', 'Terraform / CloudFormation'],
      },
      {
        id: 'cd-lab-4',
        title: 'Lab 4 — Cloud Deployment & Auto-Scaling Monitor',
        mappedCO: 'CO 3',
        objectives: [
          'Deploy app to AWS EC2 or GCP Compute Engine via CLI',
          'Provision server and dependencies with Terraform or Ansible',
          'Enable CloudWatch / Azure Monitor logging and CPU auto-scaling alerts',
        ],
        scenario: 'SRE team monitoring a production API with automated error alerts and scaling.',
        tools: ['AWS/GCP CLI', 'Terraform', 'Ansible', 'CloudWatch / Azure Monitor'],
      },
      {
        id: 'cd-capstone',
        title: 'Capstone — Full Lifecycle Cloud Web App Delivery',
        mappedCO: 'CO 4',
        isCapstone: true,
        objectives: [
          'Design & document multi-tier SaaS architecture (frontend, backend, database)',
          'Containerize with Docker and push to container registry',
          'Automate infra provisioning via Terraform/CloudFormation',
          'Build automated CI/CD pipeline deploying to AWS/GCP/Azure',
          'Configure CloudWatch/Azure Monitor dashboards, alerts, backups & security docs',
        ],
        scenario: 'SaaS startup launching a production service end-to-end with IaC, CI/CD, and SRE dashboards.',
        tools: ['Docker', 'Terraform', 'GitHub Actions', 'AWS/GCP/Azure', 'CloudWatch'],
      },
    ],
    textbooks: [
      'Hurwitz, J. et al. Cloud Computing for Dummies. Wiley.',
      'Kim, G., Humble, J., Debois, P., & Willis, J. The DevOps Handbook. IT Revolution Press.',
    ],
    references: ['Hightower, K., Burns, B., & Beda, J. Kubernetes: Up and Running. O’Reilly Media.'],
    frameId: 'infinity',
    accentNote: 'Infrastructure & SRE',
  },
  {
    id: 'java-oop',
    sn: 4,
    code: 'ETCCJP404',
    category: 'Major',
    title: 'Object-Oriented Programming with Java',
    shortTitle: 'OOP with Java',
    ltp: '3-0-2',
    credits: 4,
    contactHours: '45 hrs',
    prerequisite: 'Basic programming concepts',
    perspective:
      'Hands-on Core Java mastery covering OOP principles, exception handling, multithreading & concurrency, file I/O, Collections & Streams API, and JDBC database-backed applications.',
    projectHighlight: 'Capstone: Online Library Management System with JDBC, Multithreading & Fine Logging',
    outcomes: [
      { id: 'CO1', text: 'Develop Java programs using fundamental constructs and OOP principles.' },
      { id: 'CO2', text: 'Handle exceptions, multithreading, and concurrency for efficient apps.' },
      { id: 'CO3', text: 'Use file handling and Java Collections Framework to manage data.' },
      { id: 'CO4', text: 'Implement database connectivity using JDBC for data-driven Java apps.' },
      { id: 'CO5', text: 'Build real-world Java applications following industry best practices.' },
    ],
    units: [
      {
        number: 1,
        title: 'Java Programming & OOP Principles',
        hours: 10,
        topics: [
          'JDK, JVM, JRE architecture, types, control flow, recursion',
          'Classes, objects, constructors, encapsulation, inheritance, polymorphism, abstraction',
          'Method overloading & overriding',
        ],
        useCase: 'Bank Account System & E-Commerce Product Catalog.',
      },
      {
        number: 2,
        title: 'Exception Handling, Multithreading & Concurrency',
        hours: 10,
        topics: [
          'try, catch, finally, throw, throws & custom exceptions',
          'Thread lifecycle, Thread vs Runnable, synchronization, wait/notify, deadlocks',
          'Executors Framework',
        ],
        useCase: 'Real-time Stock Price Updater & Concurrent ATM System.',
      },
      {
        number: 3,
        title: 'File Handling & Java Collections Framework',
        hours: 12,
        topics: [
          'FileReader, FileWriter, BufferedReader, Serialization & Deserialization',
          'ArrayList, LinkedList, HashMap, TreeSet',
          'Sorting, searching, Iterator & Streams API',
        ],
        useCase: 'Server Log File Analyzer & Persistent Contact Manager.',
      },
      {
        number: 4,
        title: 'JDBC & Real-World Java Applications',
        hours: 13,
        topics: [
          'JDBC API, drivers, MySQL/PostgreSQL connectivity',
          'Statement, PreparedStatement, CallableStatement, transactions & batching',
          'Optimization, coding standards, debugging & tuning',
        ],
        useCase: 'Employee Payroll System & Online Library Management.',
      },
    ],
    labs: [
      {
        id: 'java-lab-1',
        title: 'Lab 1 — Banking & Product Catalog OOP Systems',
        mappedCO: 'CO 1',
        objectives: [
          'Implement BankAccount with deposit(), withdraw(), checkBalance()',
          'Apply encapsulation, constructors, and method overloading',
          'Model Product pricing & stock updates with inheritance & polymorphism',
          'Demonstrate pass-by-value & recursion (factorial, interest)',
        ],
        tools: ['Java (JDK 17+)', 'IntelliJ IDEA / Eclipse'],
      },
      {
        id: 'java-lab-2',
        title: 'Lab 2 — Concurrent ATM Simulation',
        mappedCO: 'CO 2',
        objectives: [
          'Build multithreaded ATM handling concurrent access to shared BankAccount',
          'Prevent race conditions with synchronization',
          'Create custom exceptions (invalid PIN, insufficient balance)',
          'Use Executors & Thread.sleep() for realistic transaction timing',
        ],
        tools: ['Java Concurrency', 'Executors'],
      },
      {
        id: 'java-lab-3',
        title: 'Lab 3 — Contact Manager (Collections & File I/O)',
        mappedCO: 'CO 3',
        objectives: [
          'Store contacts using HashMap and List interfaces',
          'Persist data via serialization (.ser / .txt)',
          'Support search, delete, update & Stream API filtering/sorting',
        ],
      },
      {
        id: 'java-lab-4',
        title: 'Lab 4 — JDBC Payroll Management System',
        mappedCO: 'CO 3',
        objectives: [
          'Design relational employee & payroll schema in MySQL/PostgreSQL',
          'Implement CRUD with PreparedStatement and batch processing',
          'Handle commit/rollback transactions and performance tuning',
        ],
        tools: ['Java', 'MySQL / PostgreSQL', 'JDBC Driver', 'DBeaver'],
      },
      {
        id: 'java-capstone',
        title: 'Capstone — Online Library Management System',
        mappedCO: 'CO 4',
        isCapstone: true,
        objectives: [
          'Design OOP classes for Book, User, and Transaction',
          'Persist borrowing, return, and fine records in MySQL via JDBC',
          'Simulate multiple concurrent users borrowing books with multithreading',
          'Implement exception handling, overdue-fine file logging, and admin CLI',
        ],
        tools: ['Java 17+', 'JDBC', 'MySQL', 'Multithreading', 'File Logging'],
      },
    ],
    textbooks: [
      'Schildt, H. (2018). Java: The Complete Reference (11th ed.). McGraw Hill.',
      'Deitel, P. J., & Deitel, H. M. (2017). Java: How to Program (10th ed.). Pearson.',
    ],
    frameId: 'rain',
    accentNote: 'Core Java & JDBC',
  },
  {
    id: 'open-elective-2',
    sn: 5,
    code: 'OEC',
    category: 'OEC',
    title: 'Open Elective-II',
    shortTitle: 'Open Elective-II',
    ltp: '3-0-0',
    credits: 3,
    contactHours: '45 hrs',
    prerequisite: 'None (choose 1 of 5 electives from Innovation, Design & Society pool)',
    perspective:
      'Choose one elective from five interdisciplinary tracks blending creative coding, HCI/UX design, digital storytelling, sustainability, or no-code entrepreneurship.',
    projectHighlight: 'Select your elective track below to view its tailored capstone project & portfolio deliverables',
    outcomes: [
      { id: 'OEC', text: 'Select one of 5 interdisciplinary courses tailored to design, society, or innovation.' },
    ],
    units: [],
    labs: [],
    textbooks: ['Depends on your chosen Open Elective track (view full syllabus in the Elective Picker below).'],
    frameId: 'portrait',
    accentNote: 'Choose 1 of 5',
  },
  {
    id: 'communication-pd',
    sn: 6,
    code: 'AEC',
    category: 'AEC',
    title: 'Communication & Personality Development',
    shortTitle: 'Comm. & Personality',
    ltp: '2-0-0',
    credits: 2,
    contactHours: '30 hrs',
    prerequisite: 'None',
    perspective:
      'Sharpens public speaking, technical pitching, personality insight (Johari Window & MBTI), speed reading, business writing, and career readiness through resumes, video resumes, mock interviews, and portfolio building.',
    projectHighlight: 'Capstone: Career Readiness Suite (ATS Resume, Visume, Elevator Pitch & GitHub Portfolio)',
    outcomes: [
      { id: 'CO1', text: 'Improve public speaking and presentation skills to convey ideas confidently.' },
      { id: 'CO2', text: 'Apply communication frameworks to elevate oratory and written English.' },
      { id: 'CO3', text: 'Cultivate essential soft skills, teamwork, and leadership for workplaces.' },
    ],
    units: [
      {
        number: 1,
        title: 'Developing Self and Others',
        hours: 10,
        topics: [
          'Self-awareness & assessments: Johari Window, Myers-Briggs (MBTI)',
          'Self-management, self-esteem, self-efficacy',
          'Interpersonal skills, mindset, grit, and teamwork',
        ],
      },
      {
        number: 2,
        title: 'Enhancing Reading and Writing Skills',
        hours: 8,
        topics: [
          'Speed reading techniques for competitive exams',
          'Note-taking and critical analysis',
          'Paragraph, essay, summary, business letter & email writing',
        ],
      },
      {
        number: 3,
        title: 'Effective Communication & Public Speaking',
        hours: 12,
        topics: [
          'Communication barriers & overcoming stage fright',
          'Group discussions, extempore & TMAY ("Tell Me About Yourself") drills',
          'Oral & PPT presentation structure, body language, grooming',
        ],
      },
      {
        number: 4,
        title: 'Career Guide and Readiness',
        hours: 6,
        topics: [
          'Cover letter & ATS-friendly resume',
          'Elevator pitch & Video Resume (Visume)',
          'Networking, Group Discussion, Mock Interviews & Capstone Project',
        ],
      },
    ],
    labs: [
      {
        id: 'cpd-assess',
        title: 'Personality Assessment & Tech Writing Portfolio',
        mappedCO: 'CO 2 & CO 3',
        objectives: [
          'Complete MBTI & Johari Window reflective self-analysis',
          'Publish regular tech blog / LinkedIn posts on AI trends & hackathons',
          'Practice business letters, emails, and comprehension drills',
        ],
      },
      {
        id: 'cpd-capstone',
        title: 'Capstone — Career Readiness & Portfolio Suite',
        mappedCO: 'CO 1–CO 3',
        isCapstone: true,
        objectives: [
          'Craft ATS-friendly resume & targeted cover letter',
          'Record & critique short Video Resume (Visume) pitching AI/ML skills',
          'Deliver elevator pitch, mock interview & ML workflow demo deck',
          'Maintain GitHub portfolio with clean READMEs & contribution logs',
        ],
      },
    ],
    textbooks: [
      'Online platforms: IndiaBIX Aptitude, GeeksforGeeks Aptitude, HitBullsEye.',
    ],
    frameId: 'portrait',
    accentNote: 'Career & Oratory',
  },
  {
    id: 'competitive-coding-2',
    sn: 7,
    code: 'SEC',
    category: 'SEC',
    title: 'Competitive Coding - II',
    shortTitle: 'Competitive Coding II',
    ltp: '2-0-0',
    credits: 2,
    contactHours: '30 hrs',
    prerequisite: 'Competitive Coding-I, programming fundamentals & data structures',
    perspective:
      '20 structured hands-on problem-solving sessions mastering two-pointers, binary search on answers, binary trees, BSTs, HashMaps, sliding windows, and priority queues / heaps for technical interviews.',
    projectHighlight: 'Trackable 20-Session DSA Interview Readiness Problem Sheet (Arrays → Trees → Heaps)',
    outcomes: [
      { id: 'CO1', text: 'Apply advanced array, string, and sliding window algorithms.' },
      { id: 'CO2', text: 'Analyze and implement efficient HashMap, heap, and linked-structure solutions.' },
      { id: 'CO3', text: 'Evaluate tree traversal techniques to solve view, diameter, and BST problems.' },
    ],
    units: [],
    labs: [],
    codingSessions: [
      { id: 'cc-01', number: 1, title: 'Advance Array-I', hours: 2, problems: ['Two Sum', 'Best Time to Buy & Sell Stocks', 'Sort 0, 1 and 2 (Dutch Flag)'] },
      { id: 'cc-02', number: 2, title: 'Advance Array-II', hours: 2, problems: ['Container With Most Water', 'Merge Sorted Array', 'Trapping Rain Water'] },
      { id: 'cc-03', number: 3, title: 'Binary Search-I', hours: 2, problems: ['Lower / Upper Bound', 'Koko Eating Bananas', 'First Bad Version'] },
      { id: 'cc-04', number: 4, title: 'Binary Search-II', hours: 2, problems: ['Search in Rotated Sorted Array I', 'Search in Rotated Sorted Array II', 'Aggressive Cows'] },
      { id: 'cc-05', number: 5, title: 'Binary Tree Introduction', hours: 2, problems: ['Types of Trees', 'Binary Tree Implementation'] },
      { id: 'cc-06', number: 6, title: 'Binary Tree Traversal', hours: 2, problems: ['Preorder / Inorder / Postorder', 'Level Order', 'Morris Traversal'] },
      { id: 'cc-07', number: 7, title: 'Binary Tree-III', hours: 2, problems: ['Height of Tree', 'Same Tree', 'Symmetric Tree'] },
      { id: 'cc-08', number: 8, title: 'Binary Tree-IV', hours: 2, problems: ['Diameter of Tree', 'Path Sum', 'Left / Right View'] },
      { id: 'cc-09', number: 9, title: 'Binary Search Tree', hours: 2, problems: ['Implement BST', 'Check Valid BST'] },
      { id: 'cc-10', number: 10, title: 'BST Operations', hours: 2, problems: ['Sorted Array to BST', 'Delete Node in BST', 'Lowest Common Ancestor'] },
      { id: 'cc-11', number: 11, title: 'HashMap Introduction', hours: 2, problems: ['Implement HashMap (put, get, containsKey, keySet)'] },
      { id: 'cc-12', number: 12, title: 'HashMap-II', hours: 2, problems: ['Two Sum', 'Highest Frequency Character', 'Missing Number'] },
      { id: 'cc-13', number: 13, title: 'HashMap-III', hours: 2, problems: ['Intersection of Two Arrays', 'Set Matrix Zeroes', 'Valid Anagram'] },
      { id: 'cc-14', number: 14, title: 'HashMap / Sliding Window-I', hours: 2, problems: ['Longest Consecutive Sequence', 'Longest Substring w/o Repeating', 'Bulls and Cows'] },
      { id: 'cc-15', number: 15, title: 'HashMap / Sliding Window-II', hours: 2, problems: ['Largest Subarray w/ 0 Sum', 'Count of 0 Sum Subarrays', 'Largest Contiguous Subarray'] },
      { id: 'cc-16', number: 16, title: 'Priority Queue', hours: 2, problems: ['Implement Min & Max Heap'] },
      { id: 'cc-17', number: 17, title: 'Priority Queue-II', hours: 2, problems: ['In-place Heap Sort', 'Kth Largest Element', 'Kth Smallest Element'] },
      { id: 'cc-18', number: 18, title: 'Priority Queue-III', hours: 2, problems: ['Check Max Heap', 'Top K Frequent Elements', 'Sliding Window Maximum'] },
      { id: 'cc-19', number: 19, title: 'Review: Binary Tree & BST', hours: 2, problems: ['Sum of Leaves', 'Top View', 'Bottom View'] },
      { id: 'cc-20', number: 20, title: 'Review: HashMap & Sliding Window', hours: 2, problems: ['Find All Anagrams in String', 'Isomorphic Strings'] },
    ],
    textbooks: [
      'Cormen, T. H. et al. Introduction to Algorithms (CLRS).',
      'McDowell, G. L. Cracking the Coding Interview.',
      'Aziz, A., Lee, T.-H., & Prakash, A. Elements of Programming Interviews.',
    ],
    frameId: 'eyes',
    accentNote: '20 DSA Sessions',
  },
  {
    id: 'minor-project-2',
    sn: 8,
    code: 'ETCCPR405',
    altCodeNote: 'Detail sheet prints ETCCPR604',
    category: 'Project',
    title: 'Minor Project-II',
    shortTitle: 'Minor Project-II',
    ltp: '0-0-4',
    credits: 2,
    contactHours: '12–16 wks',
    prerequisite: 'Minor Project-I research & analysis phase',
    perspective:
      'Team-based (2–4 students) 14-week solution design, development, testing, and deployment managed and audited end-to-end through Projexa. Includes IEEE-formatted documentation, mid/final reviews, and scholarly output.',
    projectHighlight: '14-Week Team Prototype managed via Projexa · 100-Mark Phase A–D Evaluation Rubric',
    outcomes: [
      { id: 'LO1', text: 'Design and implement a working system/prototype (with code repository & design docs).' },
      { id: 'LO2', text: 'Apply testing methodologies and validate solution efficacy with results & demo.' },
      { id: 'LO3', text: 'Collaborate and manage tasks/milestones via Projexa activity logs.' },
      { id: 'LO4', text: 'Prepare professional IEEE-format final report, slide decks, and video demo.' },
      { id: 'LO5', text: 'Demonstrate ethical practices via Integrity Ledger & ethics declaration.' },
    ],
    units: [],
    labs: [
      {
        id: 'mp2-proj',
        title: 'Minor Project-II — Full 14-Week Delivery',
        mappedCO: 'LO1–LO5',
        isCapstone: true,
        objectives: [
          'Phase A (Weeks 1–2): 2pp Proposal + 5–7pp IEEE Detailed Design Doc',
          'Phase B (Week 5): Mid-term PPT (10–15 slides) + 3–5 min Demo Video',
          'Phase C (Week 12): Final Prototype, testing report, IEEE 2-col report (12–15pp) & Viva',
          'Phase D (Week 13): Scholarly manuscript submission or competition entry',
        ],
        rubric: [
          { label: 'Phase A · Proposal', weight: 20 },
          { label: 'Phase B · Mid-term', weight: 35 },
          { label: 'Phase C · Final', weight: 35 },
          { label: 'Phase D · Scholarly', weight: 10 },
        ],
      },
    ],
    textbooks: [
      'Projexa SOP (2025–26): Pass requirement ≥50% overall AND ≥40% in each of Phases A–C.',
    ],
    frameId: 'blindfold',
    accentNote: 'Team Build · Projexa',
  },
  {
    id: 'club-society',
    sn: 9,
    code: 'CS',
    category: 'CS',
    title: 'Club / Society',
    shortTitle: 'Club / Society',
    ltp: '1-0-0',
    credits: 1,
    contactHours: 'Semester',
    prerequisite: 'Active student enrollment',
    perspective:
      'Co-curricular engagement credit recognizing active participation in campus technical clubs, AI/ML communities, coding societies, hackathons, or cultural leadership throughout Semester IV.',
    projectHighlight: 'Track society events, hackathon submissions, workshops led, or community contributions',
    outcomes: [
      { id: 'CS1', text: 'Collaborate outside the classroom via technical or creative societies.' },
      { id: 'CS2', text: 'Document event participation, workshops, or peer mentorship reflections.' },
    ],
    units: [],
    labs: [
      {
        id: 'cs-activity',
        title: 'Club / Society Participation Log',
        mappedCO: 'CS1–CS2',
        objectives: [
          'Join or lead a campus AI/ML, coding, design, or cultural society',
          'Participate in hackathons, peer workshops, or demo nights',
          'Submit semester participation evidence for the 1-credit evaluation',
        ],
      },
    ],
    textbooks: ['No prescribed textbook — evaluated on verified participation & contributions.'],
    frameId: 'rain',
    accentNote: 'Co-Curricular',
  },
];

export const BASE_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-ntt-capstone',
    courseId: 'nand-to-tetris-2',
    courseCode: 'ETCCNT401',
    courseTitle: 'Nand to Tetris-II',
    title: 'Full-Stack Jack Game / GUI App on Hack VM',
    type: 'Capstone',
    summary:
      'Build an entire software stack (VM translator, two-phase Jack compiler, and OS subset) and ship a playable cross-compiled game such as Hack-Paint, Breakout, or 2048.',
    deliverables: [
      'Stack VM Translator v1.0 & v2.0 with CI regression tests',
      'Jack Compiler (tokenizer, LL(1) parser, AST, VM emission, optimization)',
      'OS classes: Memory, String, Screen, Math, Keyboard, Sys',
      'GitHub repo + 5-min video demo + technical report + CPU FPS profile',
    ],
    tools: ['Jack Language', 'Hack ASM', 'Make / CMake', 'Git & CI', 'CPU Emulator'],
    mappedCO: 'CO 4',
    rubric: [
      { label: 'Correctness', weight: 35 },
      { label: 'Performance', weight: 15 },
      { label: 'Code Quality', weight: 15 },
      { label: 'Innovation', weight: 15 },
      { label: 'Demo & Docs', weight: 20 },
    ],
  },
  {
    id: 'proj-ntt-compiler',
    courseId: 'nand-to-tetris-2',
    courseCode: 'ETCCNT401',
    courseTitle: 'Nand to Tetris-II',
    title: 'Two-Phase Jack Compiler & TetrisCore Integration',
    type: 'Lab Project',
    summary:
      'Engineering milestone spanning Labs 3–4: XML/JSON tokenizer, recursive-descent AST builder, symbol table, peephole push/pop optimizer, and compiling TetrisCore.jack.',
    deliverables: [
      'XML & JSON token streams + AST pretty-printer',
      'Semantic type & arity checker',
      'Redundant push-pop elimination & memory fragmentation analysis',
    ],
    tools: ['LL(1) Parser', 'Symbol Tables', 'AST', 'VM Bytecode'],
    mappedCO: 'CO 3',
  },
  {
    id: 'proj-aml-churn',
    courseId: 'advanced-ml',
    courseCode: 'ETMLML402',
    courseTitle: 'Advanced Machine Learning',
    title: 'Predicting Customer Churn (End-to-End ML Workflow)',
    type: 'Capstone',
    summary:
      'Tackle a large, noisy telecom dataset with class imbalance and high-cardinality features—from MICE/missForest imputation and Isolation Forest outlier handling to Optuna-tuned ensembles and SHAP dashboards.',
    deliverables: [
      'Clean feature engineering pipeline (MICE, missForest, LOF, IForest)',
      'Random Forest, XGBoost & CatBoost models tuned with Optuna',
      'PR-AUC, ROC-AUC, Gain/Lift charts & SHAP explainability report',
      'Interactive Plotly / Bokeh stakeholder analytics dashboard',
    ],
    tools: ['Python', 'scikit-learn', 'XGBoost', 'CatBoost', 'Optuna', 'SHAP', 'Plotly'],
    mappedCO: 'CO 1–CO 5',
  },
  {
    id: 'proj-cloud-saas',
    courseId: 'cloud-devops',
    courseCode: 'ETCCCD403',
    courseTitle: 'Cloud Computing & DevOps',
    title: 'Full Lifecycle Cloud-Based SaaS Web Delivery',
    type: 'Capstone',
    summary:
      'Architect, containerize, automate, deploy, and monitor a multi-tier SaaS web app (frontend, backend, database) on AWS, GCP, or Azure using Infrastructure as Code and automated CI/CD.',
    deliverables: [
      'Multi-tier cloud architecture & compliance/backup documentation',
      'Dockerfiles, Docker Compose & container registry images',
      'Terraform / CloudFormation IaC scripts',
      'GitHub Actions / Jenkins CI/CD pipeline + CloudWatch/Azure Monitor alerts',
    ],
    tools: ['Docker', 'Terraform', 'GitHub Actions', 'AWS / GCP / Azure', 'CloudWatch'],
    mappedCO: 'CO 4',
  },
  {
    id: 'proj-java-library',
    courseId: 'java-oop',
    courseCode: 'ETCCJP404',
    courseTitle: 'OOP with Java',
    title: 'Online Library Management System (Full Java Stack)',
    type: 'Capstone',
    summary:
      'Multi-user library platform modeling Book, User, and Transaction objects backed by MySQL via JDBC, concurrent borrowing threads, custom exceptions, overdue fine logs, and an admin CLI.',
    deliverables: [
      'Normalized MySQL schema & JDBC PreparedStatement CRUD layer',
      'Multithreaded concurrent borrowing simulation',
      'Overdue fine calculator with file logging & custom exceptions',
      'Admin CLI interface following Java coding standards',
    ],
    tools: ['Java 17+', 'JDBC', 'MySQL', 'Multithreading', 'Executors'],
    mappedCO: 'CO 4',
  },
  {
    id: 'proj-java-atm',
    courseId: 'java-oop',
    courseCode: 'ETCCJP404',
    courseTitle: 'OOP with Java',
    title: 'Concurrent ATM & JDBC Payroll Mini-Systems',
    type: 'Lab Project',
    summary:
      'Hands-on concurrency and database labs: synchronized ATM transactions with custom exceptions (Lab 2), serialized HashMap Contact Manager (Lab 3), and transactional Payroll DB (Lab 4).',
    deliverables: [
      'Thread-safe ATM simulator eliminating race conditions',
      'Persistent Contact Manager with Streams API search',
      'Batch-processed Payroll JDBC module with commit/rollback',
    ],
    tools: ['Java', 'Synchronization', 'Streams API', 'PostgreSQL / MySQL'],
    mappedCO: 'CO 2 & CO 3',
  },
  {
    id: 'proj-minor-2',
    courseId: 'minor-project-2',
    courseCode: 'ETCCPR405',
    courseTitle: 'Minor Project-II',
    title: '14-Week Team Prototype (Audited on Projexa)',
    type: 'Minor Project',
    summary:
      'Collaborative team build (2–4 students) moving from Proposal and IEEE Design Doc to a tested working prototype, final viva, and scholarly manuscript or competition submission.',
    deliverables: [
      '2pp Project Proposal & 5–7pp IEEE Design Document',
      'Mid-term Deck (10–15 slides) + 3–5 min Demo Video',
      'IEEE 2-column Final Report (12–15pp) & Working Code Repository',
      'Scholarly output / competition submission PDF',
    ],
    tools: ['Projexa', 'Git', 'IEEE LaTeX/Docs', 'Integrity Ledger'],
    mappedCO: 'LO 1–LO 5',
    rubric: [
      { label: 'Phase A · Proposal', weight: 20 },
      { label: 'Phase B · Mid-term', weight: 35 },
      { label: 'Phase C · Final', weight: 35 },
      { label: 'Phase D · Scholarly', weight: 10 },
    ],
  },
  {
    id: 'proj-cpd-career',
    courseId: 'communication-pd',
    courseCode: 'AEC',
    courseTitle: 'Communication & Personality Dev.',
    title: 'Career Readiness Suite & Technical Portfolio',
    type: 'Portfolio',
    summary:
      'Complete professional identity package uniting personality self-analysis, public speaking pitches, video resume, ATS resume, and a documented GitHub portfolio.',
    deliverables: [
      'ATS-friendly resume & targeted cover letter',
      'Short Video Resume (Visume) pitching AI/ML projects',
      'Johari Window & MBTI reflective essay',
      'GitHub READMEs, tech blog / LinkedIn posts & mock interview review',
    ],
    tools: ['GitHub README', 'Video Pitch', 'LinkedIn', 'Slide Deck'],
    mappedCO: 'CO 1–CO 3',
  },
  // Open Elective Capstones (tagged with isElectiveId so UI highlights user's selected elective)
  {
    id: 'proj-oec-creative',
    courseId: 'open-elective-2',
    courseCode: 'OEC-1',
    courseTitle: 'Open Elective-II · Creative Coding',
    title: 'Generative Art Piece & Online Exhibition',
    type: 'Elective Capstone',
    summary:
      'Create an expressive interactive sketch using randomness, Perlin noise, fractals, or audio synesthesia in p5.js and present it in an accessible online portfolio.',
    deliverables: ['Interactive p5.js art sketch', 'Artistic intent & code write-up', 'Online exhibition portfolio'],
    tools: ['p5.js', 'JavaScript', 'Web Audio', 'Algorithms'],
    mappedCO: 'CO 2–CO 5',
    isElectiveId: 'oec-creative-coding',
  },
  {
    id: 'proj-oec-hci',
    courseId: 'open-elective-2',
    courseCode: 'OEC-2',
    courseTitle: 'Open Elective-II · HCI & UX',
    title: 'Clickable Figma Prototype & Usability Study',
    type: 'Elective Capstone',
    summary:
      'Execute a full human-centered design sprint from interviews and personas to wireframes, high-fidelity Figma prototypes, heuristic audits, and A/B test insights.',
    deliverables: ['Research personas & storyboards', 'High-fi clickable Figma prototype', 'Usability evaluation report'],
    tools: ['Figma', 'User Testing', 'Heuristics', 'A/B Analytics'],
    mappedCO: 'CO 2–CO 5',
    isElectiveId: 'oec-hci-ux',
  },
  {
    id: 'proj-oec-story',
    courseId: 'open-elective-2',
    courseCode: 'OEC-3',
    courseTitle: 'Open Elective-II · Digital Storytelling',
    title: 'Published Story-Driven Multimedia Piece',
    type: 'Elective Capstone',
    summary:
      'Craft and publish a high-impact narrative campaign combining visual infographics, video animation, or a scripted podcast episode with a rollout strategy.',
    deliverables: ['Storyboard & narrative arc', 'Infographics / video / podcast episode', 'Platform distribution strategy'],
    tools: ['Canva', 'Adobe Spark', 'Podcast Studio', 'YouTube'],
    mappedCO: 'CO 2–CO 5',
    isElectiveId: 'oec-storytelling',
  },
  {
    id: 'proj-oec-sustain',
    courseId: 'open-elective-2',
    courseCode: 'OEC-4',
    courseTitle: 'Open Elective-II · Sustainable Tech',
    title: 'UN SDG Tech-for-Good Solution & Pitch',
    type: 'Elective Capstone',
    summary:
      'Frame a real-world environmental or social challenge using systems thinking and pitch a responsible AI/IoT/blockchain prototype aligned with UN SDGs.',
    deliverables: ['Stakeholder empathy & footprint analysis', 'Theory of change canvas', 'Prototype pitch deck'],
    tools: ['UN SDGs', 'Design Thinking', 'Impact Modeling'],
    mappedCO: 'CO 3–CO 5',
    isElectiveId: 'oec-sustainability',
  },
  {
    id: 'proj-oec-mvp',
    courseId: 'open-elective-2',
    courseCode: 'OEC-5',
    courseTitle: 'Open Elective-II · No-Code MVP',
    title: 'Live No-Code Startup MVP & Demo Day Pitch',
    type: 'Elective Capstone',
    summary:
      'Validate a startup idea with early adopters, build a functional MVP in Bubble/Glide/Adalo/Webflow, track lean KPIs, and pitch on Demo Day.',
    deliverables: ['Lean & Value Prop Canvas', 'Live No-Code MVP app', 'User feedback log & pitch deck'],
    tools: ['Bubble', 'Glide', 'Adalo', 'Webflow'],
    mappedCO: 'CO 1–CO 5',
    isElectiveId: 'oec-entrepreneurship',
  },
];
