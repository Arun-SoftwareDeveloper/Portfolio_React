import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import AIOrb from './AIOrb';
import { useDesignTheme } from '../../themes/ThemeProvider';

export default function AssistantLauncher({ isOpen, onClick }) {
  const { activeTheme } = useDesignTheme();
  if (isOpen) return null;

  const launcherThemeClass =
    activeTheme === 'creative-editorial'
      ? 'bg-[#F5F2EB] border-2 border-[#111111] shadow-[4px_4px_0_#111111] hover:border-[#C83E2B]'
      : activeTheme === 'tech-terminal'
        ? 'bg-[#0D1318] border border-[#10B981]/50 shadow-[0_12px_32px_rgba(16,185,129,0.2)] hover:border-[#10B981]'
        : activeTheme === 'bento-futurism'
          ? 'bg-[#0B1022]/95 border border-[#06B6D4]/45 shadow-[0_12px_32px_rgba(6,182,212,0.25)] hover:border-[#06B6D4]'
          : activeTheme === 'neo-minimal'
            ? 'bg-white border border-[#E5E7EB] shadow-lg hover:border-[#111827]'
            : 'bg-white/95 dark:bg-[#0E1424]/95 border border-[#EEF0F4] dark:border-[#6927FF]/45 shadow-[0_12px_32px_rgba(105,39,255,0.22)] hover:border-[#6927FF]';

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group">
      {/* Tooltip */}
      <div
        role="tooltip"
        className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 absolute bottom-full right-0 mb-2.5 whitespace-nowrap px-3 py-1.5 rounded-xl bg-[#0D111C] dark:bg-[#141B2D] text-white text-[12px] font-semibold border border-white/10 shadow-lg"
      >
        Ask ARVEX <span className="text-[#A78BFA] font-mono ml-1">(Ctrl+J)</span>
      </div>

      <motion.button
        type="button"
        onClick={onClick}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Open ARVEX AI Assistant"
        className={`relative inline-flex items-center gap-2.5 h-[52px] pl-3 pr-4 sm:pr-5 rounded-full backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] transition-colors ${launcherThemeClass}`}
      >
        <AIOrb size="sm" />
        <div className="text-left">
          <div className="flex items-center gap-1.5">
            <span className="text-[13px] font-bold tracking-tight text-[#0B0F19] dark:text-white">
              ARVEX
            </span>
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]"
            />
          </div>
          <p className="hidden sm:block text-[10px] font-medium text-[#667085] dark:text-[#94A3B8]">
            Personal AI Companion
          </p>
        </div>
        <Sparkles className="w-3.5 h-3.5 text-[#6927FF] dark:text-[#A78BFA] hidden sm:block" />
      </motion.button>
    </div>
  );
}
