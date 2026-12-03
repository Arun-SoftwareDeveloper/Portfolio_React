import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowUpRight,
  Mail,
  Phone,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { CANDIDATE } from '../data/portfolioContent';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xnqkdjer';

export default function FooterSection() {
  const [copyStatus, setCopyStatus] = useState('idle'); // 'idle' | 'copied' | 'error'
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE.links.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopyStatus('idle'), 2400);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          _subject: `Portfolio Inquiry from ${formData.name.trim()}`,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        const data = await response.json().catch(() => null);
        const msg =
          data?.errors?.map((err) => err.message).join(', ') ||
          'Unable to send message right now. Please try emailing directly.';
        setErrorMessage(msg);
        setStatus('error');
      }
    } catch {
      setErrorMessage('Network error while sending. Please check your connection or email directly.');
      setStatus('error');
    }
  };

  return (
    <footer
      id="contact"
      className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 pb-8 sm:pb-12 pt-4"
    >
      <div className="relative overflow-hidden rounded-[20px] sm:rounded-[24px] bg-white dark:bg-gradient-to-br dark:from-[#0E162B] dark:via-[#121836] dark:to-[#1F1338] border border-[#EEF0F4] dark:border-[#6927FF]/30 text-[#0B0F19] dark:text-white px-5 py-9 sm:px-12 sm:py-14 shadow-card dark:shadow-[0_20px_60px_rgba(15,23,42,0.7)] transition-colors duration-300">
        {/* Subtle ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#6927FF]/10 dark:bg-[#6927FF]/20 blur-3xl"
        />

        {/* 2-Column Layout: Left CTA & Links, Right Formspree Form */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <span className="inline-block text-[12px] font-bold uppercase tracking-[0.1em] text-[#6927FF] dark:text-[#A78BFA] mb-3">
                Open to Work · Immediate Joiner
              </span>
              <h2 className="text-[28px] sm:text-[36px] font-bold leading-[1.18] tracking-[-0.03em] text-[#0B0F19] dark:text-white">
                Let&apos;s ship fast, reliable React &amp; AI-powered products.
              </h2>
              <p className="mt-4 text-[15px] sm:text-[16px] text-[#475467] dark:text-[#98A2B3] leading-relaxed">
                Nearly 3 years of product engineering at <strong className="text-[#0B0F19] dark:text-white font-semibold">Resulticks</strong>—ready to relocate across India for{' '}
                <strong className="text-[#0B0F19] dark:text-white font-semibold">Software Engineer</strong>,{' '}
                <strong className="text-[#0B0F19] dark:text-white font-semibold">Frontend (React / Next.js / TypeScript)</strong>,{' '}
                <strong className="text-[#0B0F19] dark:text-white font-semibold">Full-Stack MERN</strong>,{' '}
                <strong className="text-[#0B0F19] dark:text-white font-semibold">AI Application</strong>,{' '}
                <strong className="text-[#0B0F19] dark:text-white font-semibold">Forward Deployed</strong>, and{' '}
                <strong className="text-[#0B0F19] dark:text-white font-semibold">Junior DevOps / Cloud</strong> roles.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {[
                  'React 19 & Next.js',
                  'TypeScript',
                  'Socket.IO & REST APIs',
                  'AI Assistant UIs',
                  'Node / Express / MongoDB',
                  'Docker & AWS (Learning)',
                ].map((kw) => (
                  <span
                    key={kw}
                    className="px-2.5 py-1 rounded-md bg-[#F3EEFF] dark:bg-white/[0.06] text-[#6927FF] dark:text-[#C4B5FD] border border-[#D9C6FF]/60 dark:border-white/10 text-[11px] font-semibold"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Direct Email Copy Box */}
            <div className="mt-7 p-3.5 rounded-[14px] bg-[#FAFAFC] dark:bg-white/[0.05] border border-[#EEF0F4] dark:border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-[9px] bg-[#F3EEFF] dark:bg-[#6927FF]/25 text-[#6927FF] dark:text-[#C4B5FD] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <a
                  href={`mailto:${CANDIDATE.links.email}`}
                  className="text-[13px] sm:text-[14px] font-medium text-[#0B0F19] dark:text-[#F8FAFC] hover:text-[#6927FF] dark:hover:text-[#A78BFA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] rounded px-1 truncate transition-colors"
                >
                  {CANDIDATE.links.email}
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-live="polite"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-white/[0.08] border border-[#D0D5DD] dark:border-white/15 hover:border-[#6927FF] text-[12px] font-semibold text-[#344054] dark:text-[#CBD5E1] hover:text-[#6927FF] dark:hover:text-white active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] transition-all shrink-0"
              >
                {copyStatus === 'copied' ? (
                  <Check className="w-3.5 h-3.5 text-[#027A48] dark:text-[#34D399]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copyStatus === 'copied'
                  ? 'Copied'
                  : copyStatus === 'error'
                    ? 'Click email'
                    : 'Copy'}
              </button>
            </div>

            {/* Social Links & Direct Phone */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${CANDIDATE.links.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-2 h-[44px] px-4 rounded-full bg-[#FAFAFC] dark:bg-white/10 hover:bg-[#F3EEFF] dark:hover:bg-white/15 border border-[#D0D5DD] dark:border-white/15 text-[#0B0F19] dark:text-white hover:border-[#6927FF] hover:text-[#6927FF] dark:hover:text-white font-semibold text-[13px] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                {CANDIDATE.links.phone}
              </a>

              <a
                href={CANDIDATE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-full bg-[#FAFAFC] dark:bg-white/10 hover:bg-[#F3EEFF] dark:hover:bg-white/15 border border-[#D0D5DD] dark:border-white/15 text-[#0B0F19] dark:text-white hover:border-[#6927FF] hover:text-[#6927FF] dark:hover:text-white font-semibold text-[13px] sm:text-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] transition-colors"
              >
                <Linkedin className="w-4 h-4 shrink-0" />
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75 shrink-0" />
              </a>

              <a
                href={CANDIDATE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-full bg-[#FAFAFC] dark:bg-white/10 hover:bg-[#F3EEFF] dark:hover:bg-white/15 border border-[#D0D5DD] dark:border-white/15 text-[#0B0F19] dark:text-white hover:border-[#6927FF] hover:text-[#6927FF] dark:hover:text-white font-semibold text-[13px] sm:text-[14px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF] transition-colors"
              >
                <Github className="w-4 h-4 shrink-0" />
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5 opacity-75 shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Inline Formspree Contact Form */}
          <div className="lg:col-span-6 rounded-[18px] bg-[#FAFAFC] dark:bg-[#0B101E]/80 border border-[#EEF0F4] dark:border-white/10 p-5 sm:p-7">
            {status === 'success' ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="w-11 h-11 text-[#027A48] dark:text-[#34D399] mx-auto mb-3" />
                <h3 className="text-[18px] font-bold text-[#0B0F19] dark:text-white">
                  Message Sent!
                </h3>
                <p className="mt-1.5 text-[14px] text-[#475467] dark:text-[#94A3B8]">
                  Thanks for reaching out. Arun will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setErrorMessage('');
                  }}
                  className="mt-5 inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#6927FF] hover:bg-[#591EE5] text-white text-[13px] font-semibold transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="footer-contact-name"
                      className="block text-[13px] font-semibold text-[#344054] dark:text-[#CBD5E1] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="footer-contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name or company"
                      className="w-full h-[42px] px-3.5 rounded-xl bg-white dark:bg-[#141B2D] border border-[#D0D5DD] dark:border-white/15 text-[14px] text-[#0B0F19] dark:text-[#F8FAFC] placeholder:text-[#98A2B3] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#6927FF] focus:ring-2 focus:ring-[#6927FF]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="footer-contact-email"
                      className="block text-[13px] font-semibold text-[#344054] dark:text-[#CBD5E1] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="footer-contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full h-[42px] px-3.5 rounded-xl bg-white dark:bg-[#141B2D] border border-[#D0D5DD] dark:border-white/15 text-[14px] text-[#0B0F19] dark:text-[#F8FAFC] placeholder:text-[#98A2B3] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#6927FF] focus:ring-2 focus:ring-[#6927FF]/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="footer-contact-message"
                    className="block text-[13px] font-semibold text-[#344054] dark:text-[#CBD5E1] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="footer-contact-message"
                    name="message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share role details, interview timeline, or project inquiry..."
                    className="w-full p-3.5 rounded-xl bg-white dark:bg-[#141B2D] border border-[#D0D5DD] dark:border-white/15 text-[14px] text-[#0B0F19] dark:text-[#F8FAFC] placeholder:text-[#98A2B3] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#6927FF] focus:ring-2 focus:ring-[#6927FF]/20 transition-all resize-none"
                  />
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/30 text-[13px] text-red-700 dark:text-red-300"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full h-[46px] rounded-full bg-[#6927FF] hover:bg-[#591EE5] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99] text-white font-semibold text-[14px] flex items-center justify-center gap-2 transition-all shadow-purple-glow"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="relative z-10 mt-10 pt-6 border-t border-[#EEF0F4] dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[#667085] dark:text-[#98A2B3]">
          <span>&copy; {new Date().getFullYear()} {CANDIDATE.name}. Built with React &amp; Tailwind CSS.</span>
          <span>Open to Relocation (India) · Immediate Joiner</span>
        </div>
      </div>
    </footer>
  );
}
