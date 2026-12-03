export const CANDIDATE = {
  name: 'Arun Ramasamy',
  brandTag: 'AR/dev',
  initials: 'AR',
  role: 'Software Engineer | Frontend & Full Stack Development | AI-Powered Applications',
  employer: 'Resulticks Edge Solutions Pvt. Ltd.',
  tenure: 'April 2024 – September 2026',
  rotatingRoles: [
    'Software Engineer',
    'Frontend Engineer',
    'Full Stack Developer',
    'React & Next.js Developer',
    'AI Application Engineer',
    'Forward Deployed Engineer',
    'Cloud & DevOps Enthusiast',
  ],
  experienceSummary:
    "I'm Arun Ramasamy, a Software Engineer with nearly 3 years of frontend-focused product development experience at Resulticks—building React.js and TypeScript interfaces, AI assistant integrations, full-stack personal projects in Next.js, and hands-on cloud & DevOps workflows.",
  engineeringPillars: [
    { label: 'Software Engineer', value: 'Nearly 3 Yrs Product Dev · Resulticks' },
    { label: 'Product Builder', value: 'Enterprise (Genie, RESUL) + Nexus' },
    { label: 'Modern Stack', value: 'React · Next.js · TS · AI & Cloud Learning' },
  ],
  pills: [
    { label: 'Open to Relocation (India)', variant: 'green' },
    { label: 'Immediate Joiner', variant: 'purple' },
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/arun-ramasamy-033544247',
    github: 'https://github.com/Arun-SoftwareDeveloper',
    portfolio: 'https://ardevreact.netlify.app',
    email: 'arunramasamy46@gmail.com',
    phone: '+91 6381873526',
    resume: '/resume.pdf',
  },
};

