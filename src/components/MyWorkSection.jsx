import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, CANDIDATE } from '../data/portfolioContent';
import { ProjectCard } from './ProjectCard';

export default function MyWorkSection({ onSelectProject }) {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 py-10 sm:py-12 md:py-16"
    >
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.03em] text-[#0B0F19] dark:text-[#F8FAFC]">
            My Work
          </h2>
          <p className="mt-1.5 text-[15px] sm:text-[16px] text-[#667085] dark:text-[#94A3B8]">
            A mix of professional contributions and personal projects.
          </p>
        </div>

        <a
          href={CANDIDATE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#6927FF] dark:text-[#A78BFA] hover:text-[#591EE5] dark:hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] rounded-md px-1 py-0.5 transition-colors self-start sm:self-auto"
        >
          More on GitHub
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
        </a>
      </div>

      {/* Responsive Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            subtitle={project.subtitle}
            badge={project.badge}
            badgeType={project.badgeType}
            iconColor={project.iconGradient}
            iconType={project.iconType}
            tags={project.tags}
            highlights={project.details?.highlights}
            ctaLabel={project.ctaLabel}
            onSelect={() => onSelectProject(project)}
          />
        ))}
      </div>
    </motion.section>
  );
}
