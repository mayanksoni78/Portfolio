'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { education, leadership } from '@/lib/data';
import { MOTION_EASE } from '@/lib/animations';
import { GraduationCap, Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="section-shell bg-gradient-to-b from-transparent via-[var(--color-bg-alt)]/18 to-transparent"
    >
      <div className="section-container relative z-10 flex flex-col items-center">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: MOTION_EASE }}
          className="section-heading-wrap"
        >
          <h2 className="section-heading-text font-normal font-[family-name:var(--font-heading)] gradient-text tracking-[0.03em]">
            Education &amp; Experience
          </h2>
        </motion.div>

        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          {/* ─── Column 1: Education ─── */}
          <div className="flex flex-col w-full gap-5">
            <div className="flex items-center justify-center lg:justify-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[var(--color-card-elevated)] border border-[var(--color-border)] flex items-center justify-center">
                <GraduationCap className="text-[var(--color-accent)]" size={22} strokeWidth={1.6} />
              </div>
              <h3 className="text-2xl font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] tracking-tight">
                Education
              </h3>
            </div>

            <div className="w-full flex flex-col gap-5">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.48, delay: index * 0.06, ease: MOTION_EASE }}
                  className="group w-full"
                >
                  <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-5 sm:p-6 transition-all duration-300 hover:bg-[var(--color-card-hover)] hover:border-[var(--color-border-hover)] hover:shadow-[var(--color-shadow-subtle)] flex flex-col gap-4 text-left">
                    <div className="flex items-center justify-between gap-3 w-full">
                      <div className="w-9 h-9 rounded-lg bg-[var(--color-card-secondary)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] text-xs font-bold">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--color-card-elevated)] border border-[var(--color-border)] text-xs text-[var(--color-accent)] font-medium">
                        <Calendar size={13} />
                        {item.duration}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-lg sm:text-xl font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] leading-snug">
                        {item.institution}
                      </h4>
                      <p className="text-sm sm:text-base text-[var(--color-text-secondary)] font-medium mt-1">
                        {item.degree}
                      </p>
                    </div>

                    {item.description && (
                      <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ─── Column 2: Leadership ─── */}
          <div className="flex flex-col w-full gap-5">
            <div className="flex items-center justify-center lg:justify-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[var(--color-card-elevated)] border border-[var(--color-border)] flex items-center justify-center">
                <Briefcase className="text-[var(--color-accent)]" size={22} strokeWidth={1.6} />
              </div>
              <h3 className="text-2xl font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] tracking-tight">
                Leadership
              </h3>
            </div>

            <div className="w-full flex flex-col gap-5">
              {leadership.map((item, index) => (
                <motion.div
                  key={index}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.48, ease: MOTION_EASE, delay: index * 0.07 }}
                  className="group w-full"
                >
                  <div className="rounded-2xl bg-[var(--color-card)] border border-[var(--color-border)] p-5 sm:p-6 transition-all duration-300 hover:bg-[var(--color-card-hover)] hover:border-[var(--color-border-hover)] hover:shadow-[var(--color-shadow-subtle)] flex flex-col gap-4 text-left">
                    <div className="flex items-center justify-between gap-3 w-full">
                      <div className="w-9 h-9 rounded-lg bg-[var(--color-card-secondary)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] text-xs font-bold">
                        {String(index + 1).padStart(2, '0')}
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--color-card-elevated)] border border-[var(--color-border)] text-xs text-[var(--color-accent)] font-medium">
                        <Calendar size={13} />
                        {item.duration}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-lg sm:text-xl font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] leading-snug">
                        {item.role}
                      </h4>
                      <p className="text-sm sm:text-base text-[var(--color-text-secondary)] font-medium mt-1">
                        {item.organization}
                      </p>
                    </div>

                    <ul className="flex flex-col gap-2.5 text-left">
                      {item.points.map((point, idx) => (
                        <li
                          key={idx}
                          className="text-sm text-[var(--color-text-secondary)] flex items-start gap-2.5 leading-relaxed"
                        >
                          <span className="text-[var(--color-accent)] mt-0.5 shrink-0">▸</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
