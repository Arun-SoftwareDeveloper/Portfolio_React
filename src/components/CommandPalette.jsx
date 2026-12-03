import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  FileText, 
  Briefcase, 
  Sparkles, 
  Code, 
  FolderGit2, 
  Mail, 
  Volume2, 
  VolumeX, 
  ExternalLink, 
  ArrowRight,
  GraduationCap,
  Sun,
  Moon,
  Cpu
} from 'lucide-react';
import { personalInfo, projectsData } from '../data/portfolioData';
import { soundManager } from '../utils/soundEffects';
import { useTheme } from '../context/ThemeContext';

export default function CommandPalette({ isOpen, setIsOpen, onOpenResume, isMuted, setIsMuted }) {
  const [query, setQuery] = useState('');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, setIsOpen]);

  const actions = [
    {
      id: 'resume',
      title: 'Download or View Resume',
      category: 'Recruiter Quick Actions',
      icon: FileText,
      badge: 'PDF',
      onSelect: () => {
        onOpenResume();
        setIsOpen(false);
      }
    },
    {
      id: 'download-resume-direct',
      title: 'Direct Download Resume PDF (Arun_Ramasamy_Resume.pdf)',
      category: 'Recruiter Quick Actions',
      icon: FileText,
      badge: 'Direct Download',
      onSelect: () => {
        const link = document.createElement('a');
        link.href = personalInfo.resume.url;
        link.download = personalInfo.resume.fileName;
        link.click();
        soundManager.playPop();
        setIsOpen(false);
      }
    },
    {
      id: 'view-arch',
      title: 'View System Architecture & Data Flow Diagram',
      category: 'Engineering Highlights',
      icon: Cpu,
      badge: 'Resulticks',
      onSelect: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'contact',
      title: 'Contact Arun & Send Message',
      category: 'Recruiter Quick Actions',
      icon: Mail,
      badge: 'Action',
      onSelect: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'email',
      title: 'Copy Email to Clipboard',
      category: 'Recruiter Quick Actions',
      icon: Mail,
      badge: personalInfo.email,
      onSelect: () => {
        navigator.clipboard.writeText(personalInfo.email);
        soundManager.playPop();
        setIsOpen(false);
      }
    },
    {
      id: 'toggle-theme',
      title: theme === 'dark' ? 'Switch to Warm Ivory Theme' : 'Switch to Editorial Dark Theme',
      category: 'Preferences',
      icon: theme === 'dark' ? Sun : Moon,
      badge: 'Theme',
      onSelect: () => {
        soundManager.playPop();
        toggleTheme();
        setIsOpen(false);
      }
    },
    {
      id: 'toggle-audio',
      title: isMuted ? 'Enable Audio Effects' : 'Mute Audio Effects',
      category: 'Preferences',
      icon: isMuted ? Volume2 : VolumeX,
      badge: isMuted ? 'Muted' : 'Active',
      onSelect: () => {
        const nextState = soundManager.toggleMute();
        setIsMuted(nextState);
        setIsOpen(false);
      }
    },
    {
      id: 'nav-intro',
      title: 'Go to Overview & Pitch',
      category: 'Navigation',
      icon: ArrowRight,
      onSelect: () => {
        document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'nav-role-explorer',
      title: 'Go to Recruiter Role Explorer (Candidate Fit by Role)',
      category: 'Navigation',
      icon: Briefcase,
      onSelect: () => {
        document.getElementById('role-explorer')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'nav-about',
      title: 'Go to About Me (Background & Identity)',
      category: 'Navigation',
      icon: ArrowRight,
      onSelect: () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'nav-command-center',
      title: 'Go to Engineering Command Center (8-Stage Delivery Lifecycle)',
      category: 'Navigation',
      icon: Cpu,
      onSelect: () => {
        document.getElementById('command-center')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'nav-skills',
      title: 'Go to Skills & Technical Matrix',
      category: 'Navigation',
      icon: Code,
      onSelect: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'nav-experience',
      title: 'Go to Work Experience (Resulticks Edge Solutions)',
      category: 'Navigation',
      icon: Briefcase,
      onSelect: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'nav-demos',
      title: 'Go to 10+ Enterprise Demos (Banking, Retail, Healthcare, Telco)',
      category: 'Navigation',
      icon: Sparkles,
      onSelect: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'nav-projects',
      title: 'Go to Featured Projects (Live Demos & Code)',
      category: 'Navigation',
      icon: FolderGit2,
      onSelect: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'nav-highlights',
      title: 'Go to Technical Highlights (What I Can Build)',
      category: 'Navigation',
      icon: Cpu,
      onSelect: () => {
        document.getElementById('highlights')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    {
      id: 'nav-education',
      title: 'Go to Education & MCA (Alagappa University)',
      category: 'Navigation',
      icon: GraduationCap,
      onSelect: () => {
        document.getElementById('education')?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
      }
    },
    ...projectsData.map((project) => ({
      id: `project-${project.id}`,
      title: `Open Project: ${project.title}`,
      category: 'Live Projects',
      icon: ExternalLink,
      badge: 'Live Demo',
      onSelect: () => {
        window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
        setIsOpen(false);
      }
    }))
  ];

  const filteredActions = actions.filter((action) => {
    const q = query.toLowerCase().trim();
    if (!q) return true;
    return (
      action.title.toLowerCase().includes(q) ||
      action.category.toLowerCase().includes(q) ||
      (action.badge && action.badge.toLowerCase().includes(q))
    );
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 font-sans"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#20211F]/60 dark:bg-black/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 320 }}
            className="relative z-10 w-full max-w-xl bg-[#FFFFFF] dark:bg-[#1C1E1B] border border-[#E4E2DC] dark:border-[#282A26] rounded-3xl shadow-editorial-hover overflow-hidden text-left"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#E4E2DC] dark:border-[#282A26]">
              <Search className="w-5 h-5 text-[#426B57] dark:text-[#5D8B74] shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, section or project name..."
                className="w-full bg-transparent text-sm text-[#20211F] dark:text-[#F7F6F2] placeholder-[#777872] focus:outline-none"
                autoFocus
              />
              <span className="text-[10px] font-mono text-[#777872] dark:text-[#9B9C96] px-2 py-0.5 rounded border border-[#E4E2DC] dark:border-[#282A26]">
                ESC
              </span>
            </div>

            {/* Actions List */}
            <div className="max-h-[380px] overflow-y-auto p-2.5 space-y-1">
              {filteredActions.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#777872] dark:text-[#9B9C96] font-mono">
                  No matching commands found.
                </div>
              ) : (
                filteredActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.id}
                      onClick={action.onSelect}
                      className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-[#FAF8F4] dark:hover:bg-[#181917] transition-colors text-left group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="p-2 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] text-[#777872] dark:text-[#9B9C96] group-hover:text-[#426B57] group-hover:bg-[#E9E4D9] dark:group-hover:bg-[#262824] transition-colors shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#20211F] dark:text-[#F7F6F2] truncate">
                            {action.title}
                          </p>
                          <p className="text-[10px] text-[#777872] dark:text-[#9B9C96] font-mono">
                            {action.category}
                          </p>
                        </div>
                      </div>

                      {action.badge && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#E9E4D9] dark:bg-[#262824] text-[#20211F] dark:text-[#F7F6F2] shrink-0 ml-2">
                          {action.badge}
                        </span>
                      )}
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Notice */}
            <div className="px-5 py-2.5 bg-[#FAF8F4] dark:bg-[#181917] border-t border-[#E4E2DC] dark:border-[#282A26] flex items-center justify-between text-[11px] font-mono text-[#777872] dark:text-[#9B9C96]">
              <span>Arun Ramasamy • Recruiter Navigation</span>
              <span>Available Across India</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
