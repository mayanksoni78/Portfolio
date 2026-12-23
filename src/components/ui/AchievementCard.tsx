'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/lib/animations';
import { FaTrophy } from 'react-icons/fa';
import { Award, Code2, ExternalLink, FileImage, X } from 'lucide-react';
import type { Achievement } from '@/types';

interface AchievementCardProps {
  achievement: Achievement;
}

export default function AchievementCard({ achievement }: AchievementCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const isTrophy = achievement.iconType === 'trophy';
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const handleOpenCertificate = () => {
    setImageError(false);
    setIsModalOpen(true);
  };

  return (
    <>
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.12 }}
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.48, ease: MOTION_EASE }}
        className="h-full"
      >
        <div
          className={`h-full p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:shadow-[var(--color-shadow-subtle)] flex flex-col justify-between gap-4 ${
            achievement.highlight
              ? 'bg-[var(--color-card-secondary)] border-[var(--color-border-light)] hover:bg-[var(--color-card-hover)] hover:border-[var(--color-border-hover)]'
              : 'bg-[var(--color-card)] border-[var(--color-border)] hover:bg-[var(--color-card-hover)] hover:border-[var(--color-border-hover)]'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div
              className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${
                isTrophy
                  ? 'bg-amber-500/10 border-amber-400/25 text-amber-400'
                  : 'bg-[var(--color-card-elevated)] border-[var(--color-border)] text-[var(--color-accent)]'
              }`}
            >
              {isTrophy ? <FaTrophy className="w-5 h-5" /> : <Code2 className="w-5 h-5" />}
            </div>

            <div className="flex items-center gap-2 flex-wrap justify-end">
              {achievement.badge && (
                <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--color-card-elevated)] border border-[var(--color-border)] text-[var(--color-accent)]">
                  {achievement.badge}
                </span>
              )}
              {achievement.year && (
                <span className="px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-heading)]">
                  {achievement.year}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2 text-left">
            {achievement.stat && (
              <div className="text-3xl sm:text-4xl font-bold text-[var(--color-heading)] tracking-tight">
                {achievement.stat}
              </div>
            )}
            <h3 className="text-xl sm:text-2xl font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] tracking-wide leading-snug">
              {achievement.title}
            </h3>
            <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
              {achievement.description}
            </p>
          </div>

          {achievement.certificateUrl && (
            <div className="pt-2 border-t border-[var(--color-border-subtle)] flex items-center justify-start">
              <button
                type="button"
                onClick={handleOpenCertificate}
                className="btn-secondary text-xs sm:text-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-blue)]"
              >
                <Award className="w-4 h-4 text-[var(--color-accent)] shrink-0" />
                <span>View Certificate</span>
              </button>
            </div>
          )}
        </div>
      </motion.div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {isModalOpen && achievement.certificateUrl && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={prefersReducedMotion ? undefined : { opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label={`${achievement.title} Certificate`}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
              animate={prefersReducedMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-[var(--color-border-light)] bg-[var(--color-card)] overflow-hidden shadow-xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[var(--color-border-subtle)] bg-[var(--color-card-secondary)]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Award className="w-5 h-5 text-[var(--color-accent)] shrink-0" />
                  <h4 className="text-base sm:text-lg font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] truncate">
                    {achievement.title} — Certificate
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Close certificate preview"
                  className="p-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-card)] text-[var(--color-text-secondary)] hover:text-[var(--color-heading)] hover:border-[var(--color-border-hover)] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 sm:p-6 flex flex-col items-center gap-4">
                {!imageError ? (
                  <div className="w-full rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-primary)] flex items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={achievement.certificateUrl}
                      alt={`${achievement.title} certificate`}
                      onError={() => setImageError(true)}
                      className="w-full max-h-[70vh] object-contain"
                    />
                  </div>
                ) : (
                  <div className="w-full rounded-xl border border-dashed border-[var(--color-border-light)] bg-[var(--color-card-secondary)] px-6 py-12 flex flex-col items-center justify-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-[var(--color-card-elevated)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-accent)]">
                      <FileImage className="w-6 h-6" />
                    </div>
                    <p className="text-sm sm:text-base font-medium text-[var(--color-heading)]">
                      Certificate image will appear here once added
                    </p>
                    <p className="text-xs font-mono text-[var(--color-text-secondary)] break-all">
                      {`public${achievement.certificateUrl}`}
                    </p>
                  </div>
                )}

                <div className="w-full flex items-center justify-end gap-3">
                  {!imageError && (
                    <a
                      href={achievement.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-xs sm:text-sm"
                    >
                      <span>Open Image</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="btn-primary text-xs sm:text-sm cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
