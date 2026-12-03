/**
 * ARIA (Arun's Representative & Intelligent Assistant) Knowledge Base & Intelligence Engine
 * Grounded strictly in Arun Ramasamy's genuine professional background:
 * - 2.6 Years at Resulticks Edge Solutions
 * - React.js, JavaScript (ES6+), HTML5, CSS3, Tailwind, Bootstrap
 * - 10+ Multi-Industry Product Demos (Banking, Retail, Healthcare, Telco)
 * - Genie AI Product Platform Connectivity & Cursor AI Workflows
 * - Node.js, Express.js, MongoDB, Next.js, and TypeScript project capabilities
 * - MCA Student at Alagappa University (2025–Present)
 * - Full-time availability across India (Bangalore, Hyderabad, Pune, Mumbai, Remote & Relocation)
 */

import { personalInfo } from '../data/portfolioData';

// Top-level recruiter interactive suggestion chips (exact user specification)
export const SUGGESTED_QUESTIONS = [
  "Who is Arun?",
  "Technical Skills",
  "Professional Experience",
  "Explore Projects",
  "AI Product Experience",
  "Why Hire Arun?",
  "Download Resume",
  "Contact Developer"
];

// Rich, accurate, recruiter-tailored knowledge base
const KNOWLEDGE_BASE = [
  {
    id: "who_is_arun",
    triggers: [
      "who is arun", "who is arun?", "who are you", "who are you?", "tell me about arun", 
      "background", "summary", "profile", "overview", "intro", "introduction", "10-second summary", 
      "quick intro", "about arun"
    ],
    response: `**Arun Ramasamy** is a versatile **Software Engineer** with **${personalInfo.experienceYears} years** of enterprise engineering experience at Resulticks Edge Solutions.
    
• **Core Foundation:** Architecting high-performance, accessible, and responsive user interfaces with **React.js**, **modern JavaScript (ES6+)**, custom hooks, and robust REST API integrations.
• **Enterprise Deliveries:** Contributed to Resulticks' Customer Engagement admin console (account management, user permission hierarchies, campaign setups) and engineered **10+ multi-industry client demos**.
• **AI Engineering & Connectivity:** Contributed to platform connectivity for **Genie AI** and leverages **Cursor AI & Claude Code** workflows for high-velocity software engineering.
• **Full-Stack & Backend:** Built verified full-stack applications with **Node.js**, **Express.js**, **MongoDB**, **Next.js App Router**, and **TypeScript**.
• **Cloud & DevOps Practice Labs:** Actively practicing containerization with **Docker & Docker Compose**, plus **Linux & AWS EC2/S3** infrastructure.
• **Academic Credentials:** Pursuing **Master of Computer Applications (MCA)** at **Alagappa University** (2025–Present) • BS in IT (CGPA: 7.5).
• **Nationwide Availability:** Immediate to 15-day joining. Open to relocation across India (Bangalore, Hyderabad, Pune, Mumbai, Delhi-NCR) and remote roles.`,
    action: { type: "NAVIGATE", target: "about", label: "View About Section" },
    followUps: ["Why Hire Arun?", "Recruiter Role Match", "Command Center Lifecycle", "Download Resume"]
  },
  {
    id: "command_center",
    triggers: [
      "command center", "lifecycle", "delivery pipeline", "how do you build", "process", 
      "workflow", "8 stages", "pipeline", "engineering command center"
    ],
    response: `**Arun's 8-Stage Software Delivery Command Center:**

1. **Stage 01 — Problem Understanding:** Deconstructing requirements, edge cases, and user journeys.
2. **Stage 02 — Product Architecture:** Component hierarchies, TypeScript contracts, and state boundaries.
3. **Stage 03 — Frontend Engineering (2.6 Yrs Core):** React 18, Tailwind, accessible forms, custom hooks.
4. **Stage 04 — Backend & DB Integration:** Express REST APIs, JWT authentication, and MongoDB schemas.
5. **Stage 05 — AI-Assisted Workflows:** Cursor AI, Claude Code, and Genie AI platform connectivity.
6. **Stage 06 — Containerization (Practice Lab):** Multi-service Docker & Docker Compose stacks.
7. **Stage 07 — Cloud Deployment (Practice Lab):** Linux administration, AWS EC2, S3 static assets, Netlify.
8. **Stage 08 — Testing & Observability:** Error boundaries, zero-crash guarantees, and performance tuning.`,
    action: { type: "NAVIGATE", target: "command-center", label: "Explore Command Center" },
    followUps: ["Recruiter Role Match", "Technical Skills", "Why Hire Arun?"]
  },
  {
    id: "recruiter_role_match",
    triggers: [
      "role match", "target roles", "roles", "what roles", "open opportunities", "full stack engineer", 
      "fde", "forward deployed", "frontend engineer", "software engineer", "devops role"
    ],
    response: `**Target Opportunities & Candidate Fit:**

Arun positions as a unified **Software Engineer** optimized for:
• **Full Stack Engineer:** React frontend + Node/Express backend + MongoDB persistence.
• **Software Engineer (Generalist):** Product features, API contracts, cross-system integrations.
• **React.js / Next.js Engineer:** 2.6 yrs deep production experience, hooks, App Router layouts.
• **Forward Deployed Engineer (FDE):** Customer requirement translation, rapid prototyping, 10+ demos.
• **AI Application Engineer:** Genie AI connectivity, prompt interfaces, AI agent-assisted development.
• **Cloud & DevOps Practice:** Hands-on labs in Linux, Docker, Docker Compose, AWS EC2/S3.`,
    action: { type: "NAVIGATE", target: "role-explorer", label: "Open Recruiter Role Explorer" },
    followUps: ["Why Hire Arun?", "Download Resume", "Contact Developer"]
  },
  {
    id: "technical_skills",
    triggers: [
      "technical skills", "skills", "tech stack", "technologies", "frontend skills", "javascript", 
      "react", "react.js", "html", "css", "tailwind", "bootstrap", "redux", "zustand", 
      "typescript", "next.js", "node.js", "express", "mongodb", "tooling"
    ],
    response: `**Arun's Technical Skillset & Production Competencies:**

• **Core Frontend Specialization (Professional 2.6 Years):**
  – **React.js:** Functional components, Custom Hooks (state/effects/refs), Context API, component lifecycles, virtual DOM reconciliation, performance optimization.
  – **JavaScript (ES6+):** Closures, Promises, Async/Await, Event Loop fundamentals, Array/Object methods, DOM manipulation, modular architecture.
  – **Styling & Responsive UI:** HTML5 semantic markup, CSS3 (Flexbox & CSS Grid), Tailwind CSS, Bootstrap, mobile-first design systems.
• **State Management:** React Context API, Redux Toolkit, and practical familiarity with lightweight Zustand stores.
• **Full-Stack & Backend (Projects & Certified Training):**
  – **Node.js & Express.js:** RESTful API routing, middleware, request validation, error handling.
  – **MongoDB & Mongoose:** Schema design, CRUD operations, database persistence.
  – **Next.js & TypeScript:** App Router, server/client components, TypeScript typed interfaces and props.
• **Developer Tooling & AI:**
  – Git, GitHub, Cursor AI workflows, Postman, Vite, Chrome DevTools, Netlify.`,
    action: { type: "NAVIGATE", target: "skills", label: "Inspect Skills Matrix" },
    followUps: ["Professional Experience", "Explore Projects", "Why Hire Arun?", "AI Product Experience"]
  },
  {
    id: "professional_experience",
    triggers: [
      "professional experience", "experience", "resulticks", "work experience", "career", 
      "job history", "company", "role", "work", "responsibilities"
    ],
    response: `**Professional Experience at Resulticks Edge Solutions Private Limited:**
*(April 2024 – September 2026 • 2.6 Years • Associate Software Engineer / Frontend Developer)*

• **Customer Engagement Admin Console:** Developed and maintained core interface modules, including account provisioning, user management, complex permission hierarchies, and campaign configuration flows.
• **Enterprise Component Architecture:** Built reusable, modular UI components using React.js, JavaScript, and Bootstrap/CSS for long-term maintainability.
• **API & Platform Integration:** Integrated client applications with platform microservices and RESTful endpoints, ensuring clean loading, empty, and error states.
• **10+ Multi-Industry Product Demos:** Engineered and delivered 10+ interactive client demos across Banking, Retail, Healthcare, and Telecommunications to demonstrate platform capability to enterprise stakeholders.
• **Genie AI Product Connectivity:** Contributed to frontend and platform connectivity for Resulticks' proprietary AI product (Genie), connecting UI widgets with backend services.
• **Cursor AI Workflows:** Leveraged Cursor AI agents, custom developer rules, and reusable packages to accelerate prototyping and feature delivery.`,
    action: { type: "NAVIGATE", target: "experience", label: "View Experience Timeline" },
    followUps: ["AI Product Experience", "Tell me about the 10+ enterprise demos", "Why Hire Arun?", "Download Resume"]
  },
  {
    id: "explore_projects",
    triggers: [
      "explore projects", "projects", "portfolio", "live demo", "apps", "code", 
      "github projects", "work samples", "comfort path", "tic tac toe", "crud"
    ],
    response: `**Live Interactive Projects Built by Arun:**

1. **Comfort Path (E-Commerce Web Application):**
   – Built with **React.js**, modern CSS, and component state architecture.
   – Features multi-facet product filtering (category, price, rating), responsive catalog layout, dynamic cart management, and seamless item updates.
   – [Live Deployment](https://poetic-kleicha-bb5e09.netlify.app/) • [GitHub Repository](https://github.com/Arun-SoftwareDeveloper/Comfort-path-react-app)

2. **Interactive Tic-Tac-Toe with Algorithmic State:**
   – Built in **React.js** featuring minimax win-condition algorithms, interactive game board, and time-travel move history.
   – [Live Deployment](https://tic-tac-toe-in-react-js.netlify.app/) • [GitHub Repository](https://github.com/Arun-SoftwareDeveloper/Tic-tac-toe-in-react-js)

3. **Full-Stack MERN CRUD Application:**
   – **React frontend** connected to an **Express/Node.js REST API** with **MongoDB** database persistence.
   – Full create, read, update, delete functionality with client-side form validation and clean asynchronous UI states.
   – [Live Deployment](https://scintillating-madeleine-57e916.netlify.app/)`,
    action: { type: "NAVIGATE", target: "projects", label: "Open Projects Gallery" },
    followUps: ["Technical Skills", "Why Hire Arun?", "Download Resume", "Contact Developer"]
  },
  {
    id: "ai_product_experience",
    triggers: [
      "ai product experience", "ai experience", "genie", "genie ai", "ai", 
      "artificial intelligence", "cursor", "cursor ai", "ai-powered", "ai product"
    ],
    response: `**Arun's AI Product & Modern AI-Assisted Engineering Experience:**

• **Genie AI Product Platform Connectivity (Resulticks):**
  – Contributed to the frontend and platform connectivity for **Genie**, an enterprise AI product.
  – Connected interactive UI components with AI backend endpoints to fetch platform data, format context-aware suggestions, and power customer engagement workflows.
• **Cursor AI & Prompt Engineering Workflows:**
  – Extensively leveraged Cursor AI agents, custom developer rules, and reusable packages to expedite feature development, refactor complex components, and enforce consistency.
• **National AI Certification:**
  – Certified in **AI for India 2.0** (Artificial Intelligence fundamentals accredited by GUVI and Skill India).`,
    action: { type: "NAVIGATE", target: "experience", label: "See Genie AI & Experience" },
    followUps: ["Professional Experience", "Why Hire Arun?", "Technical Skills", "Download Resume"]
  },
  {
    id: "why_hire_arun",
    triggers: [
      "why hire arun?", "why hire arun", "why hire", "why should we hire", "hire arun", 
      "value", "strengths", "advantages", "pitch", "why should i hire arun"
    ],
    response: `**Why Arun Ramasamy is an Immediate High-Impact Hire:**

1. **Zero-Ramp Production Velocity:** With **${personalInfo.experienceYears} years** of hands-on experience at Resulticks, Arun writes maintainable, clean React and JavaScript code that integrates smoothly into established team codebases without onboarding delays.
2. **Proven Versatility Across 10+ Industries:** Built and shipped real-time customer calculators, e-commerce filters, telecommunication dashboards, and healthcare workflows under real business deadlines.
3. **AI-Forward Developer:** Pragmatic experience with Genie AI product connectivity and modern Cursor AI workflows translates into faster iteration cycles and clean engineering hygiene.
4. **Growth Mindset & Full-Stack Capabilities:** Deep React/JS expertise complemented by practical Node.js, Express, Next.js, and TypeScript project experience, while pursuing MCA at Alagappa University.
5. **Immediate Nationwide Availability:** Chennai base with immediate willingness to relocate across India (Bangalore, Hyderabad, Pune, Mumbai, Delhi-NCR) or work remotely with strong communication and ownership.`,
    action: { type: "NAVIGATE", target: "contact", label: "Hire Arun / Schedule Interview" },
    followUps: ["Download Resume", "Contact Developer", "Explore Projects", "Professional Experience"]
  },
  {
    id: "download_resume",
    triggers: [
      "download resume", "resume", "cv", "curriculum vitae", "pdf", "get resume", 
      "view resume", "resume download"
    ],
    response: `**Arun's Official Resume is Ready for Review:**

You can preview Arun's verified resume PDF right here in the interactive viewer modal, or download the PDF file directly to your system.

• **Role:** JavaScript Developer | React.js & Frontend Specialist
• **Experience:** ${personalInfo.experienceYears} Years (Resulticks Edge Solutions)
• **Education:** MCA (Pursuing, Alagappa Univ) • BS in IT (CGPA: 7.5)
• **Availability:** Full-time • On-site Across India / Hybrid / Remote`,
    action: { type: "DOWNLOAD_RESUME", label: "Open / Download Resume (PDF)" },
    followUps: ["Why Hire Arun?", "Contact Developer", "Explore Projects", "Technical Skills"]
  },
  {
    id: "contact_developer",
    triggers: [
      "contact developer", "contact", "email", "phone", "reach out", "connect", 
      "interview", "call", "message", "linkedin", "github", "how to contact"
    ],
    response: `**Get in Direct Touch with Arun Ramasamy:**

Arun is actively interviewing for Full Stack Engineer, Software Engineer, React.js / Next.js Engineer, and Forward Deployed Engineer (FDE) opportunities:

• **Email:** [arunramasamy46@gmail.com](mailto:arunramasamy46@gmail.com)
• **Phone:** [+91 6381873526](tel:+916381873526)
• **LinkedIn:** [linkedin.com/in/arun-ramasamy](https://www.linkedin.com/in/arun-ramasamy-033544247/)
• **GitHub:** [github.com/Arun-SoftwareDeveloper](https://github.com/Arun-SoftwareDeveloper)
• **Location:** Chennai, India • **Open to Relocate Across India & Remote**`,
    action: { type: "NAVIGATE", target: "contact", label: "Open Contact Form" },
    followUps: ["Why Hire Arun?", "Download Resume", "Who is Arun?"]
  },
  {
    id: "enterprise_demos",
    triggers: [
      "demos", "10+ demos", "10 demos", "client demos", "banking", "retail", 
      "telco", "telecom", "healthcare", "industry demos"
    ],
    response: `**10+ Multi-Industry Enterprise Demos Built at Resulticks:**

At Resulticks, Arun built interactive, high-fidelity client demos across 4 major industry verticals:

• **Banking & FinTech:** Real-time loan interest calculators, dynamic balance dashboards, and simulated multi-step transaction authorization flows.
• **Retail & E-Commerce:** Dynamic multi-facet filtering (price, category, rating), shopping cart state persistence, and loyalty points calculations.
• **Healthcare & Life Sciences:** Interactive patient appointment schedulers, doctor directory search, and prescription refill reminders.
• **Telecommunications:** Live data quota meters, international roaming add-ons, and instant plan switch configurations.
• **Genie AI Product Demo:** Contextual prompt interfaces, customer engagement assistant triggers, and simulated automated journeys.`,
    action: { type: "NAVIGATE", target: "experience", label: "View Demos in Experience" },
    followUps: ["Why Hire Arun?", "Explore Projects", "Technical Skills"]
  },
  {
    id: "education",
    triggers: [
      "education", "mca", "degree", "college", "university", "alagappa", 
      "devanga", "cgpa", "study", "academics", "qualifications"
    ],
    response: `**Arun's Academic Qualifications & Certifications:**

• **Master of Computer Applications (MCA):** Currently pursuing via Distance Education at **Alagappa University, Karaikudi** (2025 – Present).
• **Bachelor of Science in Information Technology (BS IT):** Devanga Arts and Science College (2019 – 2022) • CGPA: 7.5 / 10.
• **Full Stack MERN Certification:** GUVI Geek Networks, IITM Research Park.
• **AI for India 2.0 Certification:** Artificial Intelligence fundamentals accredited by GUVI and Skill India.`,
    action: { type: "NAVIGATE", target: "education", label: "View Education & Certifications" },
    followUps: ["Why Hire Arun?", "Technical Skills", "Download Resume"]
  },
  {
    id: "location_availability",
    triggers: [
      "location", "availability", "relocate", "relocation", "remote", "bangalore", 
      "hyderabad", "pune", "mumbai", "delhi", "chennai", "across india", "notice period", "joining"
    ],
    response: `**Arun is Readily Available to Work Across India!**

• **Current Base:** Chennai, Tamil Nadu, India.
• **Relocation Ready:** Enthusiastic and prepared to relocate immediately to major tech hubs: **Bangalore, Hyderabad, Pune, Mumbai, Delhi-NCR, Coimbatore**, or elsewhere across India.
• **Work Models:** Fully open to On-site, Hybrid, or 100% Remote engagements.
• **Joining Notice:** Ready for immediate or swift joining (Within 15 Days).`,
    action: { type: "NAVIGATE", target: "contact", label: "Discuss Opportunities" },
    followUps: ["Why Hire Arun?", "Download Resume", "Contact Developer"]
  },
  {
    id: "architecture_data_flow",
    triggers: [
      "architecture", "system design", "data flow", "how did he build", "admin console architecture",
      "genie architecture", "api integration", "state flow"
    ],
    response: `**Arun's Production System Architecture & Data Flow at Resulticks:**

• **Admin Console Pipeline:**
  1. **User Auth & RBAC:** Evaluates user permission matrices across corporate accounts.
  2. **Platform APIs:** Connects to REST microservices for account provisioning and campaigns.
  3. **Custom React Hooks:** Implemented \`useJourney\` & \`useAccount\` for optimistic state caching.
  4. **Reusable UI Library:** Modular functional components with accessible form controls and error boundaries.

• **Genie AI Connectivity:**
  – Formatted context-aware prompt chips and streamlined asynchronous event streams connecting client interfaces with platform intelligence endpoints.

• **Interactive Demo Architecture:**
  – Designed domain models for 10+ multi-industry client demos (Banking, Retail, Healthcare, Telco) with instant localized calculations.`,
    action: { type: "NAVIGATE", target: "experience", label: "View Architecture Diagram" },
    followUps: ["Professional Experience", "Technical Skills", "Why Hire Arun?"]
  }
];

