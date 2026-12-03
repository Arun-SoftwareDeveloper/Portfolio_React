import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioContent';

const DARK_BADGE_MAP = {
  frontend: 'dark:bg-[#10B981]/10 dark:text-[#34D399] dark:border-[#10B981]/30',
  backend: 'dark:bg-[#3B82F6]/15 dark:text-[#60A5FA] dark:border-[#3B82F6]/30',
  ai: 'dark:bg-[#8B5CF6]/15 dark:text-[#C4B5FD] dark:border-[#8B5CF6]/30',
  devops: 'dark:bg-[#F59E0B]/15 dark:text-[#FBBF24] dark:border-[#F59E0B]/30',
};

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'production', label: 'Production' },
  { id: 'projects', label: 'Projects' },
  { id: 'ai', label: 'AI Integration' },
  { id: 'learning', label: 'Learning' },
];

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [expandedCards, setExpandedCards] = useState({});

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.filterGroup === activeFilter);

  const toggleExpand = (id) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-10 sm:py-12 md:py-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
        <div>
          <span className="inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#8B5CF6] mb-2">
            Technical Capability Matrix
          </span>
          <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-[#0B0F19] dark:text-[#F8FAFC]">
            Skills &amp; Engineering Stack
          </h2>
          <p className="mt-1.5 text-[15px] sm:text-[16px] text-[#667085] dark:text-[#94A3B8]">
            Clearly scoped across production experience, full-stack personal projects, and active cloud/DevOps learning.
          </p>
        </div>

        {/* Interactive Scope Filter */}
        <div
          className="inline-flex flex-wrap gap-1.5 p-1 rounded-2xl sm:rounded-full bg-[#F3F4F8] dark:bg-white/[0.06] border border-[#EEF0F4] dark:border-white/10 self-start lg:self-end lg:shrink-0"
          role="group"
          aria-label="Filter skills by experience level"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = activeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setActiveFilter(opt.id)}
                aria-pressed={isActive}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold whitespace-nowrap transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] ${
                  isActive
                    ? 'bg-[#6927FF] text-white shadow-sm'
                    : 'text-[#475467] dark:text-[#94A3B8] hover:text-[#0B0F19] dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className={`grid gap-4 sm:gap-5 items-start ${
          visibleCategories.length === 1
            ? 'grid-cols-1 max-w-[540px]'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
        }`}
      >
        {visibleCategories.map((category, idx) => {
          const isExpanded = Boolean(expandedCards[category.id]);
          const hasOverflow = category.skills.length > 7;

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-[20px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] dark:border-white/[0.08] p-5 shadow-card flex flex-col justify-between gap-4 hover:-translate-y-1 motion-reduce:transform-none hover:shadow-card-hover hover:border-[#6927FF]/40 dark:hover:border-[#8B5CF6]/45 transition-[transform,box-shadow,border-color] duration-300"
            >
              <div>
                <span
                  className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-md border mb-3 ${category.badgeStyle} ${DARK_BADGE_MAP[category.id] || ''}`}
                >
                  {category.badge}
                </span>
                <h3 className="text-[17px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] tracking-[-0.02em] mb-1.5">
                  {category.title}
                </h3>
                <p className="text-[12px] leading-relaxed text-[#667085] dark:text-[#94A3B8] mb-3.5 min-h-[38px]">
                  {category.scopeDescription}
                </p>

                {/* Bounded Max-Height Scrollable Box with Smooth Expand */}
                <div className="relative">
                  <div
                    className={`skill-scroll overflow-y-auto pr-1 transition-[max-height] duration-300 ease-out ${
                      isExpanded ? 'max-h-[540px]' : 'max-h-[168px]'
                    }`}
                  >
                    <div className="flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-2.5 py-1 rounded-[9px] bg-[#FAFAFC] dark:bg-white/[0.04] border border-[#EEF0F4] dark:border-white/[0.08] text-[12px] font-medium text-[#344054] dark:text-[#CBD5E1] hover:border-[#6927FF]/60 hover:text-[#6927FF] dark:hover:text-white transition-colors whitespace-nowrap"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Expand/Collapse Arrow Control */}
              <div className="pt-2 border-t border-[#EEF0F4] dark:border-white/[0.06] flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#98A2B3] dark:text-[#64748B]">
                  {category.skills.length} skills
                </span>
                {hasOverflow ? (
                  <button
                    type="button"
                    onClick={() => toggleExpand(category.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#6927FF] dark:text-[#A78BFA] hover:text-[#591EE5] dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] rounded-md px-1.5 py-0.5 transition-colors"
                  >
                    <span>{isExpanded ? 'Show less' : 'More details'}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <span className="text-[11px] text-[#98A2B3] dark:text-[#64748B]">All shown</span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
}
