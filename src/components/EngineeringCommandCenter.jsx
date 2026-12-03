import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GitCommit, 
  Layers, 
  Cpu, 
  Terminal, 
  Cloud, 
  CheckCircle2, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  ExternalLink,
  ShieldAlert,
  ArrowRight,
  Database,
  Code,
  FlaskConical,
  Activity
} from 'lucide-react';
import { engineeringCommandCenter } from '../data/portfolioData';
import { soundManager } from '../utils/soundEffects';

const stageIcons = {
  "01": Layers,
  "02": Code,
  "03": Code,
  "04": Database,
  "05": Cpu,
  "06": Terminal,
  "07": Cloud,
  "08": Activity,
};

export default function EngineeringCommandCenter() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const activeStage = engineeringCommandCenter[activeStageIndex];

  const handleSelectStage = (idx) => {
    soundManager.playClick();
    setActiveStageIndex(idx);
  };

  const handleNext = () => {
    soundManager.playClick();
    setActiveStageIndex((prev) => (prev + 1) % engineeringCommandCenter.length);
  };

  const handlePrev = () => {
    soundManager.playClick();
    setActiveStageIndex((prev) => (prev - 1 + engineeringCommandCenter.length) % engineeringCommandCenter.length);
  };

  const CurrentIcon = stageIcons[activeStage.stage] || Layers;

  return (
    <section id="command-center" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 relative font-sans border-t border-[#E4E2DC] dark:border-[#282A26] transition-colors">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#20211F] dark:text-[#F7F6F2] text-xs font-mono font-medium mb-3 shadow-2xs"
          >
            <GitCommit className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
            <span>02 / Lifecycle Architecture</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2] tracking-tight"
          >
            Engineering Command Center
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] max-w-2xl leading-relaxed font-mono"
          >
            An 8-stage interactive software delivery pipeline demonstrating how I scope, architect, engineer, test, containerize, and deploy resilient digital products.
          </motion.p>
        </div>

        {/* Pipeline Stepper Navigation */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3 text-xs font-mono text-[#777872] dark:text-[#9B9C96]">
            <span>Click any phase to inspect architectural decisions</span>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                aria-label="Previous Stage"
                className="p-1.5 rounded-lg border border-[#E4E2DC] dark:border-[#282A26] bg-[#FFFFFF] dark:bg-[#1C1E1B] hover:text-[#20211F] dark:hover:text-[#F7F6F2] transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <span className="font-semibold text-[#20211F] dark:text-[#F7F6F2]">
                {activeStage.stage} / 08
              </span>
              <button
                onClick={handleNext}
                aria-label="Next Stage"
                className="p-1.5 rounded-lg border border-[#E4E2DC] dark:border-[#282A26] bg-[#FFFFFF] dark:bg-[#1C1E1B] hover:text-[#20211F] dark:hover:text-[#F7F6F2] transition-colors"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Stepper Buttons Row with Scroll */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
            {engineeringCommandCenter.map((st, idx) => {
              const isSelected = idx === activeStageIndex;
              const Icon = stageIcons[st.stage] || Layers;
              return (
                <button
                  key={st.id}
                  onClick={() => handleSelectStage(idx)}
                  className={`text-left p-3 rounded-xl border transition-all duration-200 relative group ${
                    isSelected
                      ? 'bg-[#20211F] text-white dark:bg-[#F7F6F2] dark:text-[#151614] border-transparent shadow-xs'
                      : 'bg-[#FFFFFF] dark:bg-[#1C1E1B] text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2] border-[#E4E2DC] dark:border-[#282A26]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className={`text-[10px] font-mono font-bold ${
                      isSelected ? 'text-[#426B57] dark:text-[#426B57]' : 'text-[#777872] dark:text-[#9B9C96]'
                    }`}>
                      {st.stage}
                    </span>
                    <Icon className="w-3.5 h-3.5 opacity-80" />
                  </div>
                  
                  <div className="text-xs font-bold font-heading line-clamp-1">
                    {st.title.split(' ')[0]} {st.title.split(' ')[1] || ''}
                  </div>

                  {st.isLearning && (
                    <span className={`inline-block mt-1 text-[9px] font-mono px-1 rounded ${
                      isSelected 
                        ? 'bg-amber-400/20 text-amber-200 dark:bg-amber-600/30 dark:text-amber-900 font-semibold'
                        : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400'
                    }`}>
                      Lab
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Inspector Chassis */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="editorial-card p-6 sm:p-8 lg:p-10 rounded-3xl border border-[#E4E2DC] dark:border-[#282A26] shadow-editorial"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left 7 Columns: Stage Detail, Narrative & Real Implementation */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Meta Badge Row */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-[#20211F] text-white dark:bg-[#F7F6F2] dark:text-[#151614]">
                    STAGE {activeStage.stage}
                  </span>
                  
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[#E9E4D9] dark:bg-[#262824] text-[#20211F] dark:text-[#F7F6F2] border border-[#D8D2C4] dark:border-[#383B33]">
                    {activeStage.category}
                  </span>

                  <span className={`text-xs font-mono px-2.5 py-1 rounded-lg font-semibold border ${
                    activeStage.isLearning
                      ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/50'
                      : 'bg-[#426B57]/10 dark:bg-[#5D8B74]/15 text-[#426B57] dark:text-[#5D8B74] border-[#426B57]/20 dark:border-[#5D8B74]/30'
                  }`}>
                    {activeStage.status}
                  </span>
                </div>

                {/* Title */}
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#426B57] dark:text-[#5D8B74] shrink-0">
                    <CurrentIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2]">
                      {activeStage.title}
                    </h3>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm sm:text-base text-[#20211F] dark:text-[#E6E6E3] leading-relaxed">
                  {activeStage.summary}
                </p>

                {/* Concrete Implementation Box */}
                <div className="p-5 rounded-2xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#426B57] dark:text-[#5D8B74]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Concrete Implementation & Production Context</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] leading-relaxed font-mono">
                    {activeStage.implementation}
                  </p>
                </div>

              </div>

              {/* Right 5 Columns: Tech Stack, Stage Metrics & Navigation */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Tools & Frameworks Used */}
                <div className="p-5 rounded-2xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26]">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#777872] dark:text-[#9B9C96] block mb-3">
                    Key Tools & Technologies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeStage.tools.map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-[#FFFFFF] dark:bg-[#1C1E1B] text-[#20211F] dark:text-[#F7F6F2] border border-[#E4E2DC] dark:border-[#282A26] shadow-2xs"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Lab Clarification Callout if Stage 6 or 7 */}
                {activeStage.isLearning ? (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-200 text-xs font-mono space-y-1">
                    <div className="flex items-center gap-1.5 font-bold">
                      <FlaskConical className="w-4 h-4" />
                      <span>Authenticity Guarantee: Hands-on Lab</span>
                    </div>
                    <p className="text-[11px] leading-relaxed opacity-90">
                      Practiced in isolated local containers and cloud environments (Ubuntu Linux EC2, Docker Compose, S3). Not represented as multi-year production SRE experience.
                    </p>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-[#426B57]/10 dark:bg-[#5D8B74]/15 border border-[#426B57]/20 text-[#426B57] dark:text-[#5D8B74] text-xs font-mono space-y-1">
                    <div className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Production / Proven Capability</span>
                    </div>
                    <p className="text-[11px] leading-relaxed opacity-90 text-[#777872] dark:text-[#9B9C96]">
                      Delivered across 2.6 years at Resulticks Edge Solutions and live verified full-stack applications.
                    </p>
                  </div>
                )}

                {/* Stage Navigator Quick Switch */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1 text-xs font-mono text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2]"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous Phase</span>
                  </button>

                  <button
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#426B57] dark:text-[#5D8B74] hover:underline"
                  >
                    <span>Next Phase</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
