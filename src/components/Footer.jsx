import React from 'react';
import { motion } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  FileText, 
  Code2, 
  MapPin,
  Mail,
  Phone,
  ArrowUpRight
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { soundManager } from '../utils/soundEffects';

export default function Footer({ onOpenResume }) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, id) => {
    e.preventDefault();
    soundManager.playClick();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E4E2DC] dark:border-[#282A26] bg-[#FAF8F4] dark:bg-[#10110F] pt-16 pb-28 sm:pb-20 px-4 sm:px-6 lg:px-8 font-sans relative z-10 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-[#E4E2DC] dark:border-[#282A26]">
          
          {/* Col 1: Bio & Availability */}
          <div className="md:col-span-5 space-y-4 text-left">
            <div className="flex items-center gap-3 font-heading text-base font-bold tracking-tight text-[#20211F] dark:text-[#F7F6F2]">
              <div className="w-8 h-8 rounded-lg bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] flex items-center justify-center text-[#426B57] dark:text-[#5D8B74] font-mono text-xs">
                AR
              </div>
              <span>ARUN RAMASAMY</span>
            </div>

            <p className="text-xs text-[#777872] dark:text-[#9B9C96] leading-relaxed max-w-sm">
              Software Engineer with 2.6 years of enterprise engineering experience at Resulticks. Delivering products across full-stack systems, modern React and Next.js frontend architectures, backend APIs, and AI-assisted engineering workflows.
            </p>

            <div className="p-3.5 rounded-2xl bg-[#FFFFFF] dark:bg-[#1C1E1B] border border-[#E4E2DC] dark:border-[#282A26] max-w-sm space-y-1 shadow-2xs">
              <div className="flex items-center gap-2 text-xs text-[#426B57] dark:text-[#5D8B74] font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#426B57] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#426B57] dark:bg-[#5D8B74]" />
                </span>
                <span>Available to Work Across India</span>
              </div>
              <p className="text-[11px] text-[#777872] dark:text-[#9B9C96] pl-4 font-mono">
                Open to Relocation (Bangalore, Hyderabad, Pune, Mumbai, etc.) & Remote
              </p>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 text-left">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#20211F] dark:text-[#F7F6F2] font-bold mb-4">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-[#777872] dark:text-[#9B9C96]">
              {['hero:Overview & Pitch', 'about:About Arun', 'skills:Technical Skills', 'experience:Experience & Demos', 'projects:Featured Projects', 'highlights:What I Can Build', 'education:Education & Degrees', 'contact:Contact Developer'].map((item) => {
                const [id, label] = item.split(':');
                return (
                  <li key={id}>
                    <a 
                      href={`#${id}`} 
                      onClick={(e) => handleNavClick(e, id)} 
                      className="hover:text-[#426B57] dark:hover:text-[#5D8B74] hover:translate-x-0.5 transition-all inline-flex items-center gap-1.5"
                    >
                      <span>{label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 3: Direct Connect & Profiles */}
          <div className="md:col-span-4 space-y-4 text-left">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#20211F] dark:text-[#F7F6F2] font-bold mb-4">
              Verified Profiles & Resume
            </h4>

            <div className="flex flex-wrap gap-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  soundManager.playPop();
                  onOpenResume();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#426B57] hover:bg-[#355646] dark:bg-[#5D8B74] dark:hover:bg-[#4E7762] text-white dark:text-[#151614] text-xs font-semibold shadow-xs transition-colors"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume (PDF)</span>
              </motion.button>

              <motion.a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => soundManager.playClick()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFFFF] dark:bg-[#1C1E1B] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] text-xs font-medium transition-colors shadow-2xs"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3 text-[#777872]" />
              </motion.a>

              <motion.a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => soundManager.playClick()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFFFFF] dark:bg-[#1C1E1B] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] text-xs font-medium transition-colors shadow-2xs"
              >
                <Github className="w-3.5 h-3.5 text-[#777872]" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3 text-[#777872]" />
              </motion.a>
            </div>

            <div className="pt-2 space-y-1.5 text-xs text-[#777872] dark:text-[#9B9C96] font-mono">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                <a href={`mailto:${personalInfo.email}`} className="hover:text-[#426B57] transition-colors">
                  {personalInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
                <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="hover:text-[#426B57] transition-colors">
                  {personalInfo.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#777872] dark:text-[#9B9C96]">
          <p>© {currentYear} Arun Ramasamy. Engineered with React.js & Vite.</p>
          <p className="font-mono text-[11px] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
            <span>Chennai, India • Available to Work Across India</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
