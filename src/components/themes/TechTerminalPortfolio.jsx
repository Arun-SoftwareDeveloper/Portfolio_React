import React, { useState } from 'react';
import { Terminal, ArrowUpRight, Download, Check, Copy, FolderGit2 } from 'lucide-react';
import {
  CANDIDATE,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
  SKILL_CATEGORIES,
  LEARNING_ITEMS,
} from '../../data/portfolioContent';
import ThemeSwitcher from '../theme-switcher/ThemeSwitcher';
import BrandCircuitLogo from '../BrandCircuitLogo';
import ThemeHeroVisual from './ThemeHeroVisual';
import { useContactForm } from '../../hooks/useContactForm';

export default function TechTerminalPortfolio({ onSelectProject, onOpenNexusJourney }) {
  const [selectedSkillCat, setSelectedSkillCat] = useState(SKILL_CATEGORIES[0].id);
  const {
    copyStatus,
    formData,
    status,
    errorMessage,
    handleCopyEmail,
    handleChange,
    handleSubmit,
    resetStatus,
  } = useContactForm();

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === selectedSkillCat) || SKILL_CATEGORIES[0];

  return (
    <div
      className="min-h-screen bg-[#0A0E12] text-[#E2E8F0] font-mono selection:bg-[#10B981]/25 selection:text-[#10B981]"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
        backgroundSize: '36px 36px',
      }}
    >
      {/* Command-Center Header */}
      <header className="sticky top-0 z-40 h-16 bg-[#0A0E12]/90 backdrop-blur-md border-b border-[#1E293B]">
        <div className="max-w-[1200px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between">
          <a href="#tt-whoami" className="flex items-center gap-2 text-[14px] font-bold text-[#10B981]">
            <BrandCircuitLogo className="h-[24px] w-auto" />
            <Terminal className="w-4 h-4 hidden sm:block" />
            <span>arun@dev:~/portfolio$</span>
          </a>

          <nav className="hidden md:flex items-center gap-5 text-[12px] text-[#94A3B8]">
            <a href="#tt-whoami" className="hover:text-[#10B981]">profile.md</a>
            <a href="#tt-projects" className="hover:text-[#10B981]">projects/</a>
            <a href="#tt-experience" className="hover:text-[#10B981]">experience.log</a>
            <a href="#tt-skills" className="hover:text-[#10B981]">tech-stack.json</a>
            <a href="#tt-connect" className="hover:text-[#10B981]">connect.sh</a>
          </nav>

          <ThemeSwitcher variant="terminal" />
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-8 py-10 space-y-12">
        {/* Hero Terminal Window */}
        <section id="tt-whoami" className="rounded-xl bg-[#0D1318] border border-[#1E293B] shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#111820] border-b border-[#1E293B] text-[12px] text-[#64748B]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/70" />
              <span className="w-3 h-3 rounded-full bg-amber-400/70" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
              <span className="ml-2">bash — profile.md</span>
            </div>
            <span className="text-[#10B981]">status: immediate_joiner</span>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-[13px] text-[#10B981]">$ whoami</p>
              <h1 className="mt-1.5 text-[26px] sm:text-[36px] font-bold text-white tracking-tight font-sans">
                {CANDIDATE.name} — Frontend Engineer | React.js | Next.js | TypeScript
                <span className="inline-block w-2.5 h-6 bg-[#10B981] ml-2 align-middle animate-cursor-blink" />
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
              <div className="lg:col-span-7 rounded-lg bg-[#090D10] border border-[#1E293B] p-4 sm:p-5">
                <p className="text-[12px] text-[#38BDF8] mb-2">$ cat about-me.md</p>
                <p className="font-sans text-[15px] leading-relaxed text-[#CBD5E1]">
                  {CANDIDATE.experienceSummary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2 text-[12px]">
                  <span className="px-2.5 py-1 rounded bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/30">
                    relocation: India
                  </span>
                  <span className="px-2.5 py-1 rounded bg-[#38BDF8]/10 text-[#38BDF8] border border-[#38BDF8]/30">
                    availability: Immediate Joiner
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5">
                <ThemeHeroVisual theme="tech-terminal" />
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1 text-[13px]">
              <a
                href="#tt-projects"
                className="px-5 py-2.5 rounded-lg bg-[#10B981] text-[#0A0E12] font-bold hover:bg-[#34D399] transition-colors"
              >
                ./view-projects.sh
              </a>
              <a
                href={CANDIDATE.links.resume}
                download="Arun_Ramasamy_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#334155] text-[#E2E8F0] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors"
              >
                <Download className="w-4 h-4" />
                resume.pdf
              </a>
            </div>
          </div>
        </section>

        {/* projects/ */}
        <section id="tt-projects" className="space-y-4">
          <p className="text-[13px] text-[#10B981]">$ ls -la projects/</p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {PROJECTS.map((project) => (
              <div
                key={project.id}
                className="rounded-xl bg-[#0D1318] border border-[#1E293B] hover:border-[#10B981]/50 p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-bold text-[#38BDF8]">
                      <FolderGit2 className="w-4 h-4" />
                      {project.id}/
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 text-[#94A3B8]">
                      {project.badge}
                    </span>
                  </div>
                  <h2 className="font-sans text-[20px] font-bold text-white mb-2">{project.title}</h2>
                  <p className="font-sans text-[14px] text-[#94A3B8] leading-relaxed mb-3">
                    {project.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[11px] px-2 py-0.5 rounded bg-[#10B981]/10 text-[#10B981]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1E293B] flex items-center justify-between text-[12px]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-[#E2E8F0] hover:text-[#10B981] font-semibold inline-flex items-center gap-1"
                  >
                    cat README.md
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  {project.id === 'nexus' && onOpenNexusJourney && (
                    <button
                      type="button"
                      onClick={onOpenNexusJourney}
                      className="text-[#38BDF8] hover:underline"
                    >
                      architecture/
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* experience.log */}
        <section id="tt-experience" className="rounded-xl bg-[#0D1318] border border-[#1E293B] p-6">
          <p className="text-[13px] text-[#10B981] mb-4">$ cat experience.log</p>
          <div className="border-l-2 border-[#10B981]/50 pl-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-sans text-[20px] font-bold text-white">{EXPERIENCE.company}</h2>
              <span className="text-[12px] text-[#FBBF24]">[{EXPERIENCE.period}]</span>
            </div>
            <p className="font-sans text-[14px] text-[#94A3B8]">{EXPERIENCE.summary}</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {EXPERIENCE.pillars.map((p) => (
                <div key={p.title} className="p-4 rounded-lg bg-[#090D10] border border-[#1E293B]">
                  <h3 className="text-[13px] font-bold text-[#38BDF8] mb-1">{p.title}</h3>
                  <p className="font-sans text-[13px] text-[#94A3B8] leading-relaxed">{p.description}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="p-3.5 rounded-lg bg-[#090D10] border border-[#1E293B] flex justify-between gap-2 text-[12px]">
                  <div>
                    <p className="font-bold text-white">{edu.degree}</p>
                    <p className="text-[#94A3B8]">{edu.institution}</p>
                  </div>
                  <span className="text-[#10B981] shrink-0">{edu.period}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* tech-stack.json */}
        <section id="tt-skills" className="rounded-xl bg-[#0D1318] border border-[#1E293B] p-6">
          <p className="text-[13px] text-[#10B981] mb-4">$ jq . tech-stack.json</p>
          <div className="flex flex-wrap gap-2 mb-5">
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedSkillCat(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-[12px] border transition-colors ${
                  selectedSkillCat === cat.id
                    ? 'bg-[#10B981]/15 border-[#10B981] text-[#10B981]'
                    : 'bg-[#090D10] border-[#1E293B] text-[#94A3B8] hover:text-white'
                }`}
              >
                {cat.id}.json
              </button>
            ))}
          </div>

          <div className="rounded-lg bg-[#090D10] border border-[#1E293B] p-4 text-[13px] overflow-x-auto">
            <pre className="text-[#E2E8F0] leading-relaxed">
{JSON.stringify(
  {
    category: activeCategory.title,
    scope: activeCategory.badge,
    notes: activeCategory.scopeDescription,
    technologies: activeCategory.skills,
  },
  null,
  2
)}
            </pre>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {LEARNING_ITEMS.map((item) => (
              <div key={item.title} className="p-3.5 rounded-lg bg-[#090D10] border border-[#1E293B]">
                <span className="text-[10px] text-[#FBBF24]">[{item.status}]</span>
                <p className="text-[13px] font-bold text-white mt-1">{item.title}</p>
              </div>
            ))}
          </div>
        </section>

        {/* connect.sh */}
        <section id="tt-connect" className="rounded-xl bg-[#0D1318] border border-[#1E293B] p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[13px] text-[#10B981]">$ ./connect.sh</p>
            <h2 className="font-sans text-[24px] font-bold text-white">
              Open for Frontend, Full-Stack &amp; AI Interface roles.
            </h2>
            <div className="flex items-center gap-2 text-[13px]">
              <span className="text-[#38BDF8]">{CANDIDATE.links.email}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#090D10] border border-[#1E293B] text-[11px] hover:border-[#10B981]"
              >
                {copyStatus === 'copied' ? <Check className="w-3 h-3 text-[#10B981]" /> : <Copy className="w-3 h-3" />}
                {copyStatus === 'copied' ? 'copied' : 'copy'}
              </button>
            </div>
            <div className="flex gap-3 text-[12px]">
              <a href={CANDIDATE.links.linkedin} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded border border-[#1E293B] hover:border-[#38BDF8]">LinkedIn ↗</a>
              <a href={CANDIDATE.links.github} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded border border-[#1E293B] hover:border-[#38BDF8]">GitHub ↗</a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div className="p-6 rounded-lg bg-[#090D10] border border-[#10B981]/40 text-[#10B981]">
                <p>200 OK — Message delivered to Arun.</p>
                <button type="button" onClick={resetStatus} className="mt-3 text-[12px] underline text-white">
                  Send another payload
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 font-sans">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="name"
                    className="h-10 px-3 rounded-lg bg-[#090D10] border border-[#1E293B] text-[13px] text-white focus:outline-none focus:border-[#10B981]"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="email"
                    className="h-10 px-3 rounded-lg bg-[#090D10] border border-[#1E293B] text-[13px] text-white focus:outline-none focus:border-[#10B981]"
                  />
                </div>
                <textarea
                  name="message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="message..."
                  className="w-full p-3 rounded-lg bg-[#090D10] border border-[#1E293B] text-[13px] text-white focus:outline-none focus:border-[#10B981]"
                />
                {status === 'error' && <p className="text-[12px] text-red-400">{errorMessage}</p>}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="px-5 py-2.5 rounded-lg bg-[#10B981] text-[#0A0E12] font-mono text-[13px] font-bold hover:bg-[#34D399] disabled:opacity-60"
                >
                  {status === 'submitting' ? 'POST /sending...' : 'POST /send-message'}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
