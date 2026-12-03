import React from 'react';
import { ArrowUpRight, Download, Check, Copy } from 'lucide-react';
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

export default function CreativeEditorialPortfolio({ onSelectProject, onOpenNexusJourney }) {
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

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#111111] font-sans selection:bg-[#C83E2B]/20 selection:text-[#C83E2B]">
      {/* Swiss Editorial Top Bar */}
      <header className="sticky top-0 z-40 h-16 bg-[#F5F2EB]/95 backdrop-blur-sm border-b border-[#111111]/15">
        <div className="max-w-[1280px] mx-auto h-full px-5 sm:px-10 flex items-center justify-between">
          <a href="#ce-hero" className="inline-flex items-center gap-2.5 text-[15px] font-black uppercase tracking-[0.06em]">
            <BrandCircuitLogo className="h-[26px] w-auto" />
            <span>{CANDIDATE.name}</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-[12px] font-bold uppercase tracking-[0.12em]">
            <a href="#ce-cases" className="hover:text-[#C83E2B] transition-colors">Case Studies</a>
            <a href="#ce-timeline" className="hover:text-[#C83E2B] transition-colors">Timeline</a>
            <a href="#ce-skills" className="hover:text-[#C83E2B] transition-colors">Index</a>
            <a href="#ce-contact" className="hover:text-[#C83E2B] transition-colors">Contact</a>
          </nav>

          <ThemeSwitcher variant="editorial" />
        </div>
      </header>

      <main className="max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Oversized Swiss Editorial Hero */}
        <section id="ce-hero" className="py-14 sm:py-20 border-b-2 border-[#111111]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#C83E2B] mb-6">
            <span>Issue 05 · Software Engineering Portfolio</span>
            <span>Immediate Joiner · India</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <h1 className="lg:col-span-7 text-[44px] sm:text-[68px] lg:text-[84px] font-black leading-[0.94] tracking-[-0.04em] uppercase text-[#111111]">
              DESIGNING.
              <br />
              BUILDING.
              <br />
              <span className="text-[#C83E2B]">ENGINEERING.</span>
            </h1>
            <div className="lg:col-span-5">
              <ThemeHeroVisual theme="creative-editorial" />
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <p className="lg:col-span-7 text-[17px] sm:text-[20px] leading-[1.55] font-medium text-[#222222]">
              {CANDIDATE.experienceSummary}
            </p>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
              <a
                href="#ce-cases"
                className="inline-flex items-center gap-2 h-12 px-7 bg-[#111111] text-[#F5F2EB] text-[13px] font-bold uppercase tracking-[0.08em] hover:bg-[#C83E2B] transition-colors"
              >
                Read Case Studies
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={CANDIDATE.links.resume}
                download="Arun_Ramasamy_Resume.pdf"
                className="inline-flex items-center gap-2 h-12 px-6 border-2 border-[#111111] text-[#111111] text-[13px] font-bold uppercase tracking-[0.08em] hover:bg-[#111111] hover:text-[#F5F2EB] transition-colors"
              >
                <Download className="w-4 h-4" />
                CV / Resume
              </a>
            </div>
          </div>
        </section>

        {/* Editorial Case Studies */}
        <section id="ce-cases" className="py-14 sm:py-20 border-b-2 border-[#111111]">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="text-[12px] font-black uppercase tracking-[0.14em] text-[#C83E2B]">
              01 — Selected Case Studies
            </h2>
            <span className="text-[12px] font-bold uppercase tracking-[0.1em]">3 Works</span>
          </div>

          <div className="space-y-10">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-[#111111]/20 last:border-b-0 last:pb-0"
              >
                <div className="lg:col-span-3">
                  <span className="font-mono text-[32px] font-black text-[#C83E2B] leading-none">
                    0{idx + 1}
                  </span>
                  <p className="mt-2 text-[11px] font-bold uppercase tracking-[0.1em] text-[#444444]">
                    {project.badge}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <h3 className="text-[30px] sm:text-[36px] font-black tracking-[-0.03em]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[16px] font-medium text-[#222222] leading-relaxed">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 text-[14px] text-[#444444] leading-relaxed">
                    {project.details.overview}
                  </p>
                </div>

                <div className="lg:col-span-3 flex flex-col justify-between items-start lg:items-end gap-4">
                  <div className="flex flex-wrap lg:justify-end gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 border border-[#111111]/25"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 text-[13px] font-black uppercase tracking-[0.08em] border-b-2 border-[#111111] hover:text-[#C83E2B] hover:border-[#C83E2B] transition-colors"
                    >
                      Open Dossier
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                    {project.id === 'nexus' && onOpenNexusJourney && (
                      <button
                        type="button"
                        onClick={onOpenNexusJourney}
                        className="text-[13px] font-black uppercase tracking-[0.08em] text-[#C83E2B] hover:underline"
                      >
                        Journey →
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Editorial Timeline */}
        <section id="ce-timeline" className="py-14 sm:py-20 border-b-2 border-[#111111] grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <h2 className="text-[12px] font-black uppercase tracking-[0.14em] text-[#C83E2B]">
              02 — Career Timeline
            </h2>
            <p className="mt-4 text-[26px] font-black tracking-[-0.02em] leading-tight">
              {EXPERIENCE.company}
            </p>
            <p className="mt-1 font-mono text-[13px] font-bold text-[#444444]">
              {EXPERIENCE.period}
            </p>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <p className="text-[17px] leading-relaxed font-medium text-[#222222]">{EXPERIENCE.summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {EXPERIENCE.pillars.map((pillar) => (
                <div key={pillar.title} className="p-5 border border-[#111111]/20 bg-white/40">
                  <h3 className="text-[14px] font-black uppercase tracking-wide mb-2">{pillar.title}</h3>
                  <p className="text-[13px] leading-relaxed text-[#333333]">{pillar.description}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#111111]/20">
              {EDUCATION.map((edu) => (
                <div key={edu.degree}>
                  <p className="text-[14px] font-black">{edu.degree}</p>
                  <p className="text-[12px] font-bold uppercase text-[#C83E2B]">{edu.institution} · {edu.period}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Typographic Skill Clusters */}
        <section id="ce-skills" className="py-14 sm:py-20 border-b-2 border-[#111111]">
          <h2 className="text-[12px] font-black uppercase tracking-[0.14em] text-[#C83E2B] mb-10">
            03 — Technical Index &amp; Active Study
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id} className="border-t-2 border-[#111111] pt-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#C83E2B]">
                  {cat.badge}
                </span>
                <h3 className="text-[18px] font-black mt-1 mb-3">{cat.title}</h3>
                <p className="text-[14px] leading-relaxed font-medium text-[#222222]">
                  {cat.skills.join(' / ')}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#111111]/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEARNING_ITEMS.map((item) => (
              <div key={item.title}>
                <span className="font-mono text-[11px] font-bold uppercase text-[#C83E2B]">{item.status}</span>
                <h4 className="text-[15px] font-black mt-1">{item.title}</h4>
                <p className="text-[13px] text-[#333333] mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Editorial Contact Footer */}
        <section id="ce-contact" className="py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="text-[12px] font-black uppercase tracking-[0.14em] text-[#C83E2B]">
              04 — Correspondence
            </h2>
            <p className="mt-3 text-[30px] font-black leading-tight tracking-[-0.02em]">
              Available across India. Immediate Joiner.
            </p>
            <div className="mt-6 flex items-center gap-3 text-[14px] font-bold">
              <span>{CANDIDATE.links.email}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="px-2.5 py-1 border border-[#111111] text-[11px] uppercase inline-flex items-center gap-1"
              >
                {copyStatus === 'copied' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copyStatus === 'copied' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="mt-4 flex gap-5 text-[13px] font-black uppercase tracking-wider">
              <a href={CANDIDATE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#C83E2B]">LinkedIn ↗</a>
              <a href={CANDIDATE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#C83E2B]">GitHub ↗</a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div className="p-6 border-2 border-[#111111] bg-white/60">
                <p className="font-black uppercase">Message Dispatched.</p>
                <button type="button" onClick={resetStatus} className="mt-2 text-[13px] underline text-[#C83E2B]">
                  Send another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="NAME"
                    className="h-11 px-3 bg-white/70 border border-[#111111]/30 text-[14px] focus:outline-none focus:border-[#111111]"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="EMAIL"
                    className="h-11 px-3 bg-white/70 border border-[#111111]/30 text-[14px] focus:outline-none focus:border-[#111111]"
                  />
                </div>
                <textarea
                  name="message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="MESSAGE..."
                  className="w-full p-3 bg-white/70 border border-[#111111]/30 text-[14px] focus:outline-none focus:border-[#111111]"
                />
                {status === 'error' && <p className="text-[13px] text-[#C83E2B] font-bold">{errorMessage}</p>}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="h-12 px-8 bg-[#111111] text-[#F5F2EB] text-[13px] font-black uppercase tracking-[0.08em] hover:bg-[#C83E2B] disabled:opacity-60 transition-colors"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Dispatch'}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
