'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { personalInfo } from '@/lib/data';
import { MOTION_EASE } from '@/lib/animations';
import { validateAndFormatContactInput } from '@/lib/contact-validation';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validation = validateAndFormatContactInput(formData);
    if (!validation.ok) {
      setStatus('error');
      setErrorMessage(validation.error);
      return;
    }

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error');
      setErrorMessage('Email service is not configured. Please reach out directly via email.');
      return;
    }

    setIsSubmitting(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      const { name, email, subject, formattedBody } = validation.data;

      await emailjs.send(
        serviceId,
        templateId,
        {
          to_name: personalInfo.name,
          to_email: personalInfo.email,
          from_name: name,
          reply_to: email,
          visitor_email: email,
          email,
          subject,
          message: formattedBody,
        },
        publicKey
      );

      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch (error) {
      console.error('Failed to send email:', error);
      setStatus('error');
      setErrorMessage('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const mailtoHref = 'mailto:' + personalInfo.email;

  return (
    <section id="contact" className="section-shell">
      <div className="section-container relative z-10 flex flex-col items-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: MOTION_EASE }}
          className="section-heading-wrap"
        >
          <h2 className="section-heading-text font-normal font-[family-name:var(--font-heading)] gradient-text tracking-[0.03em]">
            Get In Touch
          </h2>
        </motion.div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 items-start gap-8 lg:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="lg:col-span-5 flex flex-col w-full gap-5"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] tracking-tight">
                Contact Information
              </h3>
              <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed mt-2">
                Feel free to reach out to me for any questions or opportunities! I&apos;m currently looking for internships and new projects.
              </p>
            </div>

            <div className="flex flex-col gap-3.5">
              <a
                href={mailtoHref}
                className="group flex items-center gap-3.5 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] p-4 hover:bg-[var(--color-card-hover)] hover:border-[var(--color-border-hover)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-lg bg-[var(--color-card-elevated)] border border-[var(--color-border)] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <Mail size={18} className="text-[var(--color-accent)]" />
                </div>
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="text-[11px] text-[var(--color-text-tertiary)] font-mono uppercase tracking-wider">
                    Email
                  </span>
                  <span className="text-[var(--color-heading)] text-sm sm:text-base font-medium group-hover:text-[var(--color-accent)] transition-colors truncate">
                    {personalInfo.email}
                  </span>
                </div>
              </a>

              <div className="group flex items-center gap-3.5 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] p-4 hover:border-[var(--color-border-hover)] transition-colors duration-200 cursor-default">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-card-elevated)] border border-[var(--color-border)] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <Phone size={18} className="text-[var(--color-accent)]" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] text-[var(--color-text-tertiary)] font-mono uppercase tracking-wider">
                    Phone
                  </span>
                  <span className="text-[var(--color-heading)] text-sm sm:text-base font-medium">
                    {personalInfo.phone}
                  </span>
                </div>
              </div>

              <div className="group flex items-center gap-3.5 rounded-xl bg-[var(--color-card)] border border-[var(--color-border)] p-4 hover:border-[var(--color-border-hover)] transition-colors duration-200 cursor-default">
                <div className="w-10 h-10 rounded-lg bg-[var(--color-card-elevated)] border border-[var(--color-border)] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <MapPin size={18} className="text-[var(--color-accent)]" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[11px] text-[var(--color-text-tertiary)] font-mono uppercase tracking-wider">
                    Location
                  </span>
                  <span className="text-[var(--color-heading)] text-sm sm:text-base font-medium">
                    {personalInfo.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE }}
            className="lg:col-span-7 w-full"
          >
            <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-5 sm:p-7 transition-all duration-300 hover:border-[var(--color-border-light)] hover:shadow-[var(--color-shadow-subtle)]">
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-secondary)]">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your name"
                      className="w-full bg-[var(--color-card-secondary)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-sm sm:text-base text-[var(--color-heading)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] focus:outline-none transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-secondary)]">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="Enter your email"
                      className="w-full bg-[var(--color-card-secondary)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-sm sm:text-base text-[var(--color-heading)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] focus:outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-secondary)]">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Hello, I'd like to talk about..."
                    rows={4}
                    className="w-full bg-[var(--color-card-secondary)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-sm sm:text-base text-[var(--color-heading)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-accent-blue)] focus:ring-1 focus:ring-[var(--color-accent-blue)] focus:outline-none transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full text-sm sm:text-base disabled:opacity-70 disabled:cursor-not-allowed mt-1"
                >
                  {isSubmitting ? (
                    <Loader2 className="animate-spin" size={18} />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>

                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.p
                      key="success"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: MOTION_EASE }}
                      className="text-emerald-400 text-sm text-center font-medium"
                    >
                      Message sent successfully! I&apos;ll get back to you soon.
                    </motion.p>
                  )}

                  {status === 'error' && (
                    <motion.p
                      key="error"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: MOTION_EASE }}
                      className="text-red-400 text-sm text-center font-medium"
                    >
                      {errorMessage || 'Failed to send message. Please try again later.'}
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
