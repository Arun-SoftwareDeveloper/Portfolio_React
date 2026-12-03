import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Palette,
  Layers,
  Minus,
  Terminal,
  LayoutGrid,
  BookOpen,
  Check,
  ChevronDown,
} from 'lucide-react';
import { useDesignTheme } from '../../themes/ThemeProvider';

const ICON_MAP = {
  Layers,
  Minus,
  Terminal,
  LayoutGrid,
  BookOpen,
};

export default function ThemeSwitcher({ compact = false, variant = 'default' }) {
  const { activeTheme, selectTheme, currentThemeMeta, themes } = useDesignTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const ActiveIcon = ICON_MAP[currentThemeMeta.icon] || Palette;

  const triggerBase =
    variant === 'light'
      ? 'bg-white border-[#E5E7EB] text-[#111827] hover:border-[#111827]'
      : variant === 'terminal'
        ? 'bg-[#0D1318] border-[#10B981]/40 text-[#10B981] hover:border-[#10B981] font-mono'
        : variant === 'editorial'
          ? 'bg-[#F5F2EB] border-[#111111]/25 text-[#111111] hover:border-[#111111]'
          : 'bg-white dark:bg-white/[0.05] border-[#EEF0F4] dark:border-white/15 text-[#344054] dark:text-[#E2E8F0] hover:border-[#6927FF]';

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Switch portfolio design theme (current: ${currentThemeMeta.name})`}
        className={`inline-flex items-center gap-2 h-9 px-3 rounded-full border text-[12px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] ${triggerBase}`}
      >
        <ActiveIcon className="w-3.5 h-3.5 shrink-0" />
        {!compact && <span className="hidden sm:inline">{currentThemeMeta.shortName}</span>}
        <ChevronDown
          className={`w-3.5 h-3.5 opacity-70 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="listbox"
            aria-label="Portfolio Design Themes"
            className="absolute right-0 mt-2 w-[300px] sm:w-[320px] rounded-2xl bg-white dark:bg-[#0E1424] border border-[#EEF0F4] dark:border-white/15 shadow-2xl p-2 z-[70]"
          >
            <div className="px-2.5 py-1.5 mb-1 border-b border-[#EEF0F4] dark:border-white/[0.08]">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#A78BFA]">
                One Developer · Five Design Systems
              </p>
            </div>

            <div className="space-y-1">
              {themes.map((theme) => {
                const Icon = ICON_MAP[theme.icon] || Palette;
                const isSelected = theme.id === activeTheme;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      selectTheme(theme.id);
                      setOpen(false);
                    }}
                    className={`w-full text-left flex items-start gap-3 p-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] ${
                      isSelected
                        ? 'bg-[#F3EEFF] dark:bg-[#6927FF]/20'
                        : 'hover:bg-[#FAFAFC] dark:hover:bg-white/[0.05]'
                    }`}
                  >
                    {/* Visual Swatch Preview */}
                    <div
                      className="w-9 h-9 rounded-lg border border-black/10 dark:border-white/15 flex flex-col overflow-hidden shrink-0 mt-0.5"
                      style={{ backgroundColor: theme.previewColors[0] }}
                    >
                      <div className="flex-1 flex items-center justify-center">
                        <Icon
                          className="w-3.5 h-3.5"
                          style={{ color: theme.previewColors[1] }}
                        />
                      </div>
                      <div className="h-1.5 flex">
                        <div className="flex-1" style={{ backgroundColor: theme.previewColors[1] }} />
                        <div className="flex-1" style={{ backgroundColor: theme.previewColors[2] }} />
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-bold text-[#0B0F19] dark:text-white">
                          {theme.number} · {theme.name}
                        </span>
                        {isSelected && (
                          <Check className="w-3.5 h-3.5 text-[#6927FF] dark:text-[#A78BFA] shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] leading-snug text-[#667085] dark:text-[#94A3B8] mt-0.5">
                        {theme.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
