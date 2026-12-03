import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  Calendar, 
  MapPin, 
  CheckCircle2,
  Landmark,
  ShoppingBag,
  HeartPulse,
  Radio,
  Sparkles,
  Bot,
  Briefcase,
  ArrowRight,
  Layers,
  Cpu,
  Network,
  ShieldCheck,
  ChevronRight,
  Database
} from 'lucide-react';
import { workExperience, enterpriseDemoShowcase } from '../data/portfolioData';
import { soundManager } from '../utils/soundEffects';

const demoIcons = {
  Landmark,
  ShoppingBag,
  HeartPulse,
  Radio,
  Bot
};

export default function Experience() {
  const [activeIndustryFilter, setActiveIndustryFilter] = useState('All');
  const [activeArchTab, setActiveArchTab] = useState('console'); // 'console' | 'genie' | 'demos'

  const industryFilters = [
    'All',
    'Banking & FinTech',
    'Retail & E-Commerce',
    'Healthcare & Life Sciences',
    'Telecommunications',
    'Genie AI & Customer Engagement'
  ];

  const filteredDemos = (enterpriseDemoShowcase || []).filter((demo) => {
    if (activeIndustryFilter === 'All') return true;
    return demo.industry === activeIndustryFilter;
  });

  const archFlows = {
    console: {
      title: "Customer Engagement Admin Console Architecture",
      subtitle: "Enterprise Account Provisioning, Role Hierarchies & Campaign Configurations",
      steps: [
        { label: "User Auth & RBAC", desc: "Company & account hierarchy authorization checks", icon: ShieldCheck },
        { label: "REST Platform APIs", desc: "Microservices for user management & campaign data", icon: Network },
        { label: "Custom React Hooks", desc: "useJourney, useAccount, and optimistic state caching", icon: Cpu },
        { label: "Reusable UI Library", desc: "Modular Bootstrap/CSS components, forms & table grids", icon: Layers },
      ],
      outcome: "Delivered reusable admin modules supporting multi-tier customer hierarchies and resilient error boundaries."
    },
    genie: {
      title: "Genie AI Product Platform Connectivity",
      subtitle: "Connecting Interactive React UI with AI Platform Microservices",
      steps: [
        { label: "Contextual UI Triggers", desc: "User prompt chips, contextual helpers, website scrapers", icon: Sparkles },
        { label: "Platform Bridge", desc: "Asynchronous stream pipeline and token authentication", icon: Network },
        { label: "Genie AI Engine", desc: "Platform backend delivering automated suggestions", icon: Bot },
        { label: "Interactive Journey", desc: "Dynamic rendering of next-best-action engagement steps", icon: Layers },
      ],
      outcome: "Enabled real-time AI product feature demonstrations connecting client interfaces to backend intelligence services."
    },
    demos: {
      title: "10+ Multi-Industry Enterprise Demo Engine",
      subtitle: "Real-Time Calculators, Multi-Facet Filters & Simulated Portals",
      steps: [
        { label: "Industry Presets", desc: "Banking, Retail, Healthcare, and Telecommunications data", icon: Database },
        { label: "State Simulation", desc: "Real-time loan calculations, cart updates, data meters", icon: Cpu },
        { label: "Component Contracts", desc: "Typed domain interfaces and responsive layouts", icon: Layers },
        { label: "Stakeholder Demo", desc: "Interactive customer scenarios for cross-functional teams", icon: CheckCircle2 },
      ],
      outcome: "Shipped 10+ high-fidelity client demos proving platform capability across multiple business domains under tight deadlines."
    }
  };

  const currentArch = archFlows[activeArchTab];

  return (
    <section id="experience" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 relative font-sans border-t border-[#E4E2DC] dark:border-[#282A26] transition-colors">
      <div className="max-w-5xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#20211F] dark:text-[#F7F6F2] text-xs font-mono font-medium mb-3 shadow-2xs"
          >
            <Briefcase className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
            <span>04 / Production Engineering & Architecture</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2] tracking-tight"
          >
            Professional Experience
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] max-w-xl leading-relaxed font-mono"
          >
            2.6 years of frontend engineering for enterprise customer engagement products, admin console architecture, Genie AI platform connectivity, and 10+ industry demos at Resulticks.
          </motion.p>
        </div>

        {/* Experience Timeline Card */}
        {(workExperience || []).map((exp) => {
          const bullets = exp.bullets || exp.responsibilities || [];
          const techList = exp.tech || exp.techStack || [];
          const summaryText = exp.summary || exp.overview || '';
          const durationLabel = exp.tenure || exp.duration || '2.6 Years';

          return (
            <motion.div
              key={exp.id || 'exp-card'}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="editorial-card p-7 sm:p-10 rounded-3xl shadow-editorial relative overflow-hidden text-left mb-12"
            >
              {/* Top Meta Bar */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E2DC] dark:border-[#282A26] pb-6">
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-[#E9E4D9] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74] font-mono font-semibold text-xs mb-2">
                    <span>{durationLabel}</span>
                    <span>•</span>
                    <span>{exp.period}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#20211F] dark:text-[#F7F6F2]">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] font-mono mt-1">
                    <Building2 className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                    <span className="font-semibold text-[#20211F] dark:text-[#F7F6F2]">{exp.company}</span>
                    {exp.location && <span>({exp.location})</span>}
                  </div>
                </div>

                {/* Status Badge */}
                <div className="px-3 py-1.5 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-xs font-mono text-right">
                  <div className="text-[10px] text-[#777872] dark:text-[#9B9C96]">Role Scope</div>
                  <div className="font-bold text-[#426B57] dark:text-[#5D8B74]">Frontend Development</div>
                </div>
              </div>

              {/* Narrative Overview */}
              {summaryText && (
                <p className="mt-6 text-sm text-[#777872] dark:text-[#9B9C96] leading-relaxed">
                  {summaryText}
                </p>
              )}

              {/* Bullet Points with Forest Green Indicators */}
              {bullets.length > 0 && (
                <div className="mt-6 space-y-3">
                  <div className="text-xs font-bold font-mono uppercase tracking-wider text-[#20211F] dark:text-[#F7F6F2]">
                    Key Engineering Responsibilities & Impact:
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {bullets.map((item, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#20211F] dark:text-[#E6E6E3]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#426B57] dark:bg-[#5D8B74] mt-2 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack Tags */}
              {techList.length > 0 && (
                <div className="mt-8 pt-6 border-t border-[#E4E2DC] dark:border-[#282A26] flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-[#777872] dark:text-[#9B9C96] mr-1">Production Technologies:</span>
                  {techList.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 text-xs font-mono rounded-lg bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#E6E6E3]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}

        {/* Interactive Architecture & System Flow Inspector */}
        <div className="mb-16 editorial-card p-6 sm:p-8 rounded-3xl shadow-editorial text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-[#E4E2DC] dark:border-[#282A26]">
            <div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />
                <h3 className="text-base sm:text-lg font-bold font-heading text-[#20211F] dark:text-[#F7F6F2]">
                  Interactive System Architecture & Data Flow
                </h3>
              </div>
              <p className="text-xs text-[#777872] dark:text-[#9B9C96] font-mono mt-0.5">
                Inspect how frontend interfaces connected to enterprise APIs and platform services at Resulticks
              </p>
            </div>

            {/* Architecture Tabs */}
            <div className="flex items-center gap-1 bg-[#FAF8F4] dark:bg-[#181917] p-1 rounded-xl border border-[#E4E2DC] dark:border-[#282A26]">
              {[
                { id: 'console', label: 'Admin Console' },
                { id: 'genie', label: 'Genie AI' },
                { id: 'demos', label: '10+ Demos' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    soundManager.playClick();
                    setActiveArchTab(tab.id);
                  }}
                  className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-colors ${
                    activeArchTab === tab.id
                      ? 'bg-[#FFFFFF] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74] font-semibold border border-[#E4E2DC] dark:border-[#383B33] shadow-2xs'
                      : 'text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Current Architecture Diagram Pipeline */}
          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-sm text-[#20211F] dark:text-[#F7F6F2]">
                {currentArch.title}
              </h4>
              <p className="text-xs text-[#777872] dark:text-[#9B9C96] font-mono mt-0.5">
                {currentArch.subtitle}
              </p>
            </div>

            {/* Sequential Flow Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              {currentArch.steps.map((step, sIdx) => {
                const StepIcon = step.icon;
                return (
                  <div
                    key={sIdx}
                    className="relative p-4 rounded-2xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div className="p-2 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74]">
                          <StepIcon className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-mono text-[#777872] dark:text-[#9B9C96]">
                          Step 0{sIdx + 1}
                        </span>
                      </div>
                      <div className="font-bold text-xs text-[#20211F] dark:text-[#F7F6F2] mb-1">
                        {step.label}
                      </div>
                      <div className="text-[11px] text-[#777872] dark:text-[#9B9C96] leading-relaxed">
                        {step.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Architectural Outcome Note */}
            <div className="p-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] flex items-center gap-2 text-xs text-[#20211F] dark:text-[#E6E6E3]">
              <CheckCircle2 className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74] shrink-0" />
              <span><strong>Engineering Outcome:</strong> {currentArch.outcome}</span>
            </div>
          </div>
        </div>

        {/* 10+ Multi-Industry Enterprise Demos Gallery */}
        <div className="text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />
                <h3 className="text-xl sm:text-2xl font-bold font-heading text-[#20211F] dark:text-[#F7F6F2]">
                  10+ Multi-Industry Enterprise Demos
                </h3>
              </div>
              <p className="text-xs text-[#777872] dark:text-[#9B9C96] font-mono mt-1">
                Interactive client demos built to demonstrate platform capability across key business verticals.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="overflow-x-auto no-scrollbar flex items-center gap-1.5 py-1">
              {industryFilters.map((ind) => {
                const isSelected = activeIndustryFilter === ind;
                return (
                  <button
                    key={ind}
                    onClick={() => {
                      soundManager.playClick();
                      setActiveIndustryFilter(ind);
                    }}
                    className={`shrink-0 px-3 py-1 rounded-full text-xs font-mono transition-colors ${
                      isSelected
                        ? 'bg-[#426B57] text-white dark:bg-[#5D8B74] dark:text-[#151614] font-semibold'
                        : 'bg-[#FFFFFF] dark:bg-[#1C1E1B] text-[#777872] dark:text-[#9B9C96] border border-[#E4E2DC] dark:border-[#282A26] hover:text-[#20211F]'
                    }`}
                  >
                    {ind}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Demos Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <AnimatePresence mode="popLayout">
              {filteredDemos.map((demo) => {
                const iconKey = demo.icon || demo.iconName;
                const IconComponent = demoIcons[iconKey] || Landmark;
                const demoHighlights = Array.isArray(demo.highlights) 
                  ? demo.highlights 
                  : (demo.highlight ? [demo.highlight] : []);
                const demoTech = Array.isArray(demo.tech) ? demo.tech : [];
                const demoDesc = demo.shortDesc || demo.description || '';

                return (
                  <motion.div
                    key={demo.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    whileHover={{ y: -3 }}
                    className="editorial-card p-6 rounded-2xl shadow-editorial hover:border-[#426B57] dark:hover:border-[#5D8B74] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74]">
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <span className="text-xs font-mono font-semibold text-[#426B57] dark:text-[#5D8B74]">
                            {demo.industry}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#777872] dark:text-[#9B9C96]">
                          Resulticks Demo
                        </span>
                      </div>

                      <h4 className="text-base font-bold font-heading text-[#20211F] dark:text-[#F7F6F2] mb-2">
                        {demo.title}
                      </h4>

                      {demoDesc && (
                        <p className="text-xs text-[#777872] dark:text-[#9B9C96] leading-relaxed mb-4">
                          {demoDesc}
                        </p>
                      )}

                      {/* Architecture features */}
                      {demoHighlights.length > 0 && (
                        <div className="space-y-1.5 mb-4">
                          {demoHighlights.map((h, hIdx) => (
                            <div key={hIdx} className="flex items-start gap-2 text-xs text-[#20211F] dark:text-[#E6E6E3]">
                              <span className="w-1 h-1 rounded-full bg-[#426B57] dark:bg-[#5D8B74] mt-1.5 shrink-0" />
                              <span>{h}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Tech Badges */}
                    {demoTech.length > 0 && (
                      <div className="pt-3 border-t border-[#E4E2DC] dark:border-[#282A26] flex flex-wrap items-center gap-1.5">
                        {demoTech.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 text-[10px] font-mono rounded bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#777872] dark:text-[#9B9C96]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
