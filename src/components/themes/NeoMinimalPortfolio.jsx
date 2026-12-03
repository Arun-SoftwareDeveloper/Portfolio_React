import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight, Download, Check, Copy, Menu, X } from 'lucide-react';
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

export default function NeoMinimalPortfolio({ onSelectProject, onOpenNexusJourney }) {
  const [mobileOpen, setMobileOpen] = useState(false);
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
    <div className="min-h-screen bg-[#FFFFFF] text-[#111827] font-sans selection:bg-[#2563EB]/15 selection:text-[#2563EB]">
      {/* Minimal Hairline Header */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-sm border-b border-[#E5E7EB]">
        <div className="max-w-[1120px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between">
          <a href="#nm-hero" className="inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-[#111827]">
            <BrandCircuitLogo className="h-[26px] w-auto" />
            <span>{CANDIDATE.name}</span>
            <span className="hidden sm:inline text-[12px] font-normal text-[#6B7280]">/ Software Engineer</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-[14px] text-[#4B5563]">
            <a href="#nm-work" className="hover:text-[#111827] transition-colors">Work</a>
            <a href="#nm-experience" className="hover:text-[#111827] transition-colors">Experience</a>
            <a href="#nm-skills" className="hover:text-[#111827] transition-colors">Capabilities</a>
            <a href="#nm-contact" className="hover:text-[#111827] transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeSwitcher variant="light" />
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label="Toggle menu"
              className="md:hidden w-9 h-9 rounded-full border border-[#E5E7EB] flex items-center justify-center text-[#111827]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden bg-white border-b border-[#E5E7EB] px-5 py-4 space-y-2 text-[14px]">
            <a href="#nm-work" onClick={() => setMobileOpen(false)} className="block py-1.5">Work</a>
            <a href="#nm-experience" onClick={() => setMobileOpen(false)} className="block py-1.5">Experience</a>
            <a href="#nm-skills" onClick={() => setMobileOpen(false)} className="block py-1.5">Capabilities</a>
            <a href="#nm-contact" onClick={() => setMobileOpen(false)} className="block py-1.5">Contact</a>
          </div>
        )}
      </header>

      <main className="max-w-[1120px] mx-auto px-5 sm:px-8">
        {/* Spacious Editorial Hero */}
        <section id="nm-hero" className="py-16 sm:py-24 border-b border-[#E5E7EB]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#2563EB] mb-5">
                {CANDIDATE.role}
              </p>
              <h1 className="text-[36px] sm:text-[50px] lg:text-[58px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#111827]">
                Building thoughtful digital experiences through engineering and creativity.
              </h1>
              <p className="mt-6 text-[16px] sm:text-[18px] leading-[1.65] text-[#4B5563]">
                {CANDIDATE.experienceSummary}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#nm-work"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#111827] text-white text-[14px] font-medium hover:bg-[#374151] transition-colors"
                >
                  Selected Work
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={CANDIDATE.links.resume}
                  download="Arun_Ramasamy_Resume.pdf"
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-[#D1D5DB] text-[#111827] text-[14px] font-medium hover:border-[#111827] transition-colors"
                >
                  Resume
                  <Download className="w-4 h-4" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <ThemeHeroVisual theme="neo-minimal" />
            </div>
          </div>
        </section>

        {/* Clean Editorial Project Showcase */}
        <section id="nm-work" className="py-16 sm:py-20 border-b border-[#E5E7EB]">
          <div className="flex items-baseline justify-between mb-10">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#6B7280]">
              01 / Selected Work
            </h2>
            <span className="text-[13px] text-[#6B7280]">Professional &amp; Personal</span>
          </div>

          <div className="divide-y divide-[#E5E7EB]">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-6 items-start group"
              >
                <div className="md:col-span-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#2563EB]">
                    0{idx + 1} · {project.badge}
                  </span>
                  <h3 className="mt-1.5 text-[26px] font-semibold tracking-[-0.02em] text-[#111827]">
                    {project.title}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[12px] px-2.5 py-0.5 rounded-full bg-[#F9FAFB] border border-[#E5E7EB] text-[#4B5563]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-6">
                  <p className="text-[16px] leading-[1.65] text-[#374151]">{project.subtitle}</p>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#6B7280]">
                    {project.details.overview}
                  </p>
                </div>

                <div className="md:col-span-2 flex md:justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 text-[14px] font-medium text-[#111827] hover:text-[#2563EB] transition-colors"
                  >
                    Inspect
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  {project.id === 'nexus' && onOpenNexusJourney && (
                    <button
                      type="button"
                      onClick={onOpenNexusJourney}
                      className="text-[13px] font-medium text-[#2563EB] hover:underline"
                    >
                      Journey
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Refined 2-Column Experience & Learning */}
        <section id="nm-experience" className="py-16 sm:py-20 border-b border-[#E5E7EB] grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#6B7280]">
              02 / Experience
            </h2>
            <p className="mt-3 text-[20px] font-semibold text-[#111827]">{EXPERIENCE.company}</p>
            <p className="mt-1 text-[14px] text-[#6B7280]">{EXPERIENCE.period}</p>
          </div>
          <div className="md:col-span-8 space-y-6">
            <p className="text-[16px] leading-[1.65] text-[#374151]">{EXPERIENCE.summary}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              {EXPERIENCE.pillars.map((pillar) => (
                <div key={pillar.title} className="p-4 rounded-xl bg-[#F9FAFB] border border-[#E5E7EB]">
                  <h3 className="text-[14px] font-semibold text-[#111827] mb-1.5">{pillar.title}</h3>
                  <p className="text-[13px] leading-[1.55] text-[#4B5563]">{pillar.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 gap-4">
              {EDUCATION.map((edu) => (
                <div key={edu.degree}>
                  <p className="text-[14px] font-semibold text-[#111827]">{edu.degree}</p>
                  <p className="text-[13px] text-[#6B7280]">{edu.institution} · {edu.period}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Minimal Skill Presentation & Learning */}
        <section id="nm-skills" className="py-16 sm:py-20 border-b border-[#E5E7EB]">
          <h2 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#6B7280] mb-10">
            03 / Capabilities &amp; Continuous Learning
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILL_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] mb-1">
                  {cat.badge}
                </p>
                <h3 className="text-[16px] font-semibold text-[#111827] mb-3">{cat.title}</h3>
                <ul className="space-y-1.5 text-[14px] text-[#4B5563]">
                  {cat.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-8 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEARNING_ITEMS.map((item) => (
              <div key={item.title}>
                <span className="text-[11px] font-medium text-[#6B7280]">{item.status}</span>
                <h4 className="text-[14px] font-semibold text-[#111827] mt-0.5">{item.title}</h4>
                <p className="text-[13px] text-[#4B5563] mt-1 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Minimal Contact & Formspree */}
        <section id="nm-contact" className="py-16 sm:py-20 grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <h2 className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#6B7280]">
              04 / Contact
            </h2>
            <p className="mt-3 text-[26px] font-semibold tracking-[-0.02em] text-[#111827]">
              Open to relocation across India · Immediate Joiner
            </p>
            <div className="mt-6 flex items-center gap-3 text-[14px]">
              <span className="font-medium text-[#111827]">{CANDIDATE.links.email}</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#E5E7EB] text-[12px] text-[#4B5563] hover:text-[#111827]"
              >
                {copyStatus === 'copied' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copyStatus === 'copied' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="mt-4 flex gap-4 text-[14px] font-medium text-[#4B5563]">
              <a href={CANDIDATE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#111827]">LinkedIn ↗</a>
              <a href={CANDIDATE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#111827]">GitHub ↗</a>
            </div>
          </div>

          <div className="md:col-span-7">
            {status === 'success' ? (
              <div className="p-6 rounded-2xl bg-[#F9FAFB] border border-[#E5E7EB]">
                <p className="font-semibold text-[#111827]">Message sent successfully.</p>
                <button type="button" onClick={resetStatus} className="mt-3 text-[13px] text-[#2563EB] underline">
                  Send another message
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
                    placeholder="Name"
                    className="h-11 px-3.5 rounded-lg border border-[#D1D5DB] text-[14px] focus:outline-none focus:border-[#111827]"
                  />
                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="h-11 px-3.5 rounded-lg border border-[#D1D5DB] text-[14px] focus:outline-none focus:border-[#111827]"
                  />
                </div>
                <textarea
                  name="message"
                  rows={3}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message..."
                  className="w-full p-3.5 rounded-lg border border-[#D1D5DB] text-[14px] focus:outline-none focus:border-[#111827]"
                />
                {status === 'error' && <p className="text-[13px] text-red-600">{errorMessage}</p>}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="h-11 px-6 rounded-full bg-[#111827] text-white text-[14px] font-medium hover:bg-[#374151] disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
