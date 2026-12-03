import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ENGINEERING_PROCESS, LEARNING_ITEMS } from '../data/portfolioContent';
import ArchitectureMindmapFlow from './ArchitectureMindmapFlow';

export default function ProcessAndLearningSection() {
  return (
    <motion.section
      id="learning"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-10 sm:py-12 md:py-16 space-y-12 sm:space-y-16"
    >
      {/* 4-Step Engineering Process Pipeline */}
      <div>
        <div className="mb-8">
          <span className="inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#8B5CF6] mb-2">
            Engineering Process
          </span>
          <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-[#0B0F19] dark:text-[#F8FAFC]">
            How I Ship Production Software
          </h2>
          <p className="mt-1.5 text-[15px] sm:text-[16px] text-[#667085] dark:text-[#94A3B8]">
            A 4-step pipeline combining modular frontend architecture with AI-assisted velocity and strict review.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ENGINEERING_PROCESS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-[20px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/[0.08] p-6 shadow-card hover:-translate-y-1 motion-reduce:transform-none hover:border-[#6927FF]/40 dark:hover:border-[#8B5CF6]/45 transition-[transform,border-color] duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[13px] font-bold px-2.5 py-1 rounded-lg bg-[#F3EEFF] dark:bg-[#6927FF]/20 text-[#6927FF] dark:text-[#C4B5FD] border border-transparent dark:border-[#6927FF]/30">
                  {item.step}
                </span>
                {idx < ENGINEERING_PROCESS.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-[#98A2B3] dark:text-[#64748B]" />
                )}
              </div>
              <h3 className="text-[18px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] tracking-[-0.02em] mb-1">
                {item.title}
              </h3>
              <p className="text-[12px] font-semibold text-[#6927FF] dark:text-[#8B5CF6] mb-2.5">
                {item.subtitle}
              </p>
              <p className="text-[14px] leading-[1.6] text-[#475467] dark:text-[#94A3B8]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Interactive System Architect & AI Agent Engineering Mindmap */}
      <ArchitectureMindmapFlow />

      {/* Active Learning & Growth */}
      <div>
        <div className="mb-6">
          <h3 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#0B0F19] dark:text-[#F8FAFC]">
            Continuous Learning
          </h3>
          <p className="mt-1 text-[15px] text-[#667085] dark:text-[#94A3B8]">
            Technologies and patterns I am actively deepening alongside my core frontend work.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {LEARNING_ITEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-[18px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/[0.08] p-6 shadow-card flex flex-col gap-3"
            >
              <div>
                <span className="inline-block text-[11px] font-bold px-2.5 py-1 rounded-md bg-[#FFFAEB] dark:bg-[#F59E0B]/15 text-[#B54708] dark:text-[#FBBF24] border border-[#FEDF89] dark:border-[#F59E0B]/30">
                  {item.status}
                </span>
              </div>
              <h4 className="text-[17px] font-bold text-[#0B0F19] dark:text-[#F8FAFC]">
                {item.title}
              </h4>
              <p className="text-[14px] leading-[1.6] text-[#475467] dark:text-[#94A3B8]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
