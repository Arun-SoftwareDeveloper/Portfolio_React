import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, Settings, ShoppingBag, ArrowRight, ChevronDown } from 'lucide-react';

function ProjectIcon({ type }) {
  if (type === 'genie') return <Sparkles className="w-6 h-6 text-white" />;
  if (type === 'resul') return <Settings className="w-6 h-6 text-white" />;
  return <ShoppingBag className="w-6 h-6 text-white" />;
}

const DARK_BORDER_GLOW = {
  genie:
    'dark:border-[#1890FF]/45 dark:hover:border-[#38BDF8]/70 dark:shadow-[0_0_32px_-10px_rgba(24,144,255,0.3)]',
  resul:
    'dark:border-[#FF7A00]/45 dark:hover:border-[#FB923C]/70 dark:shadow-[0_0_32px_-10px_rgba(255,122,0,0.28)]',
  nexus:
    'dark:border-[#10B981]/45 dark:hover:border-[#34D399]/70 dark:shadow-[0_0_32px_-10px_rgba(16,185,129,0.28)]',
};

export function ProjectCard({
  title,
  subtitle,
  badge,
  badgeType,
  iconColor,
  iconType,
  tags,
  highlights = [],
  ctaLabel = 'Explore',
  onSelect,
}) {
  const [expanded, setExpanded] = useState(false);
  const isPro = badgeType === 'pro';
  const darkBorder = DARK_BORDER_GLOW[iconType] || 'dark:border-white/10';

  return (
    <article
      className={`group rounded-[20px] bg-white dark:bg-[#0E1424]/90 border border-[#EEF0F4] ${darkBorder} p-5 sm:p-7 flex flex-col justify-between gap-5 shadow-card hover:-translate-y-1.5 motion-reduce:transform-none hover:shadow-card-hover hover:border-[#D0D5DD] transition-[transform,box-shadow,border-color] duration-300`}
    >
      <div className="w-full flex justify-between items-center gap-3">
        <div
          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-[14px] ${iconColor} flex items-center justify-center text-white shrink-0`}
        >
          <ProjectIcon type={iconType} />
        </div>
        <span
          className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-md tracking-wide text-right sm:whitespace-nowrap ${
            isPro
              ? 'bg-[#ECFDF3] dark:bg-[#10B981]/10 text-[#027A48] dark:text-[#34D399] border border-[#A6F4C5] dark:border-[#10B981]/30'
              : 'bg-[#EFF8FF] dark:bg-[#3B82F6]/15 text-[#175CD3] dark:text-[#60A5FA] border border-[#B2DDFF] dark:border-[#3B82F6]/30'
          }`}
        >
          {badge}
        </span>
      </div>

      <div className="flex-1 flex flex-col">
        <h3 className="text-[22px] font-bold text-[#0B0F19] dark:text-[#F8FAFC] mb-1.5 tracking-[-0.02em]">
          {title}
        </h3>
        <p className="text-[15px] text-[#475467] dark:text-[#94A3B8] leading-relaxed mb-4">
          {subtitle}
        </p>

        {/* Progressive Disclosure Quick Highlights (Smooth Max-Height Animation) */}
        <AnimatePresence initial={false}>
          {expanded && highlights.length > 0 && (
            <motion.div
              key="quick-highlights"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <ul className="mb-4 space-y-1.5 text-[13px] text-[#344054] dark:text-[#CBD5E1] bg-[#FAFAFC] dark:bg-white/[0.04] border border-[#EEF0F4] dark:border-white/[0.06] rounded-xl p-3">
                {highlights.slice(0, 2).map((item) => (
                  <li key={item} className="leading-snug">
                    • {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto flex flex-wrap gap-1.5">
          {Array.isArray(tags) ? (
            tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-md bg-[#F3EEFF] dark:bg-white/[0.06] text-[#6927FF] dark:text-[#C4B5FD] border border-transparent dark:border-white/[0.06] text-[12px] font-medium whitespace-nowrap"
              >
                {tag}
              </span>
            ))
          ) : (
            <p className="text-[13px] font-medium text-[#6927FF] dark:text-[#A78BFA]">{tags}</p>
          )}
        </div>
      </div>

      <div className="w-full flex flex-wrap items-center justify-between gap-2 pt-1">
        {highlights.length > 0 ? (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#667085] dark:text-[#94A3B8] hover:text-[#6927FF] dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] rounded-md px-1 py-0.5 transition-colors"
          >
            {expanded ? 'Hide Highlights' : 'Quick Highlights'}
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
            />
          </button>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={onSelect}
          aria-label={`Explore ${title} — ${badge}`}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B0F19] dark:text-[#F8FAFC] hover:text-[#6927FF] dark:hover:text-[#A78BFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] rounded-md px-1 py-0.5 transition-colors"
        >
          {ctaLabel}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
        </button>
      </div>
    </article>
  );
}
