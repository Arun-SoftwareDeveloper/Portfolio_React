import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink, 
  Github, 
  ShoppingBag, 
  Gamepad2, 
  Database, 
  Code2, 
  Sparkles, 
  ChevronDown, 
  ChevronUp,
  ArrowRight,
  ArrowUpRight,
  Layers,
  CheckCircle2,
  Cloud,
  Terminal
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { soundManager } from '../utils/soundEffects';

const icons = {
  ecommerce: ShoppingBag,
  game: Gamepad2,
  database: Database,
  cloud: Cloud
};

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const filters = ['All', 'Full Stack', 'Frontend & React', 'Cloud & DevOps (Labs)'];

  const filteredProjects = (projectsData || []).filter((p) => {
    if (filter === 'All') return true;
    if (filter === 'Full Stack') return p.domain === 'fullstack' || p.category.includes('Full Stack') || p.domain === 'backend';
    if (filter === 'Frontend & React') return p.domain === 'frontend' || p.category.includes('React');
    if (filter === 'Cloud & DevOps (Labs)') return p.domain === 'cloud-devops' || p.category.includes('Cloud');
    return true;
  });

  const toggleExpand = (id) => {
    soundManager.playPop();
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="projects" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 relative font-sans border-t border-[#E4E2DC] dark:border-[#282A26] transition-colors">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#20211F] dark:text-[#F7F6F2] text-xs font-mono font-medium mb-3 shadow-2xs"
          >
            <Code2 className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
            <span>05 / Deployed Applications & Code</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2] tracking-tight"
          >
            Featured Projects
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] max-w-xl leading-relaxed font-mono"
          >
            Production-quality web applications with verified live deployments on Netlify, full GitHub source code, and transparent personal contributions.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => {
                soundManager.playClick();
                setFilter(f);
              }}
              className={`px-4 py-1.5 text-xs font-mono rounded-full transition-all duration-150 ${
                filter === f
                  ? 'bg-[#426B57] text-white dark:bg-[#5D8B74] dark:text-[#151614] font-semibold shadow-xs'
                  : 'bg-[#FFFFFF] dark:bg-[#1C1E1B] text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] border border-[#E4E2DC] dark:border-[#282A26]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 text-left items-start">
          {filteredProjects.map((project, pIdx) => {
            const Icon = icons[project.type || project.icon] || Code2;
            const isExpanded = expandedId === project.id;
            const techList = Array.isArray(project.tech) 
              ? project.tech 
              : (Array.isArray(project.tags) ? project.tags : []);
            const projectOverview = project.overview || project.description || '';
            const contributionText = project.myContribution || project.contributions || '';
            const highlightsText = project.technicalHighlights || project.challenges || '';
            const featuresList = Array.isArray(project.features) ? project.features : [];

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: pIdx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group editorial-card rounded-2xl shadow-editorial hover:border-[#426B57] dark:hover:border-[#5D8B74] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Project Chassis Preview */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF8F4] dark:bg-[#151614] border-b border-[#E4E2DC] dark:border-[#282A26] flex flex-col justify-between p-4">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top scale-100 group-hover:scale-105 transition-transform duration-500 ease-out absolute inset-0"
                      />
                    ) : (
                      <>
                        {/* Browser Chassis Mockup */}
                        <div className="flex items-center justify-between w-full pb-2 border-b border-[#E4E2DC]/80 dark:border-[#282A26]">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#E4E2DC] dark:bg-[#282A26]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#E4E2DC] dark:bg-[#282A26]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#E4E2DC] dark:bg-[#282A26]" />
                          </div>
                          <span className="text-[10px] font-mono text-[#777872] dark:text-[#9B9C96] truncate max-w-[180px]">
                            {project.liveUrl.replace('https://', '')}
                          </span>
                        </div>

                        {/* Interactive Center Graphics */}
                        <div className="my-auto text-center py-2">
                          <div className="inline-flex p-3 rounded-2xl bg-[#E9E4D9] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74] mb-2 shadow-2xs group-hover:scale-110 transition-transform">
                            <Icon className="w-6 h-6" />
                          </div>
                          <div className="font-heading font-bold text-sm text-[#20211F] dark:text-[#F7F6F2]">
                            {project.subtitle || project.title}
                          </div>
                        </div>
                      </>
                    )}

                    {/* Verified Live Badge Overlay */}
                    <div className="relative z-10 flex items-center justify-between w-full pt-1">
                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFFFFF]/90 dark:bg-[#1C1E1B]/90 backdrop-blur-md border border-[#E4E2DC] dark:border-[#282A26] text-[10px] font-mono text-[#20211F] dark:text-[#F7F6F2] shadow-2xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#426B57] dark:bg-[#5D8B74]" />
                        <span>Live on Netlify</span>
                      </div>

                      <div className="px-2 py-0.5 rounded-md bg-[#E9E4D9]/90 dark:bg-[#262824]/90 backdrop-blur-md text-[10px] font-mono text-[#20211F] dark:text-[#F7F6F2] font-semibold border border-[#D8D2C4] dark:border-[#383B33]">
                        {project.category}
                      </div>
                    </div>
                  </div>

                  {/* Project Header & Narrative */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="p-1.5 rounded-lg bg-[#E9E4D9] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-mono font-semibold text-[#426B57] dark:text-[#5D8B74]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold font-heading text-[#20211F] dark:text-[#F7F6F2] mb-2 group-hover:text-[#426B57] dark:group-hover:text-[#5D8B74] transition-colors">
                      {project.title}
                    </h3>

                    {projectOverview && (
                      <p className="text-xs text-[#777872] dark:text-[#9B9C96] leading-relaxed mb-4 line-clamp-3">
                        {projectOverview}
                      </p>
                    )}

                    {/* Technology Tags with Subtle Hover */}
                    {techList.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {techList.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 text-[10px] font-mono rounded bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#777872] dark:text-[#9B9C96] hover:border-[#426B57] dark:hover:border-[#5D8B74] hover:text-[#20211F] dark:hover:text-[#F7F6F2] transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Key features bullets */}
                    {featuresList.length > 0 && (
                      <div className="space-y-1 mb-4 pb-2 border-b border-[#E4E2DC]/60 dark:border-[#282A26]">
                        {featuresList.slice(0, 2).map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-1.5 text-[11px] text-[#777872] dark:text-[#9B9C96]">
                            <span className="w-1 h-1 rounded-full bg-[#426B57] dark:bg-[#5D8B74] mt-1.5 shrink-0" />
                            <span className="line-clamp-1">{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Collapsible Architecture Details Toggle */}
                    {(contributionText || highlightsText) && (
                      <>
                        <button
                          onClick={() => toggleExpand(project.id)}
                          className="w-full py-2 px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] flex items-center justify-between text-[11px] font-mono text-[#20211F] dark:text-[#F7F6F2] transition-colors mb-4"
                        >
                          <span>{isExpanded ? "Hide Technical Breakdown" : "View Technical Breakdown"}</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="space-y-3 mb-4 text-xs overflow-hidden pt-1"
                            >
                              {contributionText && (
                                <div className="p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] space-y-1">
                                  <div className="font-semibold text-[#426B57] dark:text-[#5D8B74] font-mono text-[10px] uppercase">
                                    My Concrete Contributions:
                                  </div>
                                  <div className="text-[#20211F] dark:text-[#E6E6E3] leading-relaxed">
                                    {contributionText}
                                  </div>
                                </div>
                              )}

                              {highlightsText && (
                                <div className="p-3 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] space-y-1">
                                  <div className="font-semibold text-[#426B57] dark:text-[#5D8B74] font-mono text-[10px] uppercase">
                                    Technical Highlights & Problem Solving:
                                  </div>
                                  <div className="text-[#777872] dark:text-[#9B9C96] leading-relaxed">
                                    {highlightsText}
                                  </div>
                                </div>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    )}
                  </div>
                </div>

                {/* Card Action Links: Live Demo & GitHub */}
                <div className="p-4 bg-[#FAF8F4] dark:bg-[#181917] border-t border-[#E4E2DC] dark:border-[#282A26] flex items-center justify-between gap-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-xl bg-[#426B57] hover:bg-[#355646] dark:bg-[#5D8B74] dark:hover:bg-[#4E7762] text-white dark:text-[#151614] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-2xs"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-xl bg-[#FFFFFF] dark:bg-[#1C1E1B] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] text-xs font-mono flex items-center gap-1.5 transition-colors shadow-2xs"
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
