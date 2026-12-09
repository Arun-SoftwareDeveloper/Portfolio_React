import React, { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { CANDIDATE } from "../data/portfolioContent";
import HeroSkybridgeBackdrop from "./HeroSkybridgeBackdrop";

const headlineContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const headlineLine = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % CANDIDATE.rotatingRoles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const activeRole = CANDIDATE.rotatingRoles[roleIndex];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#EEF0F4]/60 dark:border-white/[0.06]"
    >
      {/* Full-bleed Light & Dark Architectural Skybridge Backdrop */}
      <HeroSkybridgeBackdrop />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 pt-8 pb-14 sm:pt-12 sm:pb-18 md:pt-18 md:pb-24">
        <div className="w-full max-w-[580px] flex flex-col items-start">
          {/* Subtle Rotating Role Eyebrow */}
          <div className="mb-3 flex flex-wrap items-center gap-2 min-h-[24px]">
            <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#8B5CF6]">
              Software Engineer
            </span>
            <span
              aria-hidden="true"
              className="text-[#98A2B3] dark:text-[#64748B] text-[12px]"
            >
              ·
            </span>
            <div className="relative h-[20px] flex items-center overflow-hidden">
              {prefersReducedMotion ? (
                <span className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#475467] dark:text-[#CBD5E1]">
                  {CANDIDATE.rotatingRoles[0]}
                </span>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeRole}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#475467] dark:text-[#CBD5E1] whitespace-nowrap"
                  >
                    {activeRole}
                  </motion.span>
                </AnimatePresence>
              )}
            </div>
          </div>

          {/* Headline Stack */}
          <motion.h1
            variants={headlineContainer}
            initial="hidden"
            animate="visible"
            className="text-[44px] sm:text-[60px] lg:text-[72px] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#0B0F19] dark:text-[#F8FAFC]"
          >
            <motion.span variants={headlineLine} className="block">
              Build
            </motion.span>
            <motion.span variants={headlineLine} className="block">
              Innovate
            </motion.span>
            <motion.span
              variants={headlineLine}
              className="block text-[#6927FF] dark:text-[#7C3AED]"
            >
              Grow{" "}
              <span
                aria-hidden="true"
                className="inline-block motion-safe:animate-cursor-blink"
              >
                _
              </span>
            </motion.span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-[16px] sm:text-[18px] leading-[1.6] text-[#475467] dark:text-[#CBD5E1]"
          >
            {CANDIDATE.experienceSummary}
          </motion.p>

          {/* Availability Pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 flex flex-wrap items-center gap-2.5"
          >
            {CANDIDATE.pills.map((pill) => (
              <span
                key={pill.label}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-semibold border ${
                  pill.variant === "green"
                    ? "bg-[#ECFDF3] dark:bg-[#10B981]/15 text-[#027A48] dark:text-[#34D399] border-[#A6F4C5] dark:border-[#10B981]/30"
                    : "bg-[#F3EEFF] dark:bg-[#8B5CF6]/20 text-[#6927FF] dark:text-[#C4B5FD] border-[#D9C6FF] dark:border-[#8B5CF6]/35"
                }`}
              >
                {pill.variant === "green" && (
                  <span
                    aria-hidden="true"
                    className="w-2 h-2 rounded-full bg-[#10B981]"
                  />
                )}
                {pill.label}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 sm:mt-8 w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 h-[50px] px-7 rounded-full bg-[#0D111C] dark:bg-white text-white dark:text-[#0D111C] font-semibold text-[15px] hover:bg-[#1F273B] dark:hover:bg-[#E2E8F0] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] transition-all duration-200 shadow-dark-btn"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </a>

            <a
              href={CANDIDATE.links.resume}
              download="Arun_Ramasamy_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 h-[50px] px-6 rounded-full border border-[#D0D5DD] dark:border-white/20 bg-white/90 dark:bg-[#0E1424]/70 backdrop-blur-sm text-[#344054] dark:text-[#F8FAFC] font-semibold text-[15px] hover:border-[#6927FF] hover:text-[#6927FF] hover:bg-[#F3EEFF] dark:hover:border-[#8B5CF6] dark:hover:bg-[#6927FF]/20 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] transition-all duration-200"
            >
              Download Resume
              <Download className="w-4 h-4" />
            </a>
          </motion.div>

          {/* 3-Pillar Engineering Snapshot */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 w-full pt-6 border-t border-[#EEF0F4] dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {CANDIDATE.engineeringPillars.map((pillar) => (
              <div key={pillar.label} className="min-w-0">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#6927FF] dark:text-[#8B5CF6]">
                  {pillar.label}
                </p>
                <p className="mt-0.5 text-[13px] font-semibold text-[#0B0F19] dark:text-[#F8FAFC] leading-snug">
                  {pillar.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
