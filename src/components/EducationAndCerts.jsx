import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Award, 
  Calendar, 
  CheckCircle2, 
  BookOpen,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { educationAndCertifications } from '../data/portfolioData';

export default function EducationAndCerts() {
  const { education, certifications } = educationAndCertifications;

  return (
    <section id="education" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 relative font-sans border-t border-[#E4E2DC] dark:border-[#282A26] transition-colors">
      <div className="max-w-6xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#20211F] dark:text-[#F7F6F2] text-xs font-mono font-medium mb-3 shadow-2xs"
          >
            <GraduationCap className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
            <span>07 / Academic & Professional Credentials</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2] tracking-tight"
          >
            Education & Certifications
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] max-w-xl leading-relaxed font-mono"
          >
            Formal university qualifications and industry-recognized engineering accreditations.
          </motion.p>
        </div>

        {/* 2-Column Split: Degrees vs Certifications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
          
          {/* Column 1: Academic Degrees */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />
              <h3 className="text-lg font-bold font-heading text-[#20211F] dark:text-[#F7F6F2]">
                University Degrees
              </h3>
            </div>

            {education.map((edu, eIdx) => (
              <motion.div
                key={eIdx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: eIdx * 0.08 }}
                whileHover={{ y: -3 }}
                className="editorial-card p-6 rounded-2xl shadow-editorial hover:border-[#426B57] dark:hover:border-[#5D8B74]"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-[#E9E4D9] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74]">
                    {edu.period}
                  </span>
                  <span className="text-[10px] font-mono text-[#777872] dark:text-[#9B9C96]">
                    {edu.grade}
                  </span>
                </div>

                <h4 className="text-base font-bold font-heading text-[#20211F] dark:text-[#F7F6F2] mb-1">
                  {edu.degree}
                </h4>

                <div className="text-xs text-[#777872] dark:text-[#9B9C96] font-mono mb-2">
                  {edu.institution}
                </div>

                <p className="text-xs text-[#777872] dark:text-[#9B9C96] leading-relaxed">
                  {edu.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Column 2: Professional Certifications */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Award className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />
              <h3 className="text-lg font-bold font-heading text-[#20211F] dark:text-[#F7F6F2]">
                Accredited Certifications
              </h3>
            </div>

            {certifications.map((cert, cIdx) => (
              <motion.div
                key={cIdx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: cIdx * 0.08 }}
                whileHover={{ y: -3 }}
                className="editorial-card p-6 rounded-2xl shadow-editorial hover:border-[#426B57] dark:hover:border-[#5D8B74]"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded-md bg-[#E9E4D9] dark:bg-[#262824] text-[#426B57] dark:text-[#5D8B74]">
                    {cert.issuer}
                  </span>
                  <span className="text-[10px] font-mono text-[#777872] dark:text-[#9B9C96]">
                    {cert.year}
                  </span>
                </div>

                <h4 className="text-base font-bold font-heading text-[#20211F] dark:text-[#F7F6F2] mb-1">
                  {cert.title}
                </h4>

                <p className="text-xs text-[#777872] dark:text-[#9B9C96] leading-relaxed mb-3">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((s, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 text-[10px] font-mono rounded bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#777872] dark:text-[#9B9C96]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