function findBestLocalResponse(query) {
  const cleanQuery = query.toLowerCase().trim();

  // 1. Direct exact or trigger-includes match
  for (const item of KNOWLEDGE_BASE) {
    if (item.triggers.some((trigger) => cleanQuery === trigger || cleanQuery.includes(trigger))) {
      return item;
    }
  }

  // 2. Tokenized scoring
  let bestItem = null;
  let highestScore = 0;
  const words = cleanQuery.replace(/[?.,!]/g, '').split(/\s+/).filter((w) => w.length > 2);

  for (const item of KNOWLEDGE_BASE) {
    let score = 0;
    for (const trigger of item.triggers) {
      for (const w of words) {
        if (trigger.includes(w)) score += 2;
        if (item.response.toLowerCase().includes(w)) score += 0.5;
      }
    }
    if (score > highestScore) {
      highestScore = score;
      bestItem = item;
    }
  }

  if (bestItem && highestScore >= 1.5) {
    return bestItem;
  }

  // 3. Graceful Fallback
  return {
    id: "fallback",
    response: `I'm **ARIA**, Arun Ramasamy's AI representative. While I didn't catch that exact phrasing, I can provide immediate verified details on:

• **Who is Arun?** (Background, 2.6 yrs experience at Resulticks)
• **Technical Skills** (React.js, JavaScript ES6+, Tailwind, Node.js, Next.js, TypeScript)
• **Professional Experience** (Admin console, 10+ demos, campaign configurations)
• **AI Product Experience** (Genie AI connectivity, Cursor AI workflows)
• **Explore Projects** (Comfort Path, Tic-Tac-Toe, MERN CRUD)
• **Why Hire Arun?** (Recruiter value pitch & production velocity)
• **Download Resume** (Verified PDF)
• **Contact Details** (Email, phone, LinkedIn, nationwide availability)`,
    action: { type: "NAVIGATE", target: "about", label: "View About Section" },
    followUps: [
      "Who is Arun?",
      "Why Hire Arun?",
      "Technical Skills",
      "Download Resume"
    ]
  };
}

export async function sendAssistantMessage(message, conversationHistory = []) {
  // Realistic micro-delay to simulate AI reflection
  const delay = (ms) => new Promise((res) => setTimeout(res, ms));
  await delay(350);

  const matched = findBestLocalResponse(message);
  return {
    text: matched.response,
    action: matched.action || null,
    followUps: matched.followUps || [],
    source: "aria-engine"
  };
}
