'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  ExternalLink,
  FileText,
  Info,
  Layers,
  Monitor,
  Tag,
} from 'lucide-react';
import type { ResearchPublication } from '@/types';
import { MOTION_EASE } from '@/lib/animations';

interface ResearchCardProps {
  publication: ResearchPublication;
}

export default function ResearchCard({ publication }: ResearchCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22, scale: 0.985 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.52, ease: MOTION_EASE }}
      className="w-full"
    >
      <div className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-7 md:p-8 transition-all duration-300 hover:bg-[var(--color-card-hover)] hover:border-[var(--color-border-hover)] hover:shadow-[var(--color-shadow-subtle)]">
        <div className="flex flex-col gap-5 sm:gap-6 text-left">
          {/* Top Row: Document Icon + Category/arXiv ID (left) + Preprint Badge (right) */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-card-elevated)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-accent)] shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-[11px] sm:text-xs font-mono text-[var(--color-text-tertiary)] truncate">
                  {publication.subjectLine}
                </span>
                <span className="text-xs sm:text-sm font-mono font-medium text-[var(--color-heading)]">
                  {`arXiv:${publication.arxivId}`}
                </span>
              </div>
            </div>

            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide bg-[var(--color-card-elevated)] border border-[var(--color-border)] text-[var(--color-accent)] shrink-0">
              {publication.status}
            </span>
          </div>

          {/* Paper Title & Authors */}
          <div className="flex flex-col gap-3">
            <h3 className="text-[clamp(1.15rem,2.1vw,1.5rem)] font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] leading-[1.38] tracking-tight break-words">
              {publication.title}
            </h3>

            <p className="text-sm sm:text-[15px] text-[var(--color-text-secondary)] leading-relaxed">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-text-tertiary)] mr-2">
                Authors:
              </span>
              {publication.authors.map((author, index) => {
                const isHighlighted =
                  publication.highlightAuthor &&
                  author.toLowerCase() === publication.highlightAuthor.toLowerCase();
                return (
                  <React.Fragment key={author}>
                    <span
                      className={
                        isHighlighted
                          ? 'font-semibold text-[var(--color-accent)]'
                          : 'text-[var(--color-text-primary)]'
                      }
                    >
                      {author}
                    </span>
                    {index < publication.authors.length - 1 ? ', ' : '.'}
                  </React.Fragment>
                );
              })}
            </p>
          </div>

          {/* Abstract Section (arXiv Hierarchy) */}
          <div className="flex flex-col gap-2.5 pt-4 border-t border-[var(--color-border-subtle)]">
            <h4 className="text-xs font-mono uppercase tracking-widest text-[var(--color-accent)]">
              Abstract
            </h4>
            <div className="flex flex-col gap-3 text-sm sm:text-[15px] text-[var(--color-text-secondary)] leading-[1.7]">
              {publication.description.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-card-secondary)] border border-[var(--color-border-subtle)] text-xs sm:text-[13px] text-[var(--color-text-secondary)] max-w-full">
              <Calendar className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{`Submitted: ${publication.submissionDate}`}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-card-secondary)] border border-[var(--color-border-subtle)] text-xs sm:text-[13px] text-[var(--color-text-secondary)] max-w-full">
              <Tag className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{`Category: ${publication.category}`}</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-card-secondary)] border border-[var(--color-border-subtle)] text-xs sm:text-[13px] font-mono text-[var(--color-text-secondary)] max-w-full">
              <Layers className="w-3.5 h-3.5 text-[var(--color-accent)] shrink-0" />
              <span>{`Version: ${publication.version}`}</span>
            </span>
          </div>

          {/* Footer: Clarification Note & Action Buttons */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-5 border-t border-[var(--color-border-subtle)]">
            <p className="inline-flex items-start sm:items-center gap-2 text-xs sm:text-[13px] text-[var(--color-text-tertiary)] leading-relaxed">
              <Info className="w-4 h-4 text-[var(--color-accent)] shrink-0 mt-0.5 sm:mt-0" />
              <span>{publication.clarificationNote}</span>
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 shrink-0 w-full lg:w-auto">
              {publication.liveDemoUrl && (
                <a
                  href={publication.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs sm:text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-blue)]"
                >
                  <Monitor className="w-4 h-4 shrink-0" />
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              )}

              <a
                href={publication.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs sm:text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-blue)]"
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Read Paper (PDF)</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>

              <a
                href={publication.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-xs sm:text-sm whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-blue)]"
              >
                <span>View Abstract</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
