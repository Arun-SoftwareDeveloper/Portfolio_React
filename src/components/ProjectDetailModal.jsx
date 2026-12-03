import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Settings,
  ShoppingBag,
  Cpu,
  GitBranch,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioContent';
import { useDesignTheme } from '../themes/ThemeProvider';

function ModalIcon({ type }) {
  if (type === 'genie') return <Sparkles className="w-6 h-6 text-white" />;
  if (type === 'resul') return <Settings className="w-6 h-6 text-white" />;
  return <ShoppingBag className="w-6 h-6 text-white" />;
}

export default function ProjectDetailModal({ project, onClose, onSelectProject, onOpenNexusJourney }) {
  const { activeTheme } = useDesignTheme();
  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);

  const modalSurfaceClass =
    activeTheme === 'creative-editorial'
      ? 'bg-[#F5F2EB] border-2 border-[#111111] rounded-none'
      : activeTheme === 'tech-terminal'
        ? 'bg-[#0D1318] border border-[#10B981]/40 rounded-xl'
        : activeTheme === 'bento-futurism'
          ? 'bg-[#0B1022] border border-[#06B6D4]/30 rounded-[28px]'
          : activeTheme === 'neo-minimal'
            ? 'bg-white border border-[#E5E7EB] rounded-2xl'
            : 'bg-white dark:bg-[#0E1424] border border-[#EEF0F4] dark:border-white/10 rounded-[24px]';

  const currentIndex = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject = currentIndex > 0 ? PROJECTS[currentIndex - 1] : PROJECTS[PROJECTS.length - 1];
  const nextProject = currentIndex >= 0 && currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : PROJECTS[0];

  useEffect(() => {
    if (!project) return undefined;
    const prevFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'ArrowLeft' && onSelectProject && prevProject) {
        onSelectProject(prevProject);
        return;
      }
      if (e.key === 'ArrowRight' && onSelectProject && nextProject) {
        onSelectProject(nextProject);
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [project, onClose, onSelectProject, prevProject, nextProject]);

  const isPro = project?.badgeType === 'pro';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F19]/60 dark:bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className={`w-full max-w-[640px] max-h-[90vh] overflow-y-auto p-5 sm:p-8 shadow-2xl ${modalSurfaceClass}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className={`w-12 h-12 rounded-[14px] ${project.iconGradient} flex items-center justify-center shrink-0`}
                >
                  <ModalIcon type={project.iconType} />
                </div>
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-md mb-1.5 ${
                      isPro
                        ? 'bg-[#ECFDF3] dark:bg-[#10B981]/10 text-[#027A48] dark:text-[#34D399] border border-[#A6F4C5] dark:border-[#10B981]/30'
                        : 'bg-[#EFF8FF] dark:bg-[#3B82F6]/15 text-[#175CD3] dark:text-[#60A5FA] border border-[#B2DDFF] dark:border-[#3B82F6]/30'
                    }`}
                  >
                    {project.badge}
                  </span>
                  <h3 id="project-modal-title" className="text-[24px] font-bold text-[#0B0F19] dark:text-[#F8FAFC]">
                    {project.title}
                  </h3>
                </div>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-[#F3F4F8] dark:bg-white/[0.06] hover:bg-[#E5E7EB] dark:hover:bg-white/15 flex items-center justify-center text-[#475467] dark:text-[#CBD5E1] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="mt-3 text-[13px] font-semibold text-[#6927FF] dark:text-[#A78BFA]">
              {project.details.context}
            </p>
            <p className="mt-3 text-[15px] leading-[1.65] text-[#475467] dark:text-[#94A3B8]">
              {project.details.overview}
            </p>

            {project.details.architectureFlow && (
              <div className="mt-5 rounded-[16px] bg-[#FAFAFC] dark:bg-[#141B2D] border border-[#EEF0F4] dark:border-white/[0.08] p-4">
                <h4 className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#667085] dark:text-[#94A3B8] mb-2.5 flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5 text-[#6927FF] dark:text-[#A78BFA]" />
                  System Architecture Flow
                </h4>
                <div className="flex flex-wrap items-center gap-1.5">
                  {project.details.architectureFlow.map((node, idx) => (
                    <React.Fragment key={node}>
                      <span className="font-mono text-[12px] font-medium px-2.5 py-1 rounded-lg bg-white dark:bg-white/[0.05] border border-[#EEF0F4] dark:border-white/10 text-[#0B0F19] dark:text-[#F8FAFC]">
                        {node}
                      </span>
                      {idx < project.details.architectureFlow.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-[#98A2B3] dark:text-[#64748B] shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6">
              <h4 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#0B0F19] dark:text-[#F8FAFC] mb-3">
                Key Engineering Contributions
              </h4>
              <ul className="space-y-2.5">
                {project.details.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[14px] text-[#344054] dark:text-[#CBD5E1]">
                    <CheckCircle2 className="w-4 h-4 text-[#6927FF] dark:text-[#A78BFA] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.details.challenges && (
              <div className="mt-6 rounded-[16px] bg-[#FAFAFC] dark:bg-[#141B2D] border border-[#EEF0F4] dark:border-white/[0.08] p-4 sm:p-5">
                <h4 className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#0B0F19] dark:text-[#F8FAFC] mb-2.5 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#6927FF] dark:text-[#A78BFA]" />
                  Technical Challenges &amp; Trade-offs
                </h4>
                <ul className="space-y-2">
                  {project.details.challenges.map((item) => (
                    <li key={item} className="text-[13px] leading-[1.55] text-[#475467] dark:text-[#94A3B8]">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 pt-5 border-t border-[#EEF0F4] dark:border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {project.details.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-lg bg-[#FAFAFC] dark:bg-white/[0.05] border border-[#EEF0F4] dark:border-white/10 text-[12px] font-medium text-[#344054] dark:text-[#CBD5E1]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.id === 'nexus' && onOpenNexusJourney && (
                  <button
                    type="button"
                    onClick={onOpenNexusJourney}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#6927FF] hover:bg-[#591EE5] text-white text-[13px] font-semibold active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] transition-all"
                  >
                    Engineering Journey
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0D111C] dark:bg-white/10 text-white text-[13px] font-semibold hover:bg-[#1F273B] dark:hover:bg-white/20 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] transition-all"
                  >
                    View GitHub Profile
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>

            {onSelectProject && (
              <div className="mt-5 pt-4 border-t border-[#EEF0F4] dark:border-white/[0.06] flex items-center justify-between text-[13px]">
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="inline-flex items-center gap-1 font-semibold text-[#475467] dark:text-[#94A3B8] hover:text-[#6927FF] dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] rounded-md px-2 py-1 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  {prevProject.title}
                </button>
                <span className="text-[12px] text-[#98A2B3] dark:text-[#64748B]">
                  {currentIndex + 1} / {PROJECTS.length}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="inline-flex items-center gap-1 font-semibold text-[#475467] dark:text-[#94A3B8] hover:text-[#6927FF] dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] rounded-md px-2 py-1 transition-colors"
                >
                  {nextProject.title}
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
