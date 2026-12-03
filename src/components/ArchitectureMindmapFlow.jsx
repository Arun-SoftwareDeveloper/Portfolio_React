import React, { createContext, useContext, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Globe,
  ShieldCheck,
  Database,
  Layers,
  Mic,
  Sparkles,
  Radio,
  Workflow,
  Server,
  Box,
  ArrowRight,
  GitBranch,
} from 'lucide-react';

const FLOW_MODES = {
  architect: {
    id: 'architect',
    label: 'System Architect Flow',
    subtitle: 'End-to-end Nexus monorepo, shared packages, API boundaries & cloud roadmap.',
    nodes: [
      {
        id: 'arch-client',
        col: 0,
        row: 1,
        title: 'Next.js Storefront',
        badge: 'Implemented',
        badgeType: 'implemented',
        icon: Globe,
        summary: 'App Router storefront (app/shop/[category], Search, ProductList, CartProvider).',
        details: [
          'Server routes handle metadata & streaming skeletons (loading.jsx).',
          'Client islands manage search filtering, product detail interactions, and cart state.',
        ],
        stack: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS'],
      },
      {
        id: 'arch-packages',
        col: 1,
        row: 0,
        title: 'Shared Packages',
        badge: 'In-Progress',
        badgeType: 'in-progress',
        icon: Box,
        summary: 'packages/types, validators, config, and auth-utils shared across apps.',
        details: [
          'Single source of truth for TypeScript interfaces and input validation schemas.',
          'Prevents contract drift between storefront/admin forms and backend APIs.',
        ],
        stack: ['Turbo Monorepo', 'TypeScript', 'Validators'],
      },
      {
        id: 'arch-api',
        col: 1,
        row: 2,
        title: 'Express API & RBAC',
        badge: 'In-Progress',
        badgeType: 'in-progress',
        icon: ShieldCheck,
        summary: 'REST endpoints with JWT verification and Role-Based Access Control.',
        details: [
          'Separates shopper-facing catalog routes from role-gated admin inventory & order routes.',
          'Uses shared auth-utils and domain services for clean separation of concerns.',
        ],
        stack: ['Node.js', 'Express.js', 'JWT', 'RBAC'],
      },
      {
        id: 'arch-data',
        col: 2,
        row: 0,
        title: 'MongoDB Atlas & Redis',
        badge: 'In-Progress / Planned',
        badgeType: 'planned',
        icon: Database,
        summary: 'Primary document persistence (MongoDB Atlas) with planned Redis caching/queues.',
        details: [
          'packages/db encapsulates connection pooling and schema models.',
          'packages/queue & email planned for async order confirmations via Redis.',
        ],
        stack: ['MongoDB Atlas', 'SQL Fundamentals', 'Redis (Planned)'],
      },
      {
        id: 'arch-cloud',
        col: 2,
        row: 2,
        title: 'Docker, K8s & AWS',
        badge: 'Learning / Configured',
        badgeType: 'planned',
        icon: Server,
        summary: 'Node.js 20 Alpine Dockerfile configured; CI/CD, Kubernetes & AWS in active learning.',
        details: [
          'apps/storefront/Dockerfile targets lightweight monorepo-aware container builds.',
          'Practising GitHub Actions CI/CD, Kubernetes orchestration, and AWS EC2/S3.',
        ],
        stack: ['Docker', 'GitHub Actions', 'Kubernetes', 'AWS EC2/S3'],
      },
    ],
    edges: [
      { from: 'arch-client', to: 'arch-packages', label: 'Shared Types' },
      { from: 'arch-client', to: 'arch-api', label: 'REST / JWT' },
      { from: 'arch-packages', to: 'arch-api', label: 'Validators' },
      { from: 'arch-api', to: 'arch-data', label: 'DB / Queue' },
      { from: 'arch-api', to: 'arch-cloud', label: 'Container Build' },
    ],
  },
  ai: {
    id: 'ai',
    label: 'AI Agent Engineering Flow',
    subtitle: 'Frontend AI assistant integration, voice-mode client, socket streams & workflow boundaries.',
    nodes: [
      {
        id: 'ai-input',
        col: 0,
        row: 1,
        title: 'Voice & Chat UI',
        badge: 'Production (Genie)',
        badgeType: 'implemented',
        icon: Mic,
        summary: 'React-based AI assistant interface & voice-mode audio client.',
        details: [
          'Built at Resulticks for Genie: captures user prompts, voice-mode audio states, and live UI feedback.',
          'Handles loading, streaming, and graceful network error recovery states.',
        ],
        stack: ['React.js', 'Voice Client', 'Responsive UI'],
      },
      {
        id: 'ai-socket',
        col: 1,
        row: 0,
        title: 'Connectivity Adapter',
        badge: 'Production (Genie)',
        badgeType: 'implemented',
        icon: Radio,
        summary: 'Reusable frontend WebSocket & REST connectivity package.',
        details: [
          'Centralises socket lifecycle, reconnection logic, and payload parsing across product suites.',
          'Verified with Chrome DevTools and Postman API contract testing.',
        ],
        stack: ['WebSockets', 'REST APIs', 'Reusable Package'],
      },
      {
        id: 'ai-orchestration',
        col: 1,
        row: 2,
        title: 'Prompt & Tool Layer',
        badge: 'Concept & Learning',
        badgeType: 'in-progress',
        icon: Sparkles,
        summary: 'LLM API concepts, structured prompts, tool calling & RAG fundamentals.',
        details: [
          'Backend platform/model engines execute inference; frontend consumes structured stream events.',
          'Actively practising prompt engineering, tool calling, and RAG architectures in personal builds.',
        ],
        stack: ['LLM APIs', 'Prompt Engineering', 'Tool Calling', 'RAG'],
      },
      {
        id: 'ai-workflow',
        col: 2,
        row: 1,
        title: 'Enterprise Workflows',
        badge: 'Production Demos',
        badgeType: 'implemented',
        icon: Workflow,
        summary: 'Audience segmentation & vertical demo scenarios (Banking, Retail, Telecom).',
        details: [
          'Connects assistant responses to actionable campaign and customer engagement UI workflows.',
          'Demonstrated live across Banking, Retail, and Telecommunications product scenarios.',
        ],
        stack: ['AI-Assisted Workflows', 'Banking / Retail / Telecom'],
      },
    ],
    edges: [
      { from: 'ai-input', to: 'ai-socket', label: 'Audio / Prompt' },
      { from: 'ai-input', to: 'ai-orchestration', label: 'Intent Context' },
      { from: 'ai-socket', to: 'ai-workflow', label: 'Stream Events' },
      { from: 'ai-orchestration', to: 'ai-workflow', label: 'Tool Actions' },
    ],
  },
  fullstack: {
    id: 'fullstack',
    label: 'Full-Stack Engineer Flow (Nexus)',
    subtitle: 'End-to-end Nexus storefront, validation contracts, JWT/RBAC middleware & MongoDB Atlas.',
    nodes: [
      {
        id: 'fs-ui',
        col: 0,
        row: 1,
        title: 'Storefront & Admin UI',
        badge: 'Implemented / In-Progress',
        badgeType: 'implemented',
        icon: Globe,
        summary: 'Next.js App Router pages (shop/[category], detailProduct/[id], cart) & Admin Console.',
        details: [
          'Server routes handle metadata & loading skeletons; Client islands manage Search, ProductList & CartProvider.',
          'Admin console workflows planned for catalog CRUD, inventory updates, and order management.',
        ],
        stack: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS'],
      },
      {
        id: 'fs-validators',
        col: 1,
        row: 0,
        title: 'Shared Validators & Types',
        badge: 'In-Progress',
        badgeType: 'in-progress',
        icon: Box,
        summary: 'Shared TypeScript models & request/form validation schemas across frontend and backend.',
        details: [
          'Ensures form inputs on the storefront/admin match Express.js API payload expectations.',
          'Keeps DTO contracts consistent across monorepo packages.',
        ],
        stack: ['TypeScript', 'packages/types', 'packages/validators'],
      },
      {
        id: 'fs-api',
        col: 1,
        row: 2,
        title: 'Express API & JWT/RBAC',
        badge: 'In-Progress',
        badgeType: 'in-progress',
        icon: ShieldCheck,
        summary: 'Node.js & Express.js REST APIs with JWT authentication and RBAC role guards.',
        details: [
          'Protects admin endpoints with JWT verification and role-based permission checks.',
          'Separates HTTP routing from domain logic in packages/services.',
        ],
        stack: ['Node.js', 'Express.js', 'REST APIs', 'JWT & RBAC'],
      },
      {
        id: 'fs-db',
        col: 2,
        row: 1,
        title: 'MongoDB Atlas & Services',
        badge: 'In-Progress',
        badgeType: 'in-progress',
        icon: Database,
        summary: 'MongoDB Atlas persistence, catalog/order models & planned Redis caching.',
        details: [
          'packages/db handles database connections and document schemas.',
          'Redis caching & async email/queue workers planned as next scalability steps.',
        ],
        stack: ['MongoDB Atlas', 'SQL', 'Redis (Planned)'],
      },
    ],
    edges: [
      { from: 'fs-ui', to: 'fs-validators', label: 'Form Schemas' },
      { from: 'fs-ui', to: 'fs-api', label: 'REST + JWT' },
      { from: 'fs-validators', to: 'fs-api', label: 'Payload Check' },
      { from: 'fs-api', to: 'fs-db', label: 'CRUD / Queries' },
    ],
  },
  devops: {
    id: 'devops',
    label: 'DevOps & Cloud Flow (Nexus Learning)',
    subtitle: 'Containerisation, CI/CD automation, Kubernetes & AWS EC2/S3 (actively learning & practising).',
    nodes: [
      {
        id: 'do-git',
        col: 0,
        row: 1,
        title: 'Git, GitHub & Linux',
        badge: 'Working Knowledge',
        badgeType: 'implemented',
        icon: GitBranch,
        summary: 'Source control, branch workflows, and Linux CLI fundamentals.',
        details: [
          'Monorepo workspace managed via Git/GitHub with root package.json & turbo.json.',
          'Practising Linux shell scripting, process inspection, and environment configuration.',
        ],
        stack: ['Git & GitHub', 'Linux', 'Turbo Monorepo'],
      },
      {
        id: 'do-ci',
        col: 1,
        row: 0,
        title: 'CI/CD (GitHub Actions)',
        badge: 'Currently Learning',
        badgeType: 'planned',
        icon: Workflow,
        summary: 'Automated lint, type-check, build & container image workflows.',
        details: [
          'Learning pipeline stages to run lint, TypeScript checks, and Next.js builds on push/PR.',
          'Separates build verification from deployment steps.',
        ],
        stack: ['CI/CD', 'GitHub Actions'],
      },
      {
        id: 'do-docker',
        col: 1,
        row: 2,
        title: 'Docker (Node 20 Alpine)',
        badge: 'Configured / Learning',
        badgeType: 'in-progress',
        icon: Box,
        summary: 'Monorepo-aware apps/storefront/Dockerfile using Node.js 20 Alpine.',
        details: [
          'Copies root workspace manifests and shared package dependencies for reproducible builds.',
          'Practising multi-stage image optimisation and container networking locally.',
        ],
        stack: ['Docker', 'Node.js 20 Alpine', 'Containerisation'],
      },
      {
        id: 'do-k8s',
        col: 2,
        row: 1,
        title: 'Kubernetes & AWS',
        badge: 'Currently Learning',
        badgeType: 'planned',
        icon: Server,
        summary: 'Hands-on learning with Kubernetes orchestration and AWS EC2 & S3.',
        details: [
          'Studying Kubernetes Pods, Services, Deployments, and container health probes.',
          'Practising AWS EC2 compute basics and S3 static/media asset storage.',
        ],
        stack: ['Kubernetes', 'AWS EC2', 'AWS S3'],
      },
    ],
    edges: [
      { from: 'do-git', to: 'do-ci', label: 'Push / PR' },
      { from: 'do-git', to: 'do-docker', label: 'Build Context' },
      { from: 'do-ci', to: 'do-docker', label: 'Image Build' },
      { from: 'do-docker', to: 'do-k8s', label: 'Deploy Practice' },
    ],
  },
};

