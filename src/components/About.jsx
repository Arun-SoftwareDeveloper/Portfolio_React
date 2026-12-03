import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Sparkles, 
  CheckCircle2, 
  Code2, 
  Server, 
  Bot,
  MapPin,
  Briefcase,
  Layers,
  ArrowRight
} from 'lucide-react';
import { aboutMeData, personalInfo } from '../data/portfolioData';

export default function About() {
  const pillarIcons = [
    <Code2 key="code" className="w-5 h-5 text-[#426B57] dark:text-[#5D8B74]" />,
    <Bot key="bot" className="w-5 h-5 text-[#426B57] dark:text-[#5D8B74]" />,
    <Server key="server" className="w-5 h-5 text-[#426B57] dark:text-[#5D8B74]" />
  ];

  return (
    <section id="about" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 relative font-sans border-t border-[#E4E2DC] dark:border-[#282A26] transition-colors">
      <div className="max-w-6xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#20211F] dark:text-[#F7F6F2] text-xs font-mono font-medium mb-3 shadow-2xs"
          >
            <User className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
            <span>01 / Identity & Career Narrative</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2] tracking-tight"
          >
            About Me
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] max-w-xl leading-relaxed font-mono"
          >
            {aboutMeData.headline}
          </motion.p>
        </div>

        {/* 2-Column Split: Narrative Storytelling & Strategic Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Authentic Career Story */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 editorial-card p-7 sm:p-9 rounded-2xl shadow-editorial space-y-4 text-sm sm:text-base leading-relaxed text-[#20211F] dark:text-[#E6E6E3] text-left"
          >
            <p className="font-normal">
              {aboutMeData.paragraph1}
            </p>
            <p className="font-normal">
              {aboutMeData.paragraph2}
            </p>
            <p className="font-normal">
              {aboutMeData.paragraph3}
            </p>

            {/* Quick Badges Row */}
            <div className="pt-5 mt-5 border-t border-[#E4E2DC] dark:border-[#282A26] flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <span className="flex items-center gap-1.5 text-[#777872] dark:text-[#9B9C96]">
                <MapPin className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                <span>Chennai, India</span>
              </span>
              <span className="flex items-center gap-1.5 text-[#426B57] dark:text-[#5D8B74] font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Available Across India • Open to Relocation & Remote</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: 3 Strategic Pillars */}
          <div className="lg:col-span-5 space-y-4">
            {aboutMeData.corePillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -2 }}
                className="editorial-card p-5 sm:p-6 rounded-2xl shadow-editorial text-left hover:border-[#426B57] dark:hover:border-[#5D8B74] transition-all"
              >
                <div className="flex items-start justify-between gap-3 mb-2.5">
                  <div className="p-2.5 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33]">
                    {pillarIcons[idx]}
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#777872] dark:text-[#9B9C96] font-semibold">
                    {pillar.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold font-heading text-[#20211F] dark:text-[#F7F6F2] mb-1.5">
                  {pillar.title}
                </h3>
                <p className="text-xs text-[#777872] dark:text-[#9B9C96] leading-relaxed">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