export const PROJECTS = [
  {
    id: 'genie',
    title: 'Genie',
    subtitle: 'AI assistant product — React-based assistant UIs, voice-mode client, WebSocket connectivity & vertical demos.',
    badge: 'PROFESSIONAL · RESULTICKS',
    badgeType: 'pro',
    iconType: 'genie',
    iconGradient: 'bg-gradient-to-br from-[#1890FF] to-[#096DD9] shadow-[0_8px_20px_rgba(24,144,255,0.25)]',
    tags: ['React.js', 'WebSockets', 'Voice Client', 'REST API'],
    ctaLabel: 'Explore Project',
    details: {
      context: 'Resulticks Edge Solutions Pvt. Ltd. · AI Assistant Product',
      overview:
        'Contributed React-based AI assistant interfaces, voice-mode client integration, real-time WebSocket connectivity, and AI-assisted frontend workflows for enterprise demonstrations across Banking, Retail, and Telecommunications.',
      highlights: [
        'Developed modular React interfaces and conversational components supporting live dialogue and real-time state updates.',
        'Integrated Socket.IO WebSocket connections for bidirectional messaging between frontend interfaces and backend services.',
        'Implemented audience segmentation and multi-channel campaign blast workflows with form validation, client-side caching, and error handling.',
        'Built voice interaction controls and configuration-key-based embedding workflows for integration across client web properties.',
        'Delivered tailored solution demonstrations across Banking, Retail, and Telecommunications domains.',
      ],
      stack: ['React.js', 'Socket.IO', 'WebSockets', 'Voice Client', 'REST APIs'],
      architectureFlow: [
        'React Assistant UI',
        'Voice-Mode Client',
        'Reusable Socket Adapter',
        'Banking / Retail / Telecom Demos',
      ],
      challenges: [
        'Handled WebSocket reconnection, stream state transitions, and audio client lifecycle without dropping active UI context.',
        'Abstracted socket and REST setup into a reusable frontend connectivity package to eliminate duplicate integration code across modules.',
      ],
    },
  },
  {
    id: 'resul',
    title: 'RESUL',
    subtitle: 'Enterprise platform — Account Setup, multi-tenant configuration, RBAC workflows & company hierarchy.',
    badge: 'PROFESSIONAL · RESULTICKS',
    badgeType: 'pro',
    iconType: 'resul',
    iconGradient: 'bg-gradient-to-br from-[#FF9933] to-[#E05600] shadow-[0_8px_20px_rgba(255,122,0,0.25)]',
    tags: ['React.js', 'ES6+', 'RBAC UI', 'Form Validation'],
    ctaLabel: 'Explore Project',
    details: {
      context: 'Resulticks Edge Solutions Pvt. Ltd. · Enterprise Product',
      overview:
        'Owned frontend implementation for Account Setup and Preferences modules—supporting enterprise account configuration, user management, company hierarchy interfaces, RBAC-related workflows, and subscription-tier settings.',
      highlights: [
        'Led frontend development of Account Setup and Preferences, delivering modular enterprise configuration panels, preference controls, and platform defaults.',
        'Developed reusable components for organizational hierarchy mapping, user management, and granular RBAC permission matrices.',
        'Implemented dynamic subscription-tier interfaces to conditionally display features and administrative controls based on account entitlements.',
        'Integrated REST APIs with backend microservices and investigated payload mismatches using Postman and Chrome DevTools alongside QA teams.',
      ],
      stack: ['React.js', 'JavaScript ES6+', 'Redux / State Mgmt', 'Postman', 'Chrome DevTools'],
      architectureFlow: [
        'Account Setup & Hierarchy UI',
        'RBAC & Tenant Rules',
        'Form Validation Layer',
        'Postman-Verified REST APIs',
      ],
      challenges: [
        'Modelled nested company hierarchy rules and subscription-gated preferences while keeping UI components decoupled from raw API payloads.',
        'Eliminated production edge-case mismatches by validating request/response schemas end-to-end with Postman and DevTools.',
      ],
    },
  },
  {
    id: 'nexus',
    title: 'Nexus',
    subtitle: 'E-commerce Platform & Admin Console — full-stack RBAC, database integration & cloud experimentation.',
    badge: 'PERSONAL ENGINEERING PROJECT',
    badgeType: 'personal',
    iconType: 'nexus',
    iconGradient: 'bg-gradient-to-br from-[#10B981] to-[#059669] shadow-[0_8px_20px_rgba(16,185,129,0.25)]',
    tags: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB Atlas'],
    ctaLabel: 'View Architecture & Code',
    repoUrl: 'https://github.com/Arun-SoftwareDeveloper',
    details: {
      context: 'Personal Engineering Project · Full-Stack & Cloud Practice',
      overview:
        'Built an end-to-end full-stack e-commerce platform and administrative console independently to practise application architecture, reusable UI, MongoDB Atlas persistence, JWT/RBAC authentication, and ongoing cloud/DevOps workflows.',
      highlights: [
        'Designed the full-stack application with Next.js, TypeScript, Node.js, Express.js, and MongoDB Atlas.',
        'Implemented JWT authentication and Role-Based Access Control (RBAC) for admin inventory, order, and user workflows.',
        'Structured reusable UI components with Tailwind CSS and clean RESTful API endpoints.',
        'Used as a hands-on sandbox for containerisation, CI/CD pipelines, and cloud deployment practice.',
      ],
      stack: ['Next.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Tailwind CSS'],
      architectureFlow: [
        'Next.js + TypeScript UI',
        'JWT & RBAC Middleware',
        'Express.js REST API',
        'MongoDB Atlas + Cloud Sandbox',
      ],
      challenges: [
        'Enforced consistent RBAC guards across both Next.js client routes and Express.js API middleware using JWT verification.',
        'Kept storefront catalog state and admin inventory mutations synchronised through clean REST contracts and structured validation.',
      ],
    },
  },
];