const FlowContext = createContext(null);

function FlowProvider({ children }) {
  const [modeId, setModeId] = useState('architect');
  const mode = FLOW_MODES[modeId];
  const [selectedNodeId, setSelectedNodeId] = useState(mode.nodes[0].id);

  const switchMode = (nextModeId) => {
    setModeId(nextModeId);
    setSelectedNodeId(FLOW_MODES[nextModeId].nodes[0].id);
  };

  const selectedNode =
    mode.nodes.find((n) => n.id === selectedNodeId) || mode.nodes[0];

  return (
    <FlowContext.Provider
      value={{ mode, modeId, switchMode, selectedNode, setSelectedNodeId }}
    >
      {children}
    </FlowContext.Provider>
  );
}

const BADGE_CLASSES = {
  implemented:
    'bg-[#ECFDF3] dark:bg-[#10B981]/15 text-[#027A48] dark:text-[#34D399] border-[#A6F4C5] dark:border-[#10B981]/30',
  'in-progress':
    'bg-[#EFF8FF] dark:bg-[#3B82F6]/15 text-[#175CD3] dark:text-[#60A5FA] border-[#B2DDFF] dark:border-[#3B82F6]/30',
  planned:
    'bg-[#FFFAEB] dark:bg-[#F59E0B]/15 text-[#B54708] dark:text-[#FBBF24] border-[#FEDF89] dark:border-[#F59E0B]/30',
};

