import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, FileText, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { soundManager } from '../utils/soundEffects';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 font-sans"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#20211F]/70 dark:bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-4xl h-[88vh] bg-[#FFFFFF] dark:bg-[#1C1E1B] border border-[#E4E2DC] dark:border-[#282A26] rounded-3xl shadow-editorial-hover flex flex-col overflow-hidden text-left"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E4E2DC] dark:border-[#282A26] bg-[#FAF8F4] dark:bg-[#181917]">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74] border border-[#D8D2C4] dark:border-[#383B33]">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h2 id="resume-modal-title" className="text-base font-bold font-heading text-[#20211F] dark:text-[#F7F6F2] flex items-center gap-2">
                    {personalInfo.name} — Resume
                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-[#426B57] dark:text-[#5D8B74] bg-[#E9E4D9] dark:bg-[#262824] px-2 py-0.5 rounded-full border border-[#D8D2C4] dark:border-[#383B33]">
                      <CheckCircle2 className="w-3 h-3" /> Official PDF
                    </span>
                  </h2>
                  <p className="text-xs text-[#777872] dark:text-[#9B9C96] font-mono">
                    Updated {personalInfo.resume.updatedDate} • Verified Document
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.resume.url}
                  download={personalInfo.resume.fileName}
                  onClick={() => soundManager.playPop()}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-[#426B57] hover:bg-[#355646] dark:bg-[#5D8B74] dark:hover:bg-[#4E7762] rounded-xl transition-colors shadow-2xs"
                  title="Download Resume PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download PDF</span>
                </a>

                <a
                  href={personalInfo.resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundManager.playClick()}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#20211F] dark:text-[#F7F6F2] bg-[#FAF8F4] dark:bg-[#181917] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] rounded-xl transition-colors"
                  title="Open in new browser tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>

                <button
                  onClick={onClose}
                  className="p-2 text-[#777872] hover:text-[#20211F] dark:hover:text-[#F7F6F2] rounded-xl hover:bg-[#FAF8F4] dark:hover:bg-[#181917] transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Embedded PDF iframe */}
            <div className="flex-1 w-full h-full bg-[#FAF8F4] dark:bg-[#151614] p-2 sm:p-4 overflow-hidden">
              <iframe
                src={`${personalInfo.resume.url}#toolbar=0&navpanes=0`}
                className="w-full h-full rounded-2xl border border-[#E4E2DC] dark:border-[#282A26] shadow-2xs bg-white"
                title={`${personalInfo.name} Resume Preview`}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
