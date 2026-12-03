import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Compass, 
  Briefcase, 
  CheckCircle2, 
  ChevronRight, 
  Copy, 
  Check, 
  FileText, 
  Sparkles, 
  Layers, 
  Server, 
  Cpu, 
  Cloud, 
  ArrowRight,
  Code,
  ShieldCheck,
  Target
} from 'lucide-react';
import { recruiterRolePresets, capabilityDomains, projectsData } from '../data/portfolioData';
import { soundManager } from '../utils/soundEffects';

const domainIcons = {
  frontend: Code,
  backend: Server,
  fullstack: Layers,
  'ai-engineering': Cpu,
  'cloud-devops': Cloud,
  fde: Briefcase,
};

export default function RecruiterRoleExplorer({ onOpenResume, selectedRole, setSelectedRole }) {
  const [internalRole, setInternalRole] = useState('all');
  const [copiedPitch, setCopiedPitch] = useState(false);

  const activeRoleId = selectedRole || internalRole;
  const activePreset = recruiterRolePresets.find(r => r.id === activeRoleId) || recruiterRolePresets[0];

  const handleSelectRole = (roleId) => {
    soundManager.playClick();
    if (setSelectedRole) {
      setSelectedRole(roleId);
    } else {
      setInternalRole(roleId);
    }
  };

  const handleCopyPitch = () => {
    soundManager.playPop();
    const text = `Arun Ramasamy — Candidate Match for: ${activePreset.roleTitle}
Pitch: ${activePreset.pitch}
Key Focus Domains: ${activePreset.highlightDomains.join(', ')}
Experience: 2.6 Years at Resulticks Edge Solutions (Enterprise Admin Console, Genie AI platform connectivity, 10+ Demos)
Live Portfolio: https://ardevreact.netlify.app
Contact: arunramasamy46@gmail.com | +91 6381873526
Notice Period: Immediate / Short Notice (Within 15 Days)`;

    navigator.clipboard.writeText(text);
    setCopiedPitch(true);
    setTimeout(() => setCopiedPitch(false), 2200);
  };

  // Find relevant domains matching the active preset
  const matchedDomains = capabilityDomains.filter(d => 
    activePreset.highlightDomains.includes(d.id)
  );

  return (
    <section id="role-explorer" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 relative font-sans border-b border-[#E4E2DC] dark:border-[#282A26] bg-[#FAF8F4]/50 dark:bg-[#181917]/50 transition-colors">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with recruiter lens badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#20211F] dark:text-[#F7F6F2] text-xs font-mono font-medium mb-3 shadow-2xs">
              <Compass className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
              <span>Interactive Recruiter Role Explorer</span>
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2] tracking-tight">
              Evaluate Candidate Fit by Target Role
            </h2>
            
            <p className="mt-2 text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] max-w-2xl leading-relaxed font-mono">
              Filter my experience, capability domains, and project proof points based on the specific opportunity you are hiring for.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={handleCopyPitch}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold bg-[#FFFFFF] dark:bg-[#1C1E1B] text-[#20211F] dark:text-[#F7F6F2] border border-[#E4E2DC] dark:border-[#282A26] hover:border-[#426B57] dark:hover:border-[#5D8B74] shadow-2xs transition-all"
            >
              {copiedPitch ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                  <span>Match Brief Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#777872]" />
                  <span>Copy Fit Summary</span>
                </>
              )}
            </button>

            {onOpenResume && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  onOpenResume();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold bg-[#426B57] text-white dark:bg-[#5D8B74] dark:text-[#151614] hover:opacity-90 shadow-xs transition-all"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume Preview</span>
              </button>
            )}
          </div>
        </div>

        {/* Preset Selector Pill Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {recruiterRolePresets.map((preset) => {
            const isSelected = activePreset.id === preset.id;
            return (
              <button
                key={preset.id}
                onClick={() => handleSelectRole(preset.id)}
                className={`shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-200 border ${
                  isSelected
                    ? 'bg-[#20211F] text-white dark:bg-[#F7F6F2] dark:text-[#151614] border-transparent font-semibold shadow-xs'
                    : 'bg-[#FFFFFF] dark:bg-[#1C1E1B] text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2] border-[#E4E2DC] dark:border-[#282A26]'
                }`}
              >
                <Target className={`w-3.5 h-3.5 ${isSelected ? 'text-[#426B57] dark:text-[#426B57]' : 'text-[#777872]'}`} />
                <span>{preset.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${
                  isSelected
                    ? 'bg-white/20 dark:bg-black/10 text-white dark:text-[#151614]'
                    : 'bg-[#E9E4D9] dark:bg-[#262824] text-[#777872] dark:text-[#9B9C96]'
                }`}>
                  {preset.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Role Deep-Dive Bento */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activePreset.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left 5 Cols: Tailored Executive Match Summary */}
            <div className="lg:col-span-5 editorial-card p-6 sm:p-7 rounded-2xl flex flex-col justify-between border border-[#E4E2DC] dark:border-[#282A26]">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#426B57] dark:text-[#5D8B74] font-bold">
                    Target Role Alignment
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#E9E4D9] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74] border border-[#D8D2C4] dark:border-[#383B33]">
                    {activePreset.badge}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2] leading-snug">
                  {activePreset.roleTitle}
                </h3>

                <p className="mt-3 text-sm text-[#777872] dark:text-[#9B9C96] leading-relaxed">
                  {activePreset.pitch}
                </p>

                {/* Candidate Fast-Facts For This Role */}
                <div className="mt-6 space-y-2.5 pt-5 border-t border-[#E4E2DC] dark:border-[#282A26]">
                  <div className="flex items-start gap-2.5 text-xs text-[#20211F] dark:text-[#E6E6E3]">
                    <CheckCircle2 className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74] shrink-0 mt-0.5" />
                    <span><strong>Professional Tenure:</strong> 2.6 Years enterprise engineering at Resulticks Edge Solutions.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-[#20211F] dark:text-[#E6E6E3]">
                    <CheckCircle2 className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74] shrink-0 mt-0.5" />
                    <span><strong>Verified Scope:</strong> Admin console, user permissions, Genie AI connectivity, 10+ multi-industry client demos.</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-[#20211F] dark:text-[#E6E6E3]">
                    <CheckCircle2 className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74] shrink-0 mt-0.5" />
                    <span><strong>Availability:</strong> Immediate to 15-day joining. Open to relocation across India & remote roles.</span>
                  </div>
                </div>
              </div>

              {/* Bottom Navigation CTA */}
              <div className="mt-6 pt-4 border-t border-[#E4E2DC] dark:border-[#282A26] flex items-center justify-between text-xs font-mono">
                <span className="text-[#777872] dark:text-[#9B9C96]">
                  Explore matching domains &rarr;
                </span>
                <a 
                  href="#experience"
                  className="inline-flex items-center gap-1 font-semibold text-[#426B57] dark:text-[#5D8B74] hover:underline"
                >
                  <span>View Production Work</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right 7 Cols: Highlighted Engineering Domains for this Role */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {matchedDomains.map((domain) => {
                const Icon = domainIcons[domain.id] || Layers;
                return (
                  <div 
                    key={domain.id}
                    className="editorial-card p-5 rounded-2xl border border-[#E4E2DC] dark:border-[#282A26] hover:border-[#426B57] dark:hover:border-[#5D8B74] transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Row: Icon + Badge */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="p-2 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#426B57] dark:text-[#5D8B74]">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold border ${
                          domain.id === 'cloud-devops'
                            ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border-amber-200 dark:border-amber-800/40'
                            : 'bg-[#FAF8F4] dark:bg-[#181917] text-[#426B57] dark:text-[#5D8B74] border-[#E4E2DC] dark:border-[#282A26]'
                        }`}>
                          {domain.badge}
                        </span>
                      </div>

                      {/* Domain Title & Level */}
                      <h4 className="text-sm font-bold font-heading text-[#20211F] dark:text-[#F7F6F2]">
                        {domain.title}
                      </h4>
                      <p className="text-[11px] font-mono text-[#777872] dark:text-[#9B9C96] mt-0.5 mb-2.5">
                        {domain.level}
                      </p>

                      {/* Tech Chips */}
                      <div className="flex flex-wrap gap-1.5 my-3">
                        {domain.technologies.slice(0, 5).map((tech, idx) => (
                          <span
                            key={idx}
                            className={`text-[10px] px-2 py-0.5 rounded-md font-mono border ${
                              tech.highlight
                                ? 'bg-[#E9E4D9] dark:bg-[#262824] text-[#20211F] dark:text-[#F7F6F2] border-[#D8D2C4] dark:border-[#383B33] font-medium'
                                : 'bg-[#FFFFFF] dark:bg-[#1C1E1B] text-[#777872] dark:text-[#9B9C96] border-[#E4E2DC] dark:border-[#282A26]'
                            }`}
                          >
                            {tech.name}
                          </span>
                        ))}
                        {domain.technologies.length > 5 && (
                          <span className="text-[10px] px-1.5 py-0.5 text-[#777872] dark:text-[#9B9C96] font-mono">
                            +{domain.technologies.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Proof point quote */}
                    <div className="mt-3 pt-2.5 border-t border-[#E4E2DC] dark:border-[#282A26] text-[11px] text-[#777872] dark:text-[#9B9C96] font-mono">
                      <span className="font-semibold text-[#20211F] dark:text-[#E6E6E3]">Proof: </span>
                      {domain.proofPoint}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
