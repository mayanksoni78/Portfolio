'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import type { IconType } from 'react-icons';
import { FaGithub as Github } from 'react-icons/fa';
import {
  SiReact,
  SiTypescript,
  SiPython,
  SiFastapi,
  SiSupabase,
  SiLanggraph,
  SiGooglegemini,
} from 'react-icons/si';
import {
  ExternalLink,
  LayoutDashboard,
  Layers,
  Sparkles,
  Code2,
} from 'lucide-react';
import type { Project } from '@/types';
import { MOTION_EASE } from '@/lib/animations';
import TiltCard from '@/components/ui/TiltCard';

interface TechBadgeConfig {
  icon: IconType | React.ComponentType<{ className?: string }>;
  colorClass: string;
}

const TECH_ICON_MAP: Record<string, TechBadgeConfig> = {
  React: { icon: SiReact, colorClass: 'text-cyan-700 dark:text-[#38BDF8]' },
  TypeScript: { icon: SiTypescript, colorClass: 'text-blue-700 dark:text-blue-400' },
  Python: { icon: SiPython, colorClass: 'text-sky-700 dark:text-sky-400' },
  FastAPI: { icon: SiFastapi, colorClass: 'text-teal-700 dark:text-teal-400' },
  'Supabase PostgreSQL': { icon: SiSupabase, colorClass: 'text-emerald-700 dark:text-emerald-400' },
  pgvector: { icon: Layers, colorClass: 'text-indigo-700 dark:text-indigo-400' },
  LangGraph: { icon: SiLanggraph, colorClass: 'text-emerald-700 dark:text-emerald-400' },
  'Google Gemini': { icon: SiGooglegemini, colorClass: 'text-blue-700 dark:text-[#60A5FA]' },
  RAG: { icon: Sparkles, colorClass: 'text-cyan-700 dark:text-cyan-400' },
};

interface FeaturedProjectCardProps {
  project: Project;
  index: number;
}

export default function FeaturedProjectCard({ project, index }: FeaturedProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.58, ease: MOTION_EASE, delay: Math.min(index * 0.06, 0.24) }}
      className="w-full"
    >
      <TiltCard className="group w-full">
        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8 bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-5 sm:p-7 lg:p-8 transition-all duration-300 hover:bg-[var(--color-card-hover)] hover:border-[var(--color-border-hover)] hover:shadow-[var(--color-shadow-subtle)] relative overflow-hidden">
        {/* Subtle top accent line */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[var(--color-accent)] via-[var(--color-accent-blue)] to-transparent opacity-65"
        />

        {/* Project Preview / Clean Placeholder (same size as standard project cards) */}
        <div className="w-full lg:w-[42%] h-52 sm:h-64 lg:h-[260px] relative rounded-xl overflow-hidden bg-[var(--color-card-secondary)] border border-[var(--color-border-subtle)] flex items-center justify-center shrink-0 p-5 text-center">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              className="object-contain p-3 sm:p-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 select-none">
              <h3 className="text-5xl sm:text-6xl font-bold text-[var(--color-heading)]/15 font-[family-name:var(--font-heading)] tracking-wide">
                {project.title.substring(0, 2).toUpperCase()}
              </h3>
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-accent)] opacity-80">
                {project.subtitle}
              </span>
            </div>
          )}
        </div>

        {/* Project Details */}
        <div className="w-full lg:w-[58%] flex flex-col gap-3.5 text-center lg:text-left">
          <div>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
              <h3 className="text-2xl sm:text-3xl font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] tracking-tight">
                {project.title}
              </h3>
              {project.badgeLabel && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium uppercase tracking-wider bg-[var(--color-accent)]/10 text-[var(--color-accent)] border border-[var(--color-accent)]/25">
                  {project.badgeLabel}
                </span>
              )}
            </div>
            {project.subtitle && (
              <p className="text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] mt-1">
                {project.subtitle}
              </p>
            )}
          </div>

          <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
            {project.description}
          </p>

          {/* Compact Key Feature Highlights */}
          {project.highlights.length > 0 && (
            <ul className="flex flex-col gap-1 text-left text-xs sm:text-[13px] text-[var(--color-text-secondary)] leading-snug">
              {project.highlights.map((item) => {
                const colonIdx = item.indexOf(':');
                const label = colonIdx > 0 ? item.slice(0, colonIdx) : '';
                const rest = colonIdx > 0 ? item.slice(colonIdx + 1) : item;
                return (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                    <span>
                      {label && (
                        <strong className="font-semibold text-[var(--color-heading)]">
                          {label}:
                        </strong>
                      )}
                      {rest}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          {/* Compact Technology Badges */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-1.5">
            {project.techStack.map((tech) => {
              const badgeConfig = TECH_ICON_MAP[tech] ?? {
                icon: Code2,
                colorClass: 'text-[var(--color-accent)]',
              };
              const TechIcon = badgeConfig.icon;
              return (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[var(--color-card-elevated)] border border-[var(--color-border-subtle)] text-[11px] sm:text-xs font-medium text-[var(--color-text-primary)]"
                >
                  <TechIcon className={`w-3 h-3 shrink-0 ${badgeConfig.colorClass}`} />
                  <span>{tech}</span>
                </span>
              );
            })}
          </div>

          {/* Action Links (Rendered only when verified URLs are provided) */}
          {(project.githubUrl || project.liveUrl) && (
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-xs sm:text-sm"
                >
                  <Github size={16} />
                  <span>View Source</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs sm:text-sm"
                >
                  <LayoutDashboard size={16} />
                  <span>Live Demo</span>
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
      </TiltCard>
    </motion.article>
  );
}
