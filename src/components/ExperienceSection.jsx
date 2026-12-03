import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, Mic, Settings, Layers, GraduationCap } from 'lucide-react';
import { EXPERIENCE, EDUCATION } from '../data/portfolioContent';

const PILLAR_ICONS = [Mic, Settings, Layers];

export default function ExperienceSection() {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-10 sm:py-12 md:py-16"
    >
      <div className="mb-8">
        <span className="inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#8B5CF6] mb-2">
          Professional Experience
        </span>
        <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-[#0B0F19] dark:text-[#F8FAFC]">
          Where I&apos;ve Engineered Products
        </h2>
      </div>

      <div className="rounded-[22px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/[0.08] p-5 sm:p-7 md:p-9 shadow-card">
        {/* Top Employer Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-7 border-b border-[#EEF0F4] dark:border-white/[0.08]">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-[14px] bg-[#F3EEFF] dark:bg-[#6927FF]/20 border border-[#D9C6FF] dark:border-[#6927FF]/40 flex items-center justify-center text-[#6927FF] dark:text-[#A78BFA] shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-[20px] sm:text-[22px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] tracking-[-0.02em]">
                {EXPERIENCE.company}
              </h3>
              <p className="text-[15px] font-medium text-[#475467] dark:text-[#94A3B8]">
                {EXPERIENCE.role}
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F3F4F8] dark:bg-white/[0.06] border border-transparent dark:border-white/[0.08] text-[#344054] dark:text-[#CBD5E1] text-[13px] font-semibold self-start md:self-auto">
            <Calendar className="w-4 h-4 text-[#6927FF] dark:text-[#A78BFA]" />
            <span>{EXPERIENCE.period}</span>
          </div>
        </div>

        {/* Summary */}
        <p className="mt-6 text-[15px] sm:text-[16px] leading-[1.65] text-[#475467] dark:text-[#94A3B8] max-w-[860px]">
          {EXPERIENCE.summary}
        </p>

        {/* 3 Engineering Impact Pillars */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
          {EXPERIENCE.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.title}
                className="rounded-[16px] bg-[#FAFAFC] dark:bg-[#141B2D]/80 border border-[#EEF0F4] dark:border-white/[0.06] p-5 hover:border-[#D0D5DD] dark:hover:border-white/15 transition-colors"
              >
                <div className="w-9 h-9 rounded-[10px] bg-white dark:bg-white/[0.06] border border-[#EEF0F4] dark:border-white/10 flex items-center justify-center text-[#6927FF] dark:text-[#A78BFA] mb-3.5 shadow-sm">
                  <Icon className="w-4 h-4" />
                </div>
                <h4 className="text-[16px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] mb-1.5">
                  {pillar.title}
                </h4>
                <p className="text-[14px] leading-[1.6] text-[#475467] dark:text-[#94A3B8]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Education Strip */}
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        {EDUCATION.map((edu) => (
          <div
            key={edu.degree}
            className="rounded-[18px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/[0.08] px-5 py-4 flex items-center justify-between gap-4 shadow-card"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-[12px] bg-[#F3EEFF] dark:bg-[#6927FF]/20 text-[#6927FF] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-[15px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] truncate">
                  {edu.degree}
                </h4>
                <p className="text-[13px] text-[#475467] dark:text-[#94A3B8] truncate">
                  {edu.institution}
                </p>
              </div>
            </div>
            <span className="font-mono text-[12px] font-semibold text-[#6927FF] dark:text-[#A78BFA] shrink-0">
              {edu.period}
            </span>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
