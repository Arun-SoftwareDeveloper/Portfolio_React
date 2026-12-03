import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  Box,
  Cpu,
  CheckCircle2,
  Clock,
  Compass,
  FolderTree,
  GitBranch,
  Server,
} from 'lucide-react';
import {
  NEXUS_VISION,
  MATURITY_ITEMS,
  WORKFLOW_STAGES,
  MONOREPO_NODES,
  FRONTEND_COMPONENT_FLOW,
} from '../data/nexusJourneyData';
import ArchitectureMindmapFlow from './ArchitectureMindmapFlow';

const STATUS_BADGES = {
  implemented:
    'bg-[#ECFDF3] dark:bg-[#10B981]/15 text-[#027A48] dark:text-[#34D399] border-[#A6F4C5] dark:border-[#10B981]/30',
  'in-progress':
    'bg-[#EFF8FF] dark:bg-[#3B82F6]/15 text-[#175CD3] dark:text-[#60A5FA] border-[#B2DDFF] dark:border-[#3B82F6]/30',
  planned:
    'bg-[#FFFAEB] dark:bg-[#F59E0B]/15 text-[#B54708] dark:text-[#FBBF24] border-[#FEDF89] dark:border-[#F59E0B]/30',
};

export default function NexusEngineeringJourney({ onBack }) {
  const [maturityFilter, setMaturityFilter] = useState('all');
  const [activeStageId, setActiveStageId] = useState(WORKFLOW_STAGES[0].id);
  const [selectedNodeId, setSelectedNodeId] = useState('storefront');

  const filteredMaturity =
    maturityFilter === 'all'
      ? MATURITY_ITEMS
      : MATURITY_ITEMS.filter((item) => item.status === maturityFilter);

  const activeStage = WORKFLOW_STAGES.find((s) => s.id === activeStageId) || WORKFLOW_STAGES[0];
  const selectedNode = MONOREPO_NODES.find((n) => n.id === selectedNodeId) || MONOREPO_NODES[1];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-8 sm:py-12 space-y-14 sm:space-y-16">
      {/* Top Breadcrumb / Back Action */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-[#0E1424] border border-[#EEF0F4] dark:border-white/10 text-[13px] font-semibold text-[#344054] dark:text-[#CBD5E1] hover:border-[#6927FF] hover:text-[#6927FF] dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </button>

        <span className="max-w-full truncate font-mono text-[11px] sm:text-[12px] font-semibold px-3 py-1 rounded-full bg-[#EFF8FF] dark:bg-[#3B82F6]/15 text-[#175CD3] dark:text-[#60A5FA] border border-[#B2DDFF] dark:border-[#3B82F6]/30">
          /projects/nexus/engineering-journey · Personal Engineering Project
        </span>
      </div>

      {/* 1. Product Vision Hero */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[24px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/10 p-6 sm:p-10 shadow-card"
      >
        <span className="inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#8B5CF6] mb-3">
          Nexus E-Commerce · Engineering Case Study
        </span>
        <h1 className="text-[30px] sm:text-[44px] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#0B0F19] dark:text-[#F8FAFC] max-w-[860px]">
          {NEXUS_VISION.title}
        </h1>
        <p className="mt-4 text-[16px] sm:text-[18px] leading-[1.6] text-[#475467] dark:text-[#94A3B8] max-w-[820px]">
          {NEXUS_VISION.subtitle}
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {NEXUS_VISION.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-[16px] bg-[#FAFAFC] dark:bg-[#141B2D]/80 border border-[#EEF0F4] dark:border-white/[0.06] p-5"
            >
              <h2 className="text-[15px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] mb-2">
                {pillar.title}
              </h2>
              <p className="text-[13px] leading-[1.6] text-[#475467] dark:text-[#94A3B8]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </motion.section>

      {/* 2. Honest Implementation Maturity Overview */}
      <section aria-labelledby="maturity-heading">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#8B5CF6] mb-1.5">
              Architecture Transparency
            </span>
            <h2 id="maturity-heading" className="text-[24px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#0B0F19] dark:text-[#F8FAFC]">
              Implementation Status Matrix
            </h2>
            <p className="mt-1 text-[14px] text-[#667085] dark:text-[#94A3B8]">
              Clear separation between implemented storefront features, configured monorepo patterns, and planned cloud/DevOps stages.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter maturity status">
            {[
              { id: 'all', label: 'All' },
              { id: 'implemented', label: 'Implemented' },
              { id: 'in-progress', label: 'In-Progress' },
              { id: 'planned', label: 'Planned' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMaturityFilter(tab.id)}
                aria-pressed={maturityFilter === tab.id}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] ${
                  maturityFilter === tab.id
                    ? 'bg-[#6927FF] text-white border-[#6927FF]'
                    : 'bg-white dark:bg-[#0E1424] text-[#475467] dark:text-[#94A3B8] border-[#EEF0F4] dark:border-white/10 hover:border-[#6927FF]/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMaturity.map((item) => (
            <div
              key={item.name}
              className="rounded-[18px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/[0.08] p-5 shadow-card"
            >
              <span
                className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-md border mb-3 ${STATUS_BADGES[item.status]}`}
              >
                {item.status === 'implemented' ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : item.status === 'in-progress' ? (
                  <Clock className="w-3.5 h-3.5" />
                ) : (
                  <Compass className="w-3.5 h-3.5" />
                )}
                {item.statusLabel}
              </span>
              <h3 className="text-[17px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] mb-1.5">
                {item.name}
              </h3>
              <p className="text-[13px] leading-[1.6] text-[#475467] dark:text-[#94A3B8]">
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Interactive 4-Stage End-to-End Development Timeline */}
      <section aria-labelledby="workflow-heading">
        <div className="mb-6">
          <span className="inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#8B5CF6] mb-1.5">
            End-to-End Development Workflow
          </span>
          <h2 id="workflow-heading" className="text-[24px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#0B0F19] dark:text-[#F8FAFC]">
            Four Stages of Engineering Execution
          </h2>
        </div>

        {/* Stage Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {WORKFLOW_STAGES.map((stage) => {
            const isActive = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageId(stage.id)}
                aria-pressed={isActive}
                className={`text-left rounded-[16px] p-4 border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] ${
                  isActive
                    ? 'bg-[#6927FF] text-white border-[#6927FF] shadow-purple-glow'
                    : 'bg-white dark:bg-[#0E1424]/90 text-[#0B0F19] dark:text-[#F8FAFC] border-[#EEF0F4] dark:border-white/[0.08] hover:border-[#6927FF]/50'
                }`}
              >
                <span
                  className={`font-mono text-[11px] font-bold ${
                    isActive ? 'text-white/80' : 'text-[#6927FF] dark:text-[#A78BFA]'
                  }`}
                >
                  STAGE {stage.number}
                </span>
                <p className="mt-1 text-[14px] sm:text-[15px] font-bold leading-snug">
                  {stage.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Stage Detail Card */}
        <div className="rounded-[22px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/10 p-6 sm:p-8 shadow-card">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#EEF0F4] dark:border-white/[0.08]">
            <div>
              <span className="font-mono text-[12px] font-bold text-[#6927FF] dark:text-[#A78BFA]">
                STAGE {activeStage.number}
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-bold text-[#0B0F19] dark:text-[#F8FAFC]">
                {activeStage.title}
              </h3>
              <p className="mt-1 text-[15px] text-[#475467] dark:text-[#94A3B8]">
                {activeStage.tagline}
              </p>
            </div>
          </div>

          {/* Relationship Flow Chain */}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {activeStage.flowChain.map((step, idx) => (
              <React.Fragment key={step}>
                <span className="font-mono text-[12px] font-semibold px-3 py-1.5 rounded-lg bg-[#F3EEFF] dark:bg-[#6927FF]/20 text-[#6927FF] dark:text-[#C4B5FD] border border-[#D9C6FF] dark:border-[#6927FF]/30">
                  {step}
                </span>
                {idx < activeStage.flowChain.length - 1 && (
                  <ArrowRight className="w-4 h-4 text-[#98A2B3] dark:text-[#64748B] shrink-0" />
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeStage.points.map((pt) => (
              <div
                key={pt.label}
                className="rounded-[16px] bg-[#FAFAFC] dark:bg-[#141B2D]/80 border border-[#EEF0F4] dark:border-white/[0.06] p-5"
              >
                <h4 className="text-[15px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] mb-2">
                  {pt.label}
                </h4>
                <p className="text-[13px] leading-[1.6] text-[#475467] dark:text-[#94A3B8]">
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Monorepo Structure Diagram (Stage 3 Deep-Dive) */}
      <section aria-labelledby="monorepo-heading">
        <div className="mb-6">
          <span className="inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#8B5CF6] mb-1.5">
            Interactive System Map
          </span>
          <h2 id="monorepo-heading" className="text-[24px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#0B0F19] dark:text-[#F8FAFC]">
            Monorepo &amp; Shared Package Explorer
          </h2>
          <p className="mt-1 text-[14px] text-[#667085] dark:text-[#94A3B8]">
            Select any workspace directory or package to inspect its architectural responsibility and current status.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {MONOREPO_NODES.map((node) => {
              const isSelected = node.id === selectedNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNodeId(node.id)}
                  aria-pressed={isSelected}
                  className={`text-left rounded-[14px] p-3.5 border transition-all flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] ${
                    isSelected
                      ? 'bg-[#F3EEFF] dark:bg-[#6927FF]/20 border-[#6927FF] text-[#0B0F19] dark:text-white'
                      : 'bg-white dark:bg-[#0E1424]/90 border-[#EEF0F4] dark:border-white/[0.08] text-[#344054] dark:text-[#CBD5E1] hover:border-[#6927FF]/50'
                  }`}
                >
                  {node.id === 'storefront' || node.id === 'dockerfile' ? (
                    <Server className="w-4 h-4 text-[#6927FF] dark:text-[#A78BFA] shrink-0" />
                  ) : node.id === 'root' ? (
                    <FolderTree className="w-4 h-4 text-[#6927FF] dark:text-[#A78BFA] shrink-0" />
                  ) : (
                    <Box className="w-4 h-4 text-[#6927FF] dark:text-[#A78BFA] shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="font-mono text-[12px] font-bold truncate">{node.path}</p>
                    <p className="text-[11px] text-[#667085] dark:text-[#94A3B8]">{node.kind}</p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 rounded-[20px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/10 p-6 shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-[12px] font-bold px-2.5 py-1 rounded-md bg-[#F3EEFF] dark:bg-[#6927FF]/20 text-[#6927FF] dark:text-[#C4B5FD]">
                  {selectedNode.kind}
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-[#FAFAFC] dark:bg-white/[0.06] border border-[#EEF0F4] dark:border-white/10 text-[#475467] dark:text-[#CBD5E1]">
                  {selectedNode.status}
                </span>
              </div>
              <h3 className="font-mono text-[18px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] mb-3">
                {selectedNode.path}
              </h3>
              <p className="text-[14px] leading-[1.65] text-[#475467] dark:text-[#94A3B8]">
                {selectedNode.description}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#EEF0F4] dark:border-white/[0.08] flex items-center gap-2 text-[12px] text-[#667085] dark:text-[#94A3B8]">
              <GitBranch className="w-4 h-4 text-[#6927FF] dark:text-[#A78BFA]" />
              <span>Designed for clean dependency boundaries and monorepo build caching.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Interactive Frontend Component Flow (Stage 4 Deep-Dive) */}
      <section aria-labelledby="component-flow-heading">
        <div className="mb-6">
          <span className="inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#8B5CF6] mb-1.5">
            Next.js App Router Architecture
          </span>
          <h2 id="component-flow-heading" className="text-[24px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#0B0F19] dark:text-[#F8FAFC]">
            Storefront Component Flow
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
          {FRONTEND_COMPONENT_FLOW.map((comp, idx) => (
            <div
              key={comp.name}
              className="rounded-[18px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/[0.08] p-5 shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#F3EEFF] dark:bg-[#6927FF]/20 text-[#6927FF] dark:text-[#C4B5FD]">
                    0{idx + 1}
                  </span>
                  <Layers className="w-4 h-4 text-[#98A2B3] dark:text-[#64748B]" />
                </div>
                <p className="font-mono text-[12px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] break-words mb-1">
                  {comp.name}
                </p>
                <p className="text-[11px] font-semibold text-[#6927FF] dark:text-[#A78BFA] mb-2">
                  {comp.role}
                </p>
                <p className="text-[13px] leading-[1.55] text-[#475467] dark:text-[#94A3B8]">
                  {comp.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive 4-Perspective Mindmap (System Architect, Full-Stack, AI Agent, DevOps) */}
        <div className="mt-12">
          <ArchitectureMindmapFlow />
        </div>

        {/* Bottom CTA back to portfolio */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/10 p-6">
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-[#6927FF] dark:text-[#A78BFA]" />
            <p className="text-[14px] sm:text-[15px] font-medium text-[#344054] dark:text-[#CBD5E1]">
              Want to discuss Nexus architecture or frontend/full-stack roles?
            </p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#6927FF] hover:bg-[#591EE5] text-white text-[13px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] transition-colors"
          >
            Return to Portfolio &amp; Contact
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
