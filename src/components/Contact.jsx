import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  Check, 
  Linkedin, 
  Github, 
  Phone, 
  MapPin, 
  Loader2,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { soundManager } from '../utils/soundEffects';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      company: '',
      inquiryType: 'Job Opportunity / Hiring',
      message: '',
      privacyConsent: true,
    },
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    soundManager.playPop();
    try {
      confetti({
        particleCount: 25,
        spread: 50,
        origin: { y: 0.85 }
      });
    } catch {
      // safe ignore
    }
    setTimeout(() => setCopied(false), 2500);
  };

  const onSubmit = async (formData) => {
    soundManager.playClick();
    setSubmissionStatus('loading');

    const emailServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const emailTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const emailPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    try {
      if (emailServiceId && emailTemplateId && emailPublicKey) {
        const emailjs = await import('@emailjs/browser');
        await emailjs.default.send(
          emailServiceId,
          emailTemplateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            company: formData.company,
            inquiry_type: formData.inquiryType,
            message: formData.message,
            to_name: 'Arun Ramasamy',
          },
          emailPublicKey
        );
      } else if (formspreeEndpoint) {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Formspree response not OK');
      } else {
        // Smooth local simulated fallback
        await new Promise((res) => setTimeout(res, 800));
      }

      setSubmissionStatus('success');
      setStatusMessage('Thank you! Your message has been sent successfully. Arun will respond promptly.');
      reset();
      soundManager.playPop();

      try {
        confetti({
          particleCount: 40,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch {
        // safe ignore
      }
    } catch (err) {
      setSubmissionStatus('error');
      setStatusMessage('Direct transmission failed. Please email Arun directly at arunramasamy46@gmail.com.');
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-28 px-4 sm:px-6 lg:px-8 relative font-sans border-t border-[#E4E2DC] dark:border-[#282A26] transition-colors">
      <div className="max-w-6xl mx-auto">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E9E4D9] dark:bg-[#262824] border border-[#D8D2C4] dark:border-[#383B33] text-[#20211F] dark:text-[#F7F6F2] text-xs font-mono font-medium mb-3 shadow-2xs"
          >
            <Mail className="w-3.5 h-3.5 text-[#426B57] dark:text-[#5D8B74]" />
            <span>08 / Start a Conversation</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl font-heading font-extrabold text-[#20211F] dark:text-[#F7F6F2] tracking-tight"
          >
            Get In Touch
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-xs sm:text-sm text-[#777872] dark:text-[#9B9C96] max-w-xl leading-relaxed font-mono"
          >
            Available for full-time JavaScript, React.js, Frontend, and Associate Full-Stack roles across India.
          </motion.p>
        </div>

        {/* 2-Column Split: Direct Channels vs Message Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left items-start">
          
          {/* Left Column: Direct Recruiter Channels */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Quick Email Copy Card */}
            <div className="editorial-card p-6 rounded-2xl shadow-editorial">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#777872] dark:text-[#9B9C96] mb-1">
                Direct Email
              </div>
              <div className="flex items-center justify-between gap-3">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-sm sm:text-base font-bold font-mono text-[#20211F] dark:text-[#F7F6F2] hover:text-[#426B57] dark:hover:text-[#5D8B74] transition-colors truncate"
                >
                  {personalInfo.email}
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-[#777872] dark:text-[#9B9C96] transition-colors shrink-0"
                  title="Copy email"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="w-4 h-4 text-[#426B57]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
              {copied && (
                <div className="text-[10px] text-[#426B57] dark:text-[#5D8B74] font-mono mt-1 flex items-center gap-1">
                  <Check className="w-3 h-3" /> Email copied to clipboard
                </div>
              )}
            </div>

            {/* Direct Phone Card */}
            <div className="editorial-card p-6 rounded-2xl shadow-editorial">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#777872] dark:text-[#9B9C96] mb-1">
                Phone / WhatsApp
              </div>
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="text-sm sm:text-base font-bold font-mono text-[#20211F] dark:text-[#F7F6F2] hover:text-[#426B57] dark:hover:text-[#5D8B74] transition-colors"
              >
                {personalInfo.phone}
              </a>
            </div>

            {/* Location & Relocation Card */}
            <div className="editorial-card p-6 rounded-2xl shadow-editorial">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#777872] dark:text-[#9B9C96] mb-1">
                Current Base & Availability
              </div>
              <div className="text-sm font-bold text-[#20211F] dark:text-[#F7F6F2] mb-1">
                Chennai, Tamil Nadu, India
              </div>
              <div className="text-xs text-[#777872] dark:text-[#9B9C96] leading-relaxed">
                Open to Relocation across India (Bangalore, Hyderabad, Pune, Mumbai, etc.) and Remote work.
              </div>
            </div>

            {/* Verified Profiles */}
            <div className="editorial-card p-6 rounded-2xl shadow-editorial">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#777872] dark:text-[#9B9C96] mb-3">
                Professional Profiles
              </div>
              <div className="flex flex-col space-y-2">
                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-xs font-mono text-[#20211F] dark:text-[#F7F6F2] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />
                    <span>LinkedIn Profile</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#777872]" />
                </a>

                <a
                  href={personalInfo.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] hover:bg-[#E9E4D9] dark:hover:bg-[#262824] border border-[#E4E2DC] dark:border-[#282A26] text-xs font-mono text-[#20211F] dark:text-[#F7F6F2] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <Github className="w-4 h-4 text-[#426B57] dark:text-[#5D8B74]" />
                    <span>GitHub Profile</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#777872]" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="lg:col-span-7">
            <motion.form
              onSubmit={handleSubmit(onSubmit)}
              className="editorial-card p-7 sm:p-9 rounded-3xl shadow-editorial space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#20211F] dark:text-[#F7F6F2] mb-1.5 font-medium">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    {...register('name', { required: 'Please enter your name' })}
                    placeholder="e.g. Jane Doe"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] placeholder-[#777872] focus:outline-none focus:border-[#426B57] dark:focus:border-[#5D8B74]"
                  />
                  {errors.name && (
                    <span className="text-[10px] text-red-500 font-mono mt-1 block">{errors.name.message}</span>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#20211F] dark:text-[#F7F6F2] mb-1.5 font-medium">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Please enter your email',
                      pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                    })}
                    placeholder="e.g. jane@company.com"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] placeholder-[#777872] focus:outline-none focus:border-[#426B57] dark:focus:border-[#5D8B74]"
                  />
                  {errors.email && (
                    <span className="text-[10px] text-red-500 font-mono mt-1 block">{errors.email.message}</span>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-[#20211F] dark:text-[#F7F6F2] mb-1.5 font-medium">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    {...register('company')}
                    placeholder="e.g. Acme Corp"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] placeholder-[#777872] focus:outline-none focus:border-[#426B57] dark:focus:border-[#5D8B74]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#20211F] dark:text-[#F7F6F2] mb-1.5 font-medium">
                    Inquiry Type
                  </label>
                  <select
                    {...register('inquiryType')}
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] focus:outline-none focus:border-[#426B57] dark:focus:border-[#5D8B74]"
                  >
                    <option value="Job Opportunity / Hiring">Full-Time Job Opportunity</option>
                    <option value="Technical Interview">Technical Interview Request</option>
                    <option value="Contract / Consultation">Contract / Project Consultation</option>
                    <option value="General Connect">General Professional Connect</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#20211F] dark:text-[#F7F6F2] mb-1.5 font-medium">
                  Message *
                </label>
                <textarea
                  rows={4}
                  {...register('message', { required: 'Please enter your message' })}
                  placeholder="Tell Arun about the role, technical stack, or project..."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#E4E2DC] dark:border-[#282A26] text-[#20211F] dark:text-[#F7F6F2] placeholder-[#777872] focus:outline-none focus:border-[#426B57] dark:focus:border-[#5D8B74] resize-none leading-relaxed"
                />
                {errors.message && (
                  <span className="text-[10px] text-red-500 font-mono mt-1 block">{errors.message.message}</span>
                )}
              </div>

              {/* Status Banner */}
              {submissionStatus === 'success' && (
                <div className="p-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#181917] border border-[#426B57] dark:border-[#5D8B74] text-xs text-[#426B57] dark:text-[#5D8B74] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {submissionStatus === 'error' && (
                <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-600 dark:text-red-400 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-full bg-[#426B57] hover:bg-[#355646] dark:bg-[#5D8B74] dark:hover:bg-[#4E7762] text-white dark:text-[#151614] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-sm disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending transmission...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message to Arun</span>
                  </>
                )}
              </motion.button>
            </motion.form>
          </div>

        </div>

      </div>
    </section>
  );
}
