import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Code2, 
  Network, 
  Database, 
  ShieldCheck, 
  Filter, 
  Layout, 
  Server, 
  FileCode, 
  Boxes,
  Sparkles 
} from 'lucide-react';
import { technicalHighlights } from '../data/portfolioData';

const capabilityIcons = [
  <Layout key="layout" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />,
  <Code2 key="code" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />,
  <Network key="network" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />,
  <Database key="db" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />,
  <Layers key="layers" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />,
  <Filter key="filter" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />,
  <Cpu key="cpu" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />,
  <ShieldCheck key="shield" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />,
  <Server key="server" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />,
  <FileCode key="filecode" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />,
  <Boxes key="boxes" className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />
];

export default function TechnicalHighlights() {
  return (
    <section id="highlights" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 relative font-sans border-t border-[#E4E2DC] dark:border-[#282A26] transition-colors">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#20211F] dark:text-[#F7F6F2] text-xs font-mono font-medium mb-3 shadow-2xs"
          >
            <Cpu className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
            <span>06 / Demonstrated Engineering Capabilities</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2] tracking-tight"
          >
            What I Can Build
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] max-w-xl leading-relaxed font-mono"
          >
            Concrete production capabilities delivered at Resulticks or engineered in deployed full-stack applications.
          </motion.p>
        </div>

        {/* Bento Grid Architecture */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 text-left">
          {(technicalHighlights || []).map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              whileHover={{ y: -3 }}
              className="editorial-card p-6 rounded-2xl shadow-editorial hover:border-[#426B57] dark:hover:border-[#5D8B74] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33]">
                    {capabilityIcons[idx % capabilityIcons.length]}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#777872] dark:text-[#9B9C96]">
                    Capability {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                  </span>
                </div>

                <h3 className="text-base font-bold font-heading text-[#20211F] dark:text-[#F7F6F2] mb-2">
                  {item.title}
                </h3>

                <p className="text-xs text-[#777872] dark:text-[#9B9C96] leading-relaxed mb-4">
                  {item.desc}
                </p>
              </div>

              {/* Status footer */}
              <div className="pt-3 border-t border-[#E4E2DC] dark:border-[#282A26] flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#426B57] dark:text-[#5D8B74] font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Production Ready</span>
                </span>
                <span className="text-[#777872] dark:text-[#9B9C96]">
                  Verified Skills
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