function FlowCanvas() {
  const { mode, modeId, switchMode, selectedNode, setSelectedNodeId } =
    useContext(FlowContext);

  const cols = [0, 1, 2];

  return (
    <div className="rounded-[22px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/10 p-5 sm:p-8 shadow-card">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#EEF0F4] dark:border-white/[0.08]">
        <div>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#8B5CF6] mb-1.5">
            <GitBranch className="w-3.5 h-3.5" />
            Interactive Architecture &amp; Workflow Mindmap
          </span>
          <h3 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#0B0F19] dark:text-[#F8FAFC]">
            {mode.label}
          </h3>
          <p className="mt-1 text-[14px] text-[#667085] dark:text-[#94A3B8]">
            {mode.subtitle}
          </p>
        </div>

        <div
          className="inline-flex flex-wrap gap-1 p-1 rounded-2xl sm:rounded-full bg-[#F3F4F8] dark:bg-white/[0.06] border border-[#EEF0F4] dark:border-white/10 self-start lg:self-center lg:shrink-0"
          role="tablist"
          aria-label="Select architecture flow perspective"
        >
          {[
            { id: 'architect', label: 'System Architect' },
            { id: 'fullstack', label: 'Full-Stack' },
            { id: 'ai', label: 'AI Agent' },
            { id: 'devops', label: 'DevOps & Cloud' },
          ].map((item) => {
            const active = item.id === modeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchMode(item.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] sm:text-[13px] font-semibold whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] ${
                  active
                    ? 'bg-[#6927FF] text-white shadow-sm'
                    : 'text-[#475467] dark:text-[#94A3B8] hover:text-[#0B0F19] dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mindmap Grid + Node Inspector */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive 3-Column Mindmap Nodes */}
        <div className="lg:col-span-7 relative rounded-[18px] bg-[#FAFAFC] dark:bg-[#080B14]/90 border border-[#EEF0F4] dark:border-white/[0.08] p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            {cols.map((colIdx) => {
              const colNodes = mode.nodes.filter((n) => n.col === colIdx);
              return (
                <div key={colIdx} className="flex flex-col gap-3.5 justify-center">
                  {colNodes.map((node) => {
                    const Icon = node.icon;
                    const isSelected = node.id === selectedNode.id;
                    return (
                      <motion.button
                        key={node.id}
                        type="button"
                        layout
                        onClick={() => setSelectedNodeId(node.id)}
                        aria-pressed={isSelected}
                        className={`text-left rounded-[16px] p-4 border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] ${
                          isSelected
                            ? 'bg-white dark:bg-[#141B2D] border-[#6927FF] shadow-[0_0_24px_-6px_rgba(105,39,255,0.35)]'
                            : 'bg-white dark:bg-[#0E1424] border-[#EEF0F4] dark:border-white/[0.08] hover:border-[#6927FF]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <div className="w-8 h-8 rounded-[10px] bg-[#F3EEFF] dark:bg-[#6927FF]/20 text-[#6927FF] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded border ${BADGE_CLASSES[node.badgeType]}`}
                          >
                            {node.badge}
                          </span>
                        </div>
                        <p className="text-[14px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] leading-snug">
                          {node.title}
                        </p>
                        <p className="mt-1 text-[12px] text-[#667085] dark:text-[#94A3B8] line-clamp-2">
                          {node.summary}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Connected Edges Legend */}
          <div className="mt-5 pt-4 border-t border-[#EEF0F4] dark:border-white/[0.06] flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-bold uppercase text-[#667085] dark:text-[#64748B] mr-1">
              Data Flow:
            </span>
            {mode.edges.map((edge) => {
              const fromNode = mode.nodes.find((n) => n.id === edge.from);
              const toNode = mode.nodes.find((n) => n.id === edge.to);
              return (
                <span
                  key={`${edge.from}-${edge.to}`}
                  className="inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-md bg-white dark:bg-white/[0.04] border border-[#EEF0F4] dark:border-white/[0.08] text-[#475467] dark:text-[#CBD5E1]"
                >
                  {fromNode?.title}
                  <ArrowRight className="w-3 h-3 text-[#6927FF] dark:text-[#A78BFA]" />
                  {toNode?.title}
                  <span className="text-[#6927FF] dark:text-[#A78BFA] font-mono">
                    ({edge.label})
                  </span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Selected Node Inspector */}
        <div className="lg:col-span-5 rounded-[18px] bg-[#FAFAFC] dark:bg-[#141B2D]/80 border border-[#EEF0F4] dark:border-white/[0.08] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#6927FF] dark:text-[#A78BFA]">
              <Layers className="w-3.5 h-3.5" />
              Node Inspector
            </span>
            <span
              className={`text-[11px] font-bold px-2.5 py-0.5 rounded-md border ${BADGE_CLASSES[selectedNode.badgeType]}`}
            >
              {selectedNode.badge}
            </span>
          </div>

          <h4 className="text-[20px] font-bold text-[#0B0F19] dark:text-[#F8FAFC]">
            {selectedNode.title}
          </h4>
          <p className="mt-2 text-[14px] leading-relaxed text-[#475467] dark:text-[#94A3B8]">
            {selectedNode.summary}
          </p>

          <ul className="mt-4 space-y-2.5">
            {selectedNode.details.map((detail) => (
              <li
                key={detail}
                className="flex items-start gap-2 text-[13px] leading-relaxed text-[#344054] dark:text-[#CBD5E1]"
              >
                <Cpu className="w-4 h-4 text-[#6927FF] dark:text-[#A78BFA] shrink-0 mt-0.5" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 pt-4 border-t border-[#EEF0F4] dark:border-white/[0.08] flex flex-wrap gap-1.5">
            {selectedNode.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-white/[0.06] border border-[#EEF0F4] dark:border-white/10 text-[12px] font-medium text-[#344054] dark:text-[#CBD5E1]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ArchitectureMindmapFlow() {
  return (
    <FlowProvider>
      <FlowCanvas />
    </FlowProvider>
  );
}