export const EXPERIENCE = {
  company: 'Resulticks Edge Solutions Pvt. Ltd.',
  role: 'Software Engineer (Frontend-Focused Product Engineering)',
  period: 'April 2024 – September 2026',
  summary:
    'Nearly 3 years of frontend-focused product development—delivering React-based enterprise configuration modules, Genie AI assistant interfaces, voice-mode socket connectivity, and cross-vertical customer demos.',
  pillars: [
    {
      title: 'Genie AI Interfaces & Voice Client',
      description:
        'Built modular React conversational interfaces, Socket.IO bidirectional messaging, voice controls, and configuration-key-based embedding workflows across Banking, Retail, and Telecommunications demos.',
    },
    {
      title: 'RESUL Account Setup & Entitlements',
      description:
        'Led Account Setup and Preferences frontend development—delivering organizational hierarchy mapping, granular RBAC permission matrices, and dynamic subscription-tier entitlement controls.',
    },
    {
      title: 'API Integration & Sprint Reliability',
      description:
        'Integrated REST APIs with backend microservices, debugged payload mismatches using Postman and Chrome DevTools, and shipped sprint enhancements alongside QA and engineering teams.',
    },
  ],
};

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Alagappa University (Distance Education)',
    period: '2025 – 2027',
  },
  {
    degree: 'Bachelor of Science in Information Technology (BSc IT)',
    institution: 'Devanga Arts College',
    period: 'Jun 2019 – May 2022',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    filterGroup: 'production',
    title: 'Frontend Engineering',
    badge: 'Professional Experience',
    scopeDescription: 'Core production stack used daily across Resulticks enterprise products and personal builds.',
    badgeStyle: 'bg-[#ECFDF3] text-[#027A48] border-[#A6F4C5]',
    skills: [
      'React.js / React 19',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5 & CSS3',
      'Tailwind CSS',
      'Bootstrap',
      'Framer Motion',
      'Redux Toolkit',
      'Zustand',
      'Context API',
      'Responsive Design',
      'Reusable Components',
      'Error Boundaries',
      'Client-Side Caching',
    ],
  },
  {
    id: 'backend',
    filterGroup: 'projects',
    title: 'Backend & Databases',
    badge: 'Hands-on Project Experience',
    scopeDescription: 'Applied in full-stack personal projects like Nexus and microservice API integration.',
    badgeStyle: 'bg-[#EFF8FF] text-[#175CD3] border-[#B2DDFF]',
    skills: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'JWT Authentication',
      'RBAC',
      'Middleware & CRUD',
      'MongoDB / Atlas',
      'SQL',
      'Schema & Indexing',
      'WebSockets',
      'Socket.IO',
    ],
  },
  {
    id: 'ai',
    filterGroup: 'ai',
    title: 'AI & Agentic Systems',
    badge: 'Product UI & Active Learning',
    scopeDescription: 'Production UI/socket integration for Genie combined with RAG, agent workflows & evaluation.',
    badgeStyle: 'bg-[#F3EEFF] text-[#6927FF] border-[#D9C6FF]',
    skills: [
      'LLM & AI API Integration',
      'RAG & Chunking',
      'Embeddings & Vectors',
      'Semantic Search',
      'Prompt & Context Mgmt',
      'Tool & Function Calling',
      'Agent Workflows & Memory',
      'Guardrails & Evaluation',
    ],
  },
  {
    id: 'devops',
    filterGroup: 'learning',
    title: 'System Design, Cloud & Tools',
    badge: 'Working Knowledge & Learning',
    scopeDescription: 'Daily tools (Cursor, Antigravity, Vite, Agile/Scrum); Docker, K8s, AWS & System Design in active learning.',
    badgeStyle: 'bg-[#FFFAEB] text-[#B54708] border-[#FEDF89]',
    skills: [
      'HLD / LLD & Microservices',
      'Event-Driven & Outbox',
      'Redis, Retries & Scaling',
      'Rate Limiting & LB',
      'Docker & Compose',
      'Kubernetes & AWS (Learning)',
      'CI/CD, Linux & Git Bisect',
      'Cursor & Claude Code',
      'Google Antigravity',
      'ChatGPT & Gemini',
      'Postman, DevTools & Vite',
      'HTTP/HTTPS & Agile/Scrum',
    ],
  },
];

export const ENGINEERING_PROCESS = [
  {
    step: '01',
    title: 'Discovery',
    subtitle: 'Requirements & API Contracts',
    description:
      'Review user workflows, edge cases, and REST/WebSocket specifications using Postman and browser DevTools before writing UI code.',
  },
  {
    step: '02',
    title: 'Modular Architecture',
    subtitle: 'Component & State Design',
    description:
      'Design clean component boundaries, predictable state stores (Redux/Zustand), and reusable API or socket connectivity packages.',
  },
  {
    step: '03',
    title: 'AI-Assisted Dev',
    subtitle: 'Review & Verification',
    description:
      'Use AI coding tools (Cursor, Claude Code, ChatGPT, Gemini) for rapid prototyping, followed by manual code reviews, integration checks, and regression testing.',
  },
  {
    step: '04',
    title: 'Production Hardening',
    subtitle: 'Reliability & Polish',
    description:
      'Verify responsive layouts, network error recovery states, schema validation, and accessibility across desktop and mobile viewports.',
  },
];

export const LEARNING_ITEMS = [
  {
    title: 'System Design & Frontend Scalability',
    status: 'Currently Learning',
    description:
      'Practising client-side caching, state boundaries, API resilience patterns, and scalable real-time UI architecture.',
  },
  {
    title: 'RAG & Vector Embeddings',
    status: 'Currently Learning',
    description:
      'Exploring retrieval-augmented generation workflows, tool calling patterns, chunking strategies, and context management.',
  },
  {
    title: 'Cloud, AWS & Containers',
    status: 'Currently Learning',
    description:
      'Building hands-on familiarity with Linux, Docker containerisation, AWS EC2, S3, and cloud application deployment.',
  },
  {
    title: 'Kubernetes, CI/CD & Next.js RSC',
    status: 'Hands-on Practice',
    description:
      'Practising Kubernetes container orchestration, GitHub Actions CI/CD pipelines, and Next.js App Router / Server Components.',
  },
];
