import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  FileText, 
  MapPin, 
  ChevronDown, 
  ChevronUp,
  Github,
  Linkedin,
  Sparkles,
  ArrowUpRight,
  Download,
  Eye,
  Copy,
  Check,
  Clock,
  Briefcase,
  Layers,
  Cpu,
  ShieldCheck,
  Compass
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { soundManager } from '../utils/soundEffects';
import HeroVisual from './HeroVisual';

export default function Hero({ onOpenResume }) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [showRecruiterDrawer, setShowRecruiterDrawer] = useState(false);
  const [copiedProfile, setCopiedProfile] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % personalInfo.dynamicTitles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const handleScrollTo = (id) => {
    soundManager.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyProfile = () => {
    const pitch = `Candidate Profile: Arun Ramasamy
Role: Software Engineer | Full Stack • Frontend Architecture • Backend & AI Workflows
Target Opportunities: Full Stack Engineer, Software Engineer, React/Next.js Engineer, FDE, Backend Node.js
Experience: 2.6 Years at Resulticks Edge Solutions
Core Capabilities:
• Frontend: React.js, Next.js, JavaScript (ES6+), TypeScript, Tailwind CSS, Redux, Zustand
• Backend & APIs: Node.js, Express.js, REST APIs, JWT Auth, RBAC, MongoDB
• Enterprise Impact: Customer Engagement Admin Console, Genie AI platform connectivity, 10+ Multi-Industry Demos
• AI & Tooling: Cursor AI, Claude Code, Google Antigravity, Prompt Engineering
• Cloud Labs (Practicing): Linux, Docker, Docker Compose, AWS EC2/S3, Kubernetes fundamentals
Location: Chennai, India (Open to Relocation across India & Remote)
Notice Period: Immediate / Short Notice (Within 15 Days)
Portfolio: https://ardevreact.netlify.app
Email: ${personalInfo.email} | Phone: ${personalInfo.phone}`;

    navigator.clipboard.writeText(pitch);
    setCopiedProfile(true);
    soundManager.playPop();
    setTimeout(() => setCopiedProfile(false), 2200);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section 
      id="hero" 
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 font-sans"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        
        {/* Editorial Split Grid: Left Editorial Narrative + Right Architecture Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Unified Multi-Domain Headline, Pitch, Scannable Highlights */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 text-left space-y-6"
          >
            
            {/* Live Availability Pill */}
            <motion.div variants={itemVariants} className="inline-flex">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#20211F] dark:text-[#F7F6F2] text-xs font-medium shadow-2xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#426B57] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#426B57] dark:bg-[#5D8B74]" />
                </span>
                <span className="font-semibold text-xs tracking-tight">Software Engineer • Open to Roles Across India</span>
                <span className="text-[#777872] dark:text-[#9B9C96]">•</span>
                <span className="text-[#777872] dark:text-[#9B9C96] flex items-center gap-1 font-mono text-[11px]">
                  <MapPin className="w-3 h-3 text-[#426B57] dark:text-[#5D8B74]" /> Chennai • Relocation & Remote
                </span>
              </div>
            </motion.div>

            {/* Strategic Multi-Domain Engineering Headline */}
            <motion.div variants={itemVariants} className="space-y-2">
              <div className="text-xs font-mono font-bold tracking-widest text-[#777872] dark:text-[#9B9C96] uppercase">
                Arun Ramasamy — Software Engineering Portfolio
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-extrabold tracking-tight text-[#20211F] dark:text-[#F7F6F2] leading-[1.12]">
                Building Products. <span className="text-[#426B57] dark:text-[#5D8B74]">Connecting Systems.</span> Engineering Solutions.
              </h1>

              {/* Dynamic Cycling Role Line */}
              <div className="h-9 sm:h-10 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={titleIndex}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-2 text-base sm:text-xl font-bold font-mono tracking-tight text-[#426B57] dark:text-[#5D8B74]"
                  >
                    <span className="text-[#777872] dark:text-[#9B9C96] font-normal">/ TARGETING:</span>
                    <span>{personalInfo.dynamicTitles[titleIndex]}</span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Supporting Description */}
            <motion.p 
              variants={itemVariants}
              className="text-base sm:text-lg text-[#777872] dark:text-[#9B9C96] leading-relaxed max-w-2xl font-body"
            >
              {personalInfo.heroSubtext}
            </motion.p>

            {/* Primary Action Buttons: Explore Work, Capabilities, Dual-Action Resume */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 pt-1">
              
              {/* Primary CTA: Explore My Work */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleScrollTo('projects')}
                className="px-5 py-2.5 rounded-full bg-[#426B57] hover:bg-[#355646] dark:bg-[#5D8B74] dark:hover:bg-[#4E7762] text-white dark:text-[#151614] font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors shadow-xs"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              {/* Secondary CTA: View Engineering Capabilities */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleScrollTo('capabilities')}
                className="px-5 py-2.5 rounded-full bg-[#FFFFFF] dark:bg-[#1C1E1B] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] font-semibold text-xs sm:text-sm flex items-center gap-2 transition-colors shadow-2xs"
              >
                <Layers className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />
                <span>Engineering Capabilities</span>
              </motion.button>

              {/* Dual-Action Resume Pill */}
              <div className="inline-flex items-center rounded-full bg-[#FFFFFF] dark:bg-[#1C1E1B] border border-[#E4E2DC] dark:border-[#282A26] p-0.5 shadow-2xs">
                <a
                  href={personalInfo.resume.url}
                  download={personalInfo.resume.fileName}
                  onClick={() => soundManager.playPop()}
                  className="px-3.5 py-2 rounded-full text-[#20211F] dark:text-[#F7F6F2] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  title="Direct Download Resume PDF"
                >
                  <Download className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                  <span>Resume PDF</span>
                </a>
                <span className="w-px h-4 bg-[#E4E2DC] dark:bg-[#282A26]" />
                <button
                  onClick={() => {
                    soundManager.playPop();
                    onOpenResume();
                  }}
                  className="px-3 py-2 rounded-full text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] text-xs font-mono transition-colors"
                  title="Preview in interactive modal"
                  aria-label="Preview resume modal"
                >
                  <Eye className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Verified Social Profiles */}
              <div className="flex items-center gap-1.5 pl-2 border-l border-[#E4E2DC] dark:border-[#282A26]">
                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-[#FFFFFF] dark:bg-[#1C1E1B] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2] transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-[#FFFFFF] dark:bg-[#1C1E1B] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2] transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            {/* Editorial Stat Strip: 4 Key Scannable Metrics */}
            <motion.div variants={itemVariants} className="pt-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {personalInfo.stats.map((stat, sIdx) => (
                  <div
                    key={sIdx}
                    className="p-3.5 rounded-2xl bg-[#FFFFFF] dark:bg-[#1C1E1B] border border-[#E4E2DC] dark:border-[#282A26] text-left shadow-2xs hover:border-[#426B57] dark:hover:border-[#5D8B74] transition-colors"
                  >
                    <div className="text-xl sm:text-2xl font-bold font-heading text-[#20211F] dark:text-[#F7F6F2] tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-[#426B57] dark:text-[#5D8B74] mt-0.5">
                      {stat.label}
                    </div>
                    <div className="text-[10px] text-[#777872] dark:text-[#9B9C96] font-mono mt-0.5 truncate">
                      {stat.sub}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Dedicated Recruiter Fast-View & ATS Match Drawer */}
            <motion.div variants={itemVariants} className="pt-1">
              <button
                onClick={() => {
                  soundManager.playClick();
                  setShowRecruiterDrawer(!showRecruiterDrawer);
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-xs font-mono text-[#20211F] dark:text-[#F7F6F2] transition-colors focus:outline-none"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                <span className="font-semibold">
                  {showRecruiterDrawer ? "Close Recruiter Role Explorer & ATS Match" : "Open Recruiter Role Explorer & ATS Match"}
                </span>
                {showRecruiterDrawer ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>

              <AnimatePresence>
                {showRecruiterDrawer && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mt-3 p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#1C1E1B] border border-[#E4E2DC] dark:border-[#282A26] text-xs space-y-4 text-left shadow-editorial"
                  >
                    {/* Header with 1-Click Copy Profile */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E4E2DC] dark:border-[#282A26]">
                      <div>
                        <div className="font-bold text-sm font-heading text-[#20211F] dark:text-[#F7F6F2] flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />
                          <span>Candidate Profile Brief • Multi-Domain Target Matching</span>
                        </div>
                        <p className="text-[11px] text-[#777872] dark:text-[#9B9C96] font-mono mt-0.5">
                          Formatted for Talent Acquisition, Engineering Hiring Managers & ATS Portals
                        </p>
                      </div>

                      <button
                        onClick={handleCopyProfile}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F4] dark:bg-[#181917] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-xs font-mono text-[#20211F] dark:text-[#F7F6F2] transition-colors"
                        title="Copy profile text to clipboard"
                      >
                        {copiedProfile ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                            <span className="text-[#426B57] dark:text-[#5D8B74] font-semibold">Copied to Clipboard!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Full Candidate Summary</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Target Roles Grid */}
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#777872] dark:text-[#9B9C96]">
                        Target Positions & Opportunities:
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {personalInfo.targetRoles.map((role, rIdx) => (
                          <span
                            key={rIdx}
                            className="px-2.5 py-1 rounded-lg bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-xs font-medium text-[#20211F] dark:text-[#F7F6F2]"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Fast Facts Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs leading-relaxed">
                      <div className="p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] space-y-1">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#777872] dark:text-[#9B9C96]">
                          Notice Period & Joining
                        </div>
                        <div className="font-semibold text-[#20211F] dark:text-[#F7F6F2] flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                          <span>Immediate / Short Notice (Within 15 Days)</span>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] space-y-1">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#777872] dark:text-[#9B9C96]">
                          Relocation & Work Models
                        </div>
                        <div className="font-semibold text-[#20211F] dark:text-[#F7F6F2] flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                          <span>Bangalore, Hyderabad, Pune, Mumbai, Remote</span>
                        </div>
                      </div>
                    </div>

                    {/* Fast Fact Bullets */}
                    <div className="space-y-1.5 pt-2 border-t border-[#E4E2DC] dark:border-[#282A26] font-mono text-[11px]">
                      {personalInfo.tldr.slice(0, 5).map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <span className="font-semibold text-[#426B57] dark:text-[#5D8B74] shrink-0 min-w-[125px]">
                            {item.label}:
                          </span>
                          <span className="text-[#777872] dark:text-[#9B9C96]">{item.val}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

          </motion.div>

          {/* Right Column: Architectural Live Code & Capability Inspector */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <HeroVisual />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
