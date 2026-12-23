'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/lib/animations';
import { researchPublications } from '@/lib/data';
import ResearchCard from '@/components/ui/ResearchCard';

export default function Research() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="research"
      className="section-shell bg-gradient-to-b from-transparent via-[var(--color-bg-secondary)]/18 to-transparent"
    >
      <div className="section-container relative z-10 flex flex-col items-center">
        {/* Centered Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: MOTION_EASE }}
          className="section-heading-wrap"
        >
          <h2 className="section-heading-text font-normal font-[family-name:var(--font-heading)] gradient-text tracking-[0.03em]">
            Research &amp; Publications
          </h2>
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.12, ease: MOTION_EASE }}
            className="mt-3 mx-auto w-14 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-60 origin-center"
          />
        </motion.div>

        {/* Centered Academic Publication Card (~960px max width) */}
        <div className="w-full max-w-[960px] mx-auto flex flex-col items-center gap-6">
          {researchPublications.map((publication) => (
            <ResearchCard key={publication.id} publication={publication} />
          ))}
        </div>
      </div>
    </section>
  );
}
