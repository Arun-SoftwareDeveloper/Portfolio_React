import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Copy, Check, Mail, Linkedin, Github, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { CANDIDATE } from '../data/portfolioContent';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xnqkdjer';

export default function ContactModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const closeBtnRef = useRef(null);
  const dialogRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
      if (prevFocused && typeof prevFocused.focus === 'function') {
        prevFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CANDIDATE.links.email);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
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

  const handleReset = () => {
    setStatus('idle');
    setErrorMessage('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="contact-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0F19]/60 dark:bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[520px] max-h-[90vh] overflow-y-auto rounded-[24px] bg-white dark:bg-[#0E1424] border border-[#EEF0F4] dark:border-white/10 p-5 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-block text-[12px] font-bold uppercase tracking-[0.08em] text-[#6927FF] dark:text-[#A78BFA] mb-1">
                  Get in Touch
                </span>
                <h3 id="contact-modal-title" className="text-[24px] font-bold text-[#0B0F19] dark:text-[#F8FAFC]">
                  Contact {CANDIDATE.name}
                </h3>
                <p className="mt-1 text-[14px] text-[#667085] dark:text-[#94A3B8]">
                  Immediate joiner · Open to relocation across India
                </p>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-full bg-[#F3F4F8] dark:bg-white/[0.06] hover:bg-[#E5E7EB] dark:hover:bg-white/15 flex items-center justify-center text-[#475467] dark:text-[#CBD5E1] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6927FF]"
                aria-label="Close contact modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Formspree Contact Form */}
            {status === 'success' ? (
              <div className="mt-6 rounded-[18px] bg-[#ECFDF3] dark:bg-[#10B981]/10 border border-[#A6F4C5] dark:border-[#10B981]/30 p-6 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#027A48] dark:text-[#34D399] mx-auto mb-3" />
                <h4 className="text-[17px] font-bold text-[#0B0F19] dark:text-[#F8FAFC]">
                  Message Sent!
                </h4>
                <p className="mt-1.5 text-[14px] text-[#475467] dark:text-[#CBD5E1]">
                  Thanks for reaching out. Arun will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-4 inline-flex items-center justify-center px-5 py-2 rounded-full bg-[#0D111C] dark:bg-[#6927FF] text-white text-[13px] font-semibold hover:bg-[#1F273B] dark:hover:bg-[#591EE5] transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[13px] font-semibold text-[#344054] dark:text-[#CBD5E1] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name or company"
                    className="w-full h-[42px] px-3.5 rounded-xl bg-[#FAFAFC] dark:bg-[#141B2D] border border-[#D0D5DD] dark:border-white/15 text-[14px] text-[#0B0F19] dark:text-[#F8FAFC] placeholder:text-[#98A2B3] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#6927FF] focus:ring-2 focus:ring-[#6927FF]/20 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-semibold text-[#344054] dark:text-[#CBD5E1] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full h-[42px] px-3.5 rounded-xl bg-[#FAFAFC] dark:bg-[#141B2D] border border-[#D0D5DD] dark:border-white/15 text-[14px] text-[#0B0F19] dark:text-[#F8FAFC] placeholder:text-[#98A2B3] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#6927FF] focus:ring-2 focus:ring-[#6927FF]/20 transition-all"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-[13px] font-semibold text-[#344054] dark:text-[#CBD5E1] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share role details, interview timeline, or project inquiry..."
                    className="w-full p-3.5 rounded-xl bg-[#FAFAFC] dark:bg-[#141B2D] border border-[#D0D5DD] dark:border-white/15 text-[14px] text-[#0B0F19] dark:text-[#F8FAFC] placeholder:text-[#98A2B3] dark:placeholder:text-[#64748B] focus:outline-none focus:border-[#6927FF] focus:ring-2 focus:ring-[#6927FF]/20 transition-all resize-none"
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

            {/* Direct Email Copy & Social Links */}
            <div className="mt-5 pt-5 border-t border-[#EEF0F4] dark:border-white/[0.08] space-y-3">
              <div className="p-3.5 rounded-[14px] bg-[#FAFAFC] dark:bg-[#141B2D] border border-[#EEF0F4] dark:border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-[9px] bg-[#F3EEFF] dark:bg-[#6927FF]/20 text-[#6927FF] dark:text-[#A78BFA] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span className="text-[13px] font-medium text-[#0B0F19] dark:text-[#F8FAFC] truncate">
                    {CANDIDATE.links.email}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-live="polite"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-white/[0.06] border border-[#D0D5DD] dark:border-white/15 hover:border-[#6927FF] text-[12px] font-semibold text-[#344054] dark:text-[#CBD5E1] hover:text-[#6927FF] dark:hover:text-white active:scale-[0.98] transition-all shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#027A48] dark:text-[#34D399]" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={CANDIDATE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-[40px] rounded-xl border border-[#EEF0F4] dark:border-white/10 hover:border-[#6927FF] bg-[#FAFAFC] dark:bg-white/[0.04] text-[#344054] dark:text-[#CBD5E1] hover:text-[#6927FF] dark:hover:text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                  LinkedIn
                </a>
                <a
                  href={CANDIDATE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-[40px] rounded-xl border border-[#EEF0F4] dark:border-white/10 hover:border-[#6927FF] bg-[#FAFAFC] dark:bg-white/[0.04] text-[#344054] dark:text-[#CBD5E1] hover:text-[#6927FF] dark:hover:text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
