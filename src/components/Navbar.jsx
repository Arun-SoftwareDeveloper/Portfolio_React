import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Menu,
  X,
  Sun,
  Moon,
  ArrowUpRight,
  Home,
  FolderGit2,
  Briefcase,
  Cpu,
  Sparkles,
  Download,
} from 'lucide-react';
import { CANDIDATE } from '../data/portfolioContent';
import ThemeSwitcher from './theme-switcher/ThemeSwitcher';
import BrandCircuitLogo from './BrandCircuitLogo';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', hint: 'Overview & Role', href: '#home', icon: Home },
  { id: 'projects', label: 'Projects', hint: 'Genie · RESUL · NEXUS', href: '#projects', icon: FolderGit2 },
  { id: 'experience', label: 'Experience', hint: 'Resulticks · ~3 Yrs', href: '#experience', icon: Briefcase },
  { id: 'skills', label: 'Skills', hint: 'React · TS · Node · AI', href: '#skills', icon: Cpu },
  { id: 'learning', label: 'Learning', hint: 'Cloud · Docker · K8s', href: '#learning', icon: Sparkles },
];

export default function Navbar({ isDark, onToggleTheme, onNavigateHome, isSubpage = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    if (isSubpage) return undefined;
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isSubpage]);

  return (
    <header className="sticky top-0 z-50 w-full px-3 sm:px-6 pt-3 pb-1 pointer-events-none">
      <div className="pointer-events-auto max-w-[1280px] mx-auto h-[60px] md:h-[64px] px-3.5 sm:px-5 rounded-2xl bg-white/85 dark:bg-[#0B101D]/85 backdrop-blur-xl border border-[#EEF0F4] dark:border-white/[0.1] shadow-[0_8px_30px_rgba(11,15,25,0.06)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.45)] flex items-center justify-between gap-2 lg:gap-3 transition-colors duration-300">
        {/* Left: Circuit Logo + Name + AR/dev Tag */}
        <a
          href="#home"
          onClick={(e) => {
            if (isSubpage && onNavigateHome) {
              e.preventDefault();
              onNavigateHome();
            }
          }}
          className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] rounded-lg min-w-0 shrink-0"
        >
          <BrandCircuitLogo className="h-[28px] sm:h-[30px] w-auto shrink-0 group-hover:scale-105 transition-transform duration-200" />
          <span className="text-[14px] lg:text-[16px] font-bold tracking-[-0.02em] text-[#0B0F19] dark:text-[#F8FAFC] whitespace-nowrap">
            {CANDIDATE.name}
          </span>
          <span className="hidden xl:inline-block font-mono text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#F3EEFF] dark:bg-[#6927FF]/20 text-[#6927FF] dark:text-[#C4B5FD] border border-[#D9C6FF] dark:border-[#6927FF]/40">
            {CANDIDATE.brandTag}
          </span>
        </a>

        {/* Center: Segmented Glass Navigation Pill with Animated Active Indicator */}
        <nav
          className="hidden md:flex items-center gap-0.5 lg:gap-1 p-1 rounded-full bg-[#F3F4F8]/90 dark:bg-white/[0.04] border border-[#EEF0F4] dark:border-white/[0.08] shrink-0"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = !isSubpage && activeId === item.id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  setActiveId(item.id);
                  if (isSubpage && onNavigateHome) {
                    e.preventDefault();
                    onNavigateHome();
                  }
                }}
                className={`relative px-2.5 lg:px-3.5 py-1.5 rounded-full text-[12px] lg:text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] ${
                  isActive
                    ? 'text-[#0B0F19] dark:text-white'
                    : 'text-[#475467] dark:text-[#94A3B8] hover:text-[#0B0F19] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white dark:bg-white/[0.13] shadow-sm -z-10"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Controls + Primary Contact CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <ThemeSwitcher />

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#EEF0F4] dark:border-white/15 bg-[#FAFAFC] dark:bg-white/[0.05] text-[#475467] dark:text-[#CBD5E1] hover:border-[#6927FF] hover:text-[#6927FF] dark:hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF]"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center gap-1 h-9 px-3.5 lg:px-4 rounded-full bg-[#6927FF] hover:bg-[#591EE5] text-white font-semibold text-[12px] lg:text-[13px] whitespace-nowrap shadow-[0_4px_16px_rgba(105,39,255,0.35)] hover:shadow-[0_6px_20px_rgba(105,39,255,0.45)] active:scale-[0.98] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF]"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-xl border border-[#EEF0F4] dark:border-white/15 text-[#0B0F19] dark:text-white hover:bg-[#F3F4F8] dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto md:hidden mt-2.5 max-w-[1280px] mx-auto rounded-[22px] bg-white/95 dark:bg-[#0B1120]/95 backdrop-blur-2xl border border-[#E5E7EB] dark:border-white/12 p-3.5 shadow-[0_24px_60px_rgba(11,15,25,0.28)]"
          >
            {/* Recruiter Quick-Status Strip */}
            <div className="mb-3 rounded-2xl bg-gradient-to-r from-[#6927FF]/10 via-[#3B82F6]/10 to-[#10B981]/10 dark:from-[#6927FF]/20 dark:via-[#3B82F6]/15 dark:to-[#10B981]/15 border border-[#6927FF]/20 dark:border-white/10 px-3.5 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span className="text-[11.5px] font-bold tracking-tight text-[#0B0F19] dark:text-white truncate">
                    Immediate Joiner · Open to Relocation
                  </span>
                </div>
                <span className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/80 dark:bg-white/10 text-[#6927FF] dark:text-[#C4B5FD]">
                  ~3 Yrs Exp
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-[#475467] dark:text-[#94A3B8] truncate">
                Frontend · Full-Stack · AI Application Engineer
              </p>
            </div>

            {/* 2-Column Bento Navigation Grid */}
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeId === item.id;
                const isFullSpan = idx === NAV_ITEMS.length - 1 && NAV_ITEMS.length % 2 === 1;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`group flex items-center gap-2.5 p-2.5 rounded-xl border transition-all ${
                      isFullSpan ? 'col-span-2' : ''
                    } ${
                      isActive
                        ? 'bg-[#F3EEFF] dark:bg-[#6927FF]/20 border-[#6927FF]/35 dark:border-[#8B5CF6]/50 text-[#6927FF] dark:text-white shadow-[0_4px_16px_rgba(105,39,255,0.12)]'
                        : 'bg-[#F9FAFB] dark:bg-white/[0.03] border-[#EEF0F4] dark:border-white/[0.07] text-[#344054] dark:text-[#CBD5E1] hover:border-[#6927FF]/30 hover:bg-[#F3EEFF]/50 dark:hover:bg-white/[0.06]'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#6927FF] text-white'
                          : 'bg-white dark:bg-white/[0.06] text-[#667085] dark:text-[#94A3B8] group-hover:text-[#6927FF] dark:group-hover:text-white border border-[#EEF0F4] dark:border-white/10'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold leading-tight truncate">
                        {item.label}
                      </div>
                      <div className="text-[10px] text-[#667085] dark:text-[#94A3B8] truncate mt-0.5">
                        {item.hint}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>

            {/* Dual Recruiter Action Footer */}
            <div className="mt-3 grid grid-cols-5 gap-2">
              <a
                href={CANDIDATE.links.resume}
                download="Arun_Ramasamy_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="col-span-2 h-[42px] rounded-xl border border-[#D0D5DD] dark:border-white/15 bg-[#F9FAFB] dark:bg-white/[0.04] hover:bg-[#F3F4F8] dark:hover:bg-white/10 text-[#0B0F19] dark:text-white font-semibold text-[13px] flex items-center justify-center gap-1.5 transition-all"
              >
                <Download className="w-3.5 h-3.5 text-[#6927FF] dark:text-[#C4B5FD]" />
                <span>Resume</span>
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="col-span-3 h-[42px] rounded-xl bg-gradient-to-r from-[#6927FF] to-[#5115E0] hover:brightness-110 text-white font-semibold text-[13.5px] flex items-center justify-center gap-1.5 shadow-[0_6px_20px_rgba(105,39,255,0.35)] transition-all"
              >
                <span>Hire / Contact Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
