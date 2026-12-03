# Arun Ramasamy — Engineering Portfolio (`AR/dev`)

> **Software Engineer · Frontend & Full-Stack · AI Application Development**  
> **Nearly 3 Years of Product Engineering Experience** at **Resulticks Edge Solutions Pvt. Ltd.** (`April 2024 – September 2026`)  
> **Immediate Joiner** · **Open to Relocation Across India** (Bengaluru, Hyderabad, Chennai, Pune, Mumbai, NCR, or Remote)

[![Live Portfolio](https://img.shields.io/badge/Live_Portfolio-ardevreact.netlify.app-6927FF?style=for-the-badge)](https://ardevreact.netlify.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Arun_Ramasamy-0A66C2?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/in/arun-ramasamy-033544247)
[![GitHub](https://img.shields.io/badge/GitHub-Arun--SoftwareDeveloper-181717?style=for-the-badge&logo=github)](https://github.com/Arun-SoftwareDeveloper)

---

## Recruiter Quick-Scan Summary

| Detail | Profile Highlights |
| :--- | :--- |
| **Candidate** | **Arun Ramasamy** (`arunramasamy46@gmail.com` · `+91 6381873526`) |
| **Target Roles** | Software Engineer, Frontend Engineer, Full-Stack Developer, React / Next.js Developer, AI Application Engineer, Forward Deployed Engineer, Junior / Associate DevOps & Cloud |
| **Professional Experience** | **Resulticks Edge Solutions Pvt. Ltd.** (`Apr 2024 – Sep 2026`) — *Genie* (AI Customer Engagement Assistant) & *RESUL* (Enterprise Customer Engagement Platform) |
| **Personal Flagship Build** | **NEXUS** — Full-Stack E-Commerce Storefront & Admin Console + Interactive Engineering Journey (`/projects/nexus/engineering-journey`) |
| **Education** | Master of Computer Applications (MCA), Alagappa University *(2025 – 2027)* · BSc IT, Devanga Arts College *(2019 – 2022)* |
| **Availability** | **Immediate Joiner** · **Open to Relocation Across India** |

---

## Key Features Built Into This Portfolio

### 1. 5 Switchable Design Themes + Light/Dark Mode
Visitors and recruiters can switch themes live from the top navbar (`ThemeSwitcher`) without losing scroll position or state, and the browser tab favicon dynamically adapts to match each active theme:
- **Original** (`original`) — Brand circuit logo, dark/light toggle, responsive bento cards, and custom `/favicon-original.jpg`
- **Tech Terminal** (`tech-terminal`) — Developer CLI aesthetic with emerald accents and monospaced telemetry
- **Creative Editorial** (`creative-editorial`) — High-contrast brutalist editorial layout
- **Neo Minimal** (`neo-minimal`) — Crisp Swiss-inspired light workspace
- **Bento Futurism** (`bento-futurism`) — Cyber-glass grid with cyan/magenta accents

### 2. ARVEX — Personal AI Companion (`Ctrl+J` / `Cmd+J`)
An interactive portfolio assistant (`src/arunova/`) built with:
- **3 Focused Modes**: `Personal` (verified portfolio RAG), `Knowledge` (live Wikipedia & Open-Meteo weather tools), and `Developer` (engineering Q&A)
- **Smooth Streaming & Chat UI**: Token-by-token streaming, staggered thinking indicator, User & `AIOrb` avatars, conversation history, copy/regenerate actions, and strict anti-hallucination guardrails

### 3. Interactive NEXUS Engineering Journey
Dedicated architecture route (`/projects/nexus/engineering-journey`) showcasing system design decisions, interactive 4-perspective architecture mindmap, database indexing trade-offs, and deployment workflow.

### 4. Mobile Command Drawer & Direct Recruiter Actions
- Responsive 2-column bento mobile menu (`Navbar.jsx`) with live availability strip (`Immediate Joiner · Open to Relocation`), section hints, one-tap **Resume PDF** download (`/resume.pdf` & `/Arun_Ramasamy_Resume.pdf`), and **Hire / Contact Me** CTA
- Inline **Formspree** contact form (`FooterSection.jsx`), one-click email copy, phone link, and LinkedIn / GitHub shortcuts

---

## Verified Experience & Project Scope

- **Resulticks Edge Solutions Pvt. Ltd.** (`April 2024 – September 2026`) — *Only Professional Employer*
  - **Genie (AI-Powered Customer Engagement Assistant):** Modular React conversational UIs, Socket.IO bidirectional WebSocket connectivity, audience segmentation & multi-channel campaign blast workflows, voice interaction controls, config-key embedding, and tailored enterprise demos across Banking, Retail, and Telecommunications.
  - **RESUL (Enterprise Customer Engagement Platform):** Frontend leadership for Account Setup & Preferences, organizational hierarchy mapping, user management, granular RBAC permission matrices, dynamic subscription-tier gating, and REST API payload debugging with Postman & Chrome DevTools.
- **NEXUS (Personal Engineering Project):**
  - Full-stack e-commerce platform built with Next.js, TypeScript, Node.js, Express.js, MongoDB, JWT authentication, and RBAC admin controls.

---

## Tech Stack

- **Core:** React 18, Vite 5, Tailwind CSS 3, Framer Motion 11, Lucide React
- **Forms & Feedback:** `react-hook-form`, Formspree endpoint integration, `canvas-confetti`
- **Architecture:** Modular theme provider (`src/themes/`), lazy-loaded theme & modal chunks, local RAG + MCP-style tool routing (`src/arunova/`)

---

## Local Setup & Scripts

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (http://localhost:3000)
npm run dev

# 3. Create production build (dist/)
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Project Structure

```text
Portfolio/
├── index.html                          # SEO meta tags, Open Graph & default favicon
├── package.json                        # Scripts & dependencies
├── tailwind.config.js                  # Tailwind configuration
├── public/
│   ├── favicon-original.jpg            # Default theme icon (adapted per theme in App.jsx)
│   ├── resume.pdf                      # Latest verified resume PDF
│   ├── Arun_Ramasamy_Resume.pdf        # Named resume download copy
│   └── og-image.svg                    # Social preview card
└── src/
    ├── App.jsx                         # Routing, theme dark/light sync & dynamic favicon
    ├── data/
    │   └── portfolioContent.js         # Single source of truth for candidate profile & projects
    ├── themes/                         # DesignThemeProvider & theme registry
    ├── components/
    │   ├── Navbar.jsx                  # Desktop pill nav + 2-col recruiter mobile drawer
    │   ├── HeroSection.jsx             # Hero headline, rotating roles & resume CTA
    │   ├── MyWorkSection.jsx           # Genie, RESUL & NEXUS showcase + detail modal
    │   ├── ExperienceSection.jsx       # Resulticks engineering timeline
    │   ├── SkillsSection.jsx           # 4-pillar technical capability matrix
    │   ├── FooterSection.jsx           # Recruiter CTA, Formspree form & direct links
    │   ├── themes/                     # 4 alternate full-page theme implementations
    │   └── nexus-journey/              # /projects/nexus/engineering-journey interactive page
    └── arunova/                        # ARVEX AI assistant UI, RAG knowledge & streaming
```

---

## Contact

- **Email:** [arunramasamy46@gmail.com](mailto:arunramasamy46@gmail.com)
- **Phone:** [+91 6381873526](tel:+916381873526)
- **LinkedIn:** [linkedin.com/in/arun-ramasamy-033544247](https://www.linkedin.com/in/arun-ramasamy-033544247)
- **GitHub:** [github.com/Arun-SoftwareDeveloper](https://github.com/Arun-SoftwareDeveloper)
- **Live Site:** [ardevreact.netlify.app](https://ardevreact.netlify.app)
