import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, 
  Layers, 
  Atom, 
  Network, 
  FileCode, 
  Boxes, 
  Server, 
  Database, 
  Wrench,
  Sparkles,
  Search,
  X,
  Cpu,
  Cloud,
  Briefcase,
  CheckCircle2,
  Check,
  Grid,
  LayoutGrid
} from 'lucide-react';
import { skillsCategorized, capabilityDomains } from '../data/portfolioData';
import { soundManager } from '../utils/soundEffects';

const categoryIcons = {
  "JavaScript Core": Code,
  "Frontend & UI Architecture": Layers,
  "React.js Ecosystem": Atom,
  "State Management": Network,
  "TypeScript": FileCode,
  "Next.js": Boxes,
  "Node.js & Backend (MERN)": Server,
  "Database": Database,
  "Tools & Engineering Workflows": Wrench
};

const domainIcons = {
  frontend: Atom,
  backend: Server,
  fullstack: Layers,
  'ai-engineering': Cpu,
  'cloud-devops': Cloud,
  fde: Briefcase
};

export default function Skills() {
  const [viewMode, setViewMode] = useState('domains'); // 'domains' | 'matrix'
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    'All',
    'JavaScript Core',
    'Frontend & UI Architecture',
    'React.js Ecosystem',
    'State Management',
    'TypeScript',
    'Next.js',
    'Node.js & Backend (MERN)',
    'Database',
    'Tools & Engineering Workflows'
  ];

  // Filtered categories for Matrix view
  const filteredGroups = useMemo(() => {
    return skillsCategorized
      .filter((group) => activeCategory === 'All' || group.category === activeCategory)
      .map((group) => {
        if (!searchQuery.trim()) return group;
        const q = searchQuery.toLowerCase();
        const filteredSkills = group.skills.filter(
          (s) => s.name.toLowerCase().includes(q) || s.tag?.toLowerCase().includes(q)
        );
        return {
          ...group,
          skills: filteredSkills,
        };
      })
      .filter((group) => group.skills.length > 0);
  }, [activeCategory, searchQuery]);

  // Filtered domains for 6-Domain view
  const filteredDomains = useMemo(() => {
    if (!searchQuery.trim()) return capabilityDomains;
    const q = searchQuery.toLowerCase();
    return capabilityDomains.filter((d) => 
      d.title.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.proofPoint.toLowerCase().includes(q) ||
      d.technologies.some(t => t.name.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  return (
    <section id="skills" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 relative font-sans border-t border-[#E4E2DC] dark:border-[#282A26] transition-colors">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#20211F] dark:text-[#F7F6F2] text-xs font-mono font-medium mb-3 shadow-2xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
            <span>03 / Capabilities & Technical Matrix</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2] tracking-tight"
          >
            Engineering Capabilities
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] max-w-2xl leading-relaxed font-mono"
          >
            Organized across 6 interconnected engineering domains—transparently separating 2.6 years of enterprise production frontend foundation from certified full-stack projects and active cloud learning labs.
          </motion.p>
        </div>

        {/* View Switcher & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-[#E4E2DC] dark:border-[#282A26]">
          
          {/* View Mode Toggle: 6 Domains vs Atomic Matrix */}
          <div className="flex items-center p-1 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] self-stretch md:self-auto">
            <button
              onClick={() => {
                soundManager.playClick();
                setViewMode('domains');
              }}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                viewMode === 'domains'
                  ? 'bg-[#20211F] text-white dark:bg-[#F7F6F2] dark:text-[#151614] shadow-xs'
                  : 'text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2]'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>6 Engineering Domains</span>
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                setViewMode('matrix');
              }}
              className={`flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all ${
                viewMode === 'matrix'
                  ? 'bg-[#20211F] text-white dark:bg-[#F7F6F2] dark:text-[#151614] shadow-xs'
                  : 'text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2]'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>Atomic Skill Matrix</span>
            </button>
          </div>

          {/* Quick Search */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#777872] dark:text-[#9B9C96]" />
            <input
              type="text"
              placeholder="Search skills, tools, domains..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-8 py-2 text-xs rounded-xl bg-[#FFFFFF] dark:bg-[#1C1E1B] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] placeholder-[#777872] dark:placeholder-[#9B9C96] focus:outline-none focus:border-[#426B57] dark:focus:border-[#5D8B74] shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#777872] hover:text-[#20211F]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* View 1: 6 Interconnected Engineering Domains */}
        {viewMode === 'domains' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left"
          >
            {filteredDomains.map((domain, dIdx) => {
              const Icon = domainIcons[domain.id] || Layers;
              const isLab = domain.id === 'cloud-devops';
              const isTarget = domain.id === 'fde';

              return (
                <motion.div
                  key={domain.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: dIdx * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="editorial-card p-6 rounded-2xl border border-[#E4E2DC] dark:border-[#282A26] hover:border-[#426B57] dark:hover:border-[#5D8B74] flex flex-col justify-between shadow-editorial transition-all"
                >
                  <div>
                    {/* Top Row: Icon + Badge */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="p-2.5 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#426B57] dark:text-[#5D8B74]">
                        <Icon className="w-5 h-5" />
                      </div>

                      <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full font-semibold border ${
                        isLab
                          ? 'bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/40'
                          : isTarget
                          ? 'bg-[#E9E4D9] dark:bg-[#262824] text-[#20211F] dark:text-[#F7F6F2] border-[#D8D2C4] dark:border-[#383B33]'
                          : 'bg-[#FAF8F4] dark:bg-[#181917] text-[#426B57] dark:text-[#5D8B74] border-[#E4E2DC] dark:border-[#282A26]'
                      }`}>
                        {domain.badge}
                      </span>
                    </div>

                    {/* Domain Title & Depth */}
                    <h3 className="text-base font-bold font-heading text-[#20211F] dark:text-[#F7F6F2]">
                      {domain.title}
                    </h3>
                    <p className="text-xs font-mono text-[#426B57] dark:text-[#5D8B74] font-semibold mt-0.5 mb-2">
                      {domain.level}
                    </p>

                    <p className="text-xs text-[#777872] dark:text-[#9B9C96] leading-relaxed mb-4">
                      {domain.description}
                    </p>

                    {/* Technologies Pills */}
                    <div className="space-y-1.5 pt-3 border-t border-[#E4E2DC] dark:border-[#282A26]">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#777872] dark:text-[#9B9C96] block mb-2">
                        Technologies & Scope:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {domain.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className={`text-[10px] px-2 py-0.5 rounded-md font-mono border transition-all ${
                              tech.highlight
                                ? 'bg-[#E9E4D9] dark:bg-[#262824] text-[#20211F] dark:text-[#F7F6F2] border-[#D8D2C4] dark:border-[#383B33] font-semibold'
                                : 'bg-[#FFFFFF] dark:bg-[#1C1E1B] text-[#777872] dark:text-[#9B9C96] border-[#E4E2DC] dark:border-[#282A26]'
                            }`}
                            title={`Status: ${tech.status}`}
                          >
                            {tech.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Concrete Proof Point Footnote */}
                  <div className="mt-5 pt-3.5 border-t border-[#E4E2DC] dark:border-[#282A26] text-[11px] text-[#777872] dark:text-[#9B9C96] font-mono">
                    <span className="font-semibold text-[#20211F] dark:text-[#E6E6E3]">Concrete Proof: </span>
                    {domain.proofPoint}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* View 2: Atomic Skill Matrix with Category Pills */}
        {viewMode === 'matrix' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {/* Scrollable Categories Carousel */}
            <div className="w-full overflow-x-auto no-scrollbar flex items-center gap-1.5 py-1 mb-8">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => {
                      soundManager.playClick();
                      setActiveCategory(cat);
                    }}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-[#426B57] text-white dark:bg-[#5D8B74] dark:text-[#151614] font-semibold shadow-xs'
                        : 'bg-[#FFFFFF] dark:bg-[#1C1E1B] text-[#777872] dark:text-[#9B9C96] hover:text-[#20211F] dark:hover:text-[#F7F6F2] border border-[#E4E2DC] dark:border-[#282A26]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Categorized Skills Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {filteredGroups.map((group, gIdx) => {
                const Icon = categoryIcons[group.category] || Code;
                return (
                  <motion.div
                    key={group.category}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: gIdx * 0.05 }}
                    whileHover={{ y: -3 }}
                    className="editorial-card p-6 rounded-2xl shadow-editorial hover:border-[#426B57] dark:hover:border-[#5D8B74] flex flex-col justify-between border border-[#E4E2DC] dark:border-[#282A26]"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className="flex items-center gap-2.5">
                          <div className="p-2 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#426B57] dark:text-[#5D8B74]">
                            <Icon className="w-4 h-4" />
                          </div>
                          <h3 className="text-sm font-bold font-heading text-[#20211F] dark:text-[#F7F6F2]">
                            {group.category}
                          </h3>
                        </div>

                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#777872] dark:text-[#9B9C96] font-semibold">
                          {group.badge}
                        </span>
                      </div>

                      {/* Skills Pills */}
                      <div className="flex flex-wrap gap-2">
                        {group.skills.map((skill, sIdx) => (
                          <motion.div
                            key={sIdx}
                            whileHover={{ scale: 1.03 }}
                            className="group flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-xs hover:border-[#426B57] dark:hover:border-[#5D8B74] transition-colors"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#426B57] dark:bg-[#5D8B74]" />
                            <span className="font-medium text-[#20211F] dark:text-[#E6E6E3]">
                              {skill.name}
                            </span>
                            {skill.tag && (
                              <span className="text-[9px] font-mono text-[#777872] dark:text-[#9B9C96] pl-0.5">
                                ({skill.tag})
                              </span>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Practical note */}
                    <div className="mt-5 pt-3.5 border-t border-[#E4E2DC] dark:border-[#282A26] text-[11px] text-[#777872] dark:text-[#9B9C96] font-mono leading-relaxed">
                      {group.description}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
