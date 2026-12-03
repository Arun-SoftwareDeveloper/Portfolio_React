import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowUpRight,
  Download,
  Check,
  Copy,
  Layers,
  Cpu,
  Building2,
  Compass,
} from 'lucide-react';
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
import { useContactForm } from '../../hooks/useContactForm';

export default function BentoFuturismPortfolio({ onSelectProject, onOpenNexusJourney }) {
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

  const nexus = PROJECTS.find((p) => p.id === 'nexus') || PROJECTS[2];
  const genie = PROJECTS.find((p) => p.id === 'genie') || PROJECTS[0];
  const resul = PROJECTS.find((p) => p.id === 'resul') || PROJECTS[1];

  return (
    <div className="min-h-screen bg-[#050816] text-[#F8FAFC] font-sans selection:bg-[#06B6D4]/25 selection:text-[#67E8F9]">
      {/* Header */}
      <header className="sticky top-0 z-40 h-16 bg-[#050816]/85 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="max-w-[1320px] mx-auto h-full px-4 sm:px-8 flex items-center justify-between">
          <a href="#bf-grid" className="flex items-center gap-2.5">
            <BrandCircuitLogo className="h-[28px] w-auto" />
            <span className="font-bold text-[16px] tracking-tight">{CANDIDATE.name}</span>
          </a>

          <div className="flex items-center gap-3">
            <a
              href={CANDIDATE.links.resume}
              download="Arun_Ramasamy_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-white/[0.06] border border-white/15 text-[12px] font-semibold hover:border-[#06B6D4] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
            <ThemeSwitcher />
          </div>
        </div>
      </header>

      {/* Adaptive Bento Grid */}
      <main id="bf-grid" className="max-w-[1320px] mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {/* Tile 1: Primary Hero Intro Card (8 cols) */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-8 relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0B1228] via-[#0E1530] to-[#1A1238] border border-white/10 p-7 sm:p-10 flex flex-col justify-between"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#06B6D4]/20 blur-3xl"
            />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 text-[11px] font-bold uppercase tracking-wider text-[#C4B5FD] mb-5">
                <Sparkles className="w-3.5 h-3.5" />
                Software Engineer · AI Product Interfaces
              </span>
              <h1 className="text-[34px] sm:text-[48px] font-extrabold leading-[1.08] tracking-[-0.03em]">
                Engineering{' '}
                <span className="bg-gradient-to-r from-[#38BDF8] via-[#8B5CF6] to-[#C084FC] bg-clip-text text-transparent">
                  React, Next.js &amp; AI
                </span>{' '}
                Experiences.
              </h1>
              <p className="mt-4 text-[15px] sm:text-[17px] leading-relaxed text-[#CBD5E1] max-w-[660px]">
                {CANDIDATE.experienceSummary}
              </p>
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap gap-3">
              <a
                href="#bf-nexus"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white text-[#050816] text-[14px] font-bold hover:bg-[#E2E8F0] transition-colors"
              >
                Explore NEXUS
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#bf-contact"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-white/[0.08] border border-white/15 text-white text-[14px] font-semibold hover:border-[#06B6D4] transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </motion.section>

          {/* Tile 2: Identity & Availability (4 cols) */}
          <div className="md:col-span-4 rounded-[28px] bg-[#0B1022] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#06B6D4] mb-2">
                Candidate Snapshot
              </p>
              <h2 className="text-[22px] font-bold">{CANDIDATE.name}</h2>
              <p className="mt-1 text-[13px] text-[#94A3B8]">{CANDIDATE.role}</p>
            </div>
            <div className="space-y-2.5">
              <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/[0.08]">
                <p className="text-[11px] text-[#94A3B8]">Experience</p>
                <p className="text-[14px] font-bold text-white">Nearly 3 Years · Resulticks</p>
              </div>
              <div className="p-3 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/30">
                <p className="text-[12px] font-semibold text-[#34D399]">
                  Immediate Joiner · Open to Relocation (India)
                </p>
              </div>
            </div>
          </div>

          {/* Tile 3: Featured NEXUS Architecture Card (7 cols) */}
          <div
            id="bf-nexus"
            className="md:col-span-7 rounded-[28px] bg-gradient-to-br from-[#0B1426] to-[#0D1E2E] border border-[#06B6D4]/35 p-7 flex flex-col justify-between gap-5 hover:border-[#06B6D4]/70 transition-colors"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#06B6D4]/15 text-[#67E8F9] border border-[#06B6D4]/30">
                  FEATURED PERSONAL PROJECT
                </span>
                <span className="font-mono text-[11px] text-[#94A3B8]">Monorepo · Full-Stack</span>
              </div>
              <h2 className="text-[26px] font-extrabold text-white">{nexus.title}</h2>
              <p className="mt-2 text-[15px] text-[#CBD5E1] leading-relaxed">{nexus.details.overview}</p>

              {/* Architecture Flow */}
              <div className="mt-5 flex flex-wrap gap-2">
                {nexus.details.architectureFlow.map((step) => (
                  <span
                    key={step}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-[#67E8F9]"
                  >
                    {step}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              {onOpenNexusJourney && (
                <button
                  type="button"
                  onClick={onOpenNexusJourney}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#06B6D4] text-[#050816] text-[13px] font-bold hover:bg-[#22D3EE] transition-colors"
                >
                  Open Engineering Journey
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => onSelectProject(nexus)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-white/15 text-[13px] font-semibold hover:border-white/40 transition-colors"
              >
                Project Specs
              </button>
            </div>
          </div>

          {/* Tile 4: Genie & RESUL Stack (5 cols) */}
          <div className="md:col-span-5 flex flex-col gap-4 sm:gap-5">
            {[genie, resul].map((proj) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => onSelectProject(proj)}
                className="flex-1 text-left rounded-[24px] bg-[#0B1022] border border-white/10 hover:border-[#8B5CF6]/60 p-6 transition-all flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#8B5CF6]/15 text-[#C4B5FD] border border-[#8B5CF6]/30">
                    {proj.badge}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#94A3B8]" />
                </div>
                <div>
                  <h3 className="text-[20px] font-bold text-white">{proj.title}</h3>
                  <p className="mt-1 text-[13px] text-[#94A3B8] leading-relaxed">{proj.subtitle}</p>
                </div>
              </button>
            ))}
          </div>

          {/* Tile 5: Resulticks Experience (6 cols) */}
          <div className="md:col-span-6 rounded-[28px] bg-[#0B1022] border border-white/10 p-7">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/20 text-[#C4B5FD] flex items-center justify-center">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-[18px] font-bold text-white">{EXPERIENCE.company}</h2>
                <p className="text-[12px] text-[#94A3B8]">{EXPERIENCE.period}</p>
              </div>
            </div>
            <p className="text-[14px] text-[#CBD5E1] leading-relaxed mb-4">{EXPERIENCE.summary}</p>
            <div className="space-y-2.5">
              {EXPERIENCE.pillars.map((p) => (
                <div key={p.title} className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-[13px] font-bold text-[#38BDF8]">{p.title}</p>
                  <p className="text-[12px] text-[#94A3B8] mt-0.5">{p.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3">
              {EDUCATION.map((edu) => (
                <div key={edu.degree}>
                  <p className="text-[12px] font-bold text-white">{edu.degree}</p>
                  <p className="text-[11px] text-[#94A3B8]">{edu.institution} · {edu.period}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tile 6: Technical Stack & Learning (6 cols) */}
          <div className="md:col-span-6 rounded-[28px] bg-[#0B1022] border border-white/10 p-7 space-y-5">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#06B6D4]" />
              <h2 className="text-[18px] font-bold text-white">Scoped Capability Matrix</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                  <p className="text-[10px] font-bold uppercase text-[#A78BFA]">{cat.badge}</p>
                  <h3 className="text-[14px] font-bold text-white mt-0.5 mb-2">{cat.title}</h3>
                  <p className="text-[12px] text-[#94A3B8] leading-relaxed">
                    {cat.skills.slice(0, 6).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
            <div className="pt-2 border-t border-white/[0.08]">
              <p className="text-[11px] font-bold uppercase text-[#06B6D4] mb-2 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                Ongoing Learning
              </p>
              <div className="flex flex-wrap gap-2">
                {LEARNING_ITEMS.map((l) => (
                  <span key={l.title} className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.05] text-[#CBD5E1]">
                    {l.title}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Tile 7: Contact Bento Card (12 cols) */}
          <div
            id="bf-contact"
            className="md:col-span-12 rounded-[28px] bg-gradient-to-r from-[#0D132B] via-[#13183A] to-[#0D1F33] border border-[#8B5CF6]/30 p-7 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#67E8F9]">
                <Cpu className="w-3.5 h-3.5" />
                Connect
              </span>
              <h2 className="text-[26px] font-extrabold text-white">
                Let&apos;s build high-craft web &amp; AI products.
              </h2>
              <div className="flex items-center gap-2 text-[13px]">
                <span>{CANDIDATE.links.email}</span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1 rounded-lg bg-white/10 text-[11px] font-semibold inline-flex items-center gap-1"
                >
                  {copyStatus === 'copied' ? <Check className="w-3 h-3 text-[#34D399]" /> : <Copy className="w-3 h-3" />}
                  {copyStatus === 'copied' ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="flex gap-3 text-[13px] font-semibold">
                <a href={CANDIDATE.links.linkedin} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20">LinkedIn ↗</a>
                <a href={CANDIDATE.links.github} target="_blank" rel="noopener noreferrer" className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20">GitHub ↗</a>
              </div>
            </div>

            <div className="lg:col-span-7">
              {status === 'success' ? (
                <div className="p-6 rounded-2xl bg-white/[0.06] border border-[#10B981]/40">
                  <p className="font-bold text-[#34D399]">Message Sent! Arun will reply shortly.</p>
                  <button type="button" onClick={resetStatus} className="mt-2 text-[13px] underline">
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Name"
                      className="h-11 px-4 rounded-xl bg-[#050816]/80 border border-white/15 text-[14px] text-white focus:outline-none focus:border-[#06B6D4]"
                    />
                    <input
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email"
                      className="h-11 px-4 rounded-xl bg-[#050816]/80 border border-white/15 text-[14px] text-white focus:outline-none focus:border-[#06B6D4]"
                    />
                  </div>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message..."
                    className="w-full p-4 rounded-xl bg-[#050816]/80 border border-white/15 text-[14px] text-white focus:outline-none focus:border-[#06B6D4]"
                  />
                  {status === 'error' && <p className="text-[13px] text-red-400">{errorMessage}</p>}
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="h-11 px-7 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#8B5CF6] text-white text-[14px] font-bold hover:opacity-95 disabled:opacity-60"
                  >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
