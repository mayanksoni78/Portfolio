'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { projects } from '@/lib/data';
import { MOTION_EASE } from '@/lib/animations';
import Image from 'next/image';
import { ChevronDown, ChevronUp, ExternalLink, LayoutDashboard } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';
import FeaturedProjectCard from '@/components/ui/FeaturedProjectCard';
import TiltCard from '@/components/ui/TiltCard';

const HIDDEN_PROJECT_IDS = new Set(['learnflex', 'air-canvas']);

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [showMoreProjects, setShowMoreProjects] = useState(false);

  const primaryProjects = projects.filter((project) => !HIDDEN_PROJECT_IDS.has(project.id));
  const hiddenProjects = projects.filter((project) => HIDDEN_PROJECT_IDS.has(project.id));
  const visibleProjects = showMoreProjects ? [...primaryProjects, ...hiddenProjects] : primaryProjects;

  return (
    <section id="projects" className="section-shell">
      <div className="section-container relative z-10 flex flex-col items-center">
        {/* Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: MOTION_EASE }}
          className="section-heading-wrap"
        >
          <h2 className="section-heading-text font-normal font-[family-name:var(--font-heading)] gradient-text tracking-[0.03em]">
            Projects
          </h2>
        </motion.div>

        <div className="flex flex-col w-full gap-6 sm:gap-8">
          <AnimatePresence initial={false}>
            {visibleProjects.map((project, index) =>
              project.featured ? (
                <FeaturedProjectCard key={project.id} project={project} index={index} />
              ) : (
                <motion.div
                  key={project.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  animate={
                    prefersReducedMotion || !HIDDEN_PROJECT_IDS.has(project.id)
                      ? undefined
                      : { opacity: 1, y: 0, scale: 1 }
                  }
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12, scale: 0.985 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.48,
                    ease: MOTION_EASE,
                    delay: Math.min(index * 0.05, 0.2),
                  }}
                  className="w-full"
                >
                  <TiltCard className="group w-full">
                    <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8 bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-5 sm:p-7 lg:p-8 transition-all duration-300 hover:bg-[var(--color-card-hover)] hover:border-[var(--color-border-hover)] hover:shadow-[var(--color-shadow-subtle)] relative overflow-hidden">
                      {/* Project Image Wrapper */}
                      <div className="w-full lg:w-[42%] h-52 sm:h-64 lg:h-[260px] relative rounded-xl overflow-hidden bg-[var(--color-card-secondary)] border border-[var(--color-border-subtle)] flex items-center justify-center shrink-0">
                        {project.image ? (
                          <Image
                            src={project.image}
                            alt={`${project.title} screenshot`}
                            fill
                            className="object-contain p-3 sm:p-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                          />
                        ) : (
                          <h3 className="text-6xl font-bold text-[var(--color-bg-primary)] opacity-50 font-[family-name:var(--font-heading)] select-none">
                            {project.title.substring(0, 2).toUpperCase()}
                          </h3>
                        )}
                      </div>

                      {/* Project Details */}
                      <div className="w-full lg:w-[58%] flex flex-col gap-4 text-center lg:text-left">
                        <div>
                          <h3 className="text-2xl sm:text-3xl font-medium font-[family-name:var(--font-heading)] text-[var(--color-heading)] tracking-tight">
                            {project.title}
                          </h3>
                          {project.subtitle && (
                            <p className="text-xs font-mono uppercase tracking-wider text-[var(--color-accent)] mt-1">
                              {project.subtitle}
                            </p>
                          )}
                        </div>

                        <p className="text-sm sm:text-base text-[var(--color-text-secondary)] leading-relaxed">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-lg bg-[var(--color-card-elevated)] border border-[var(--color-border-subtle)] text-xs sm:text-sm text-[var(--color-accent)] font-medium transition-colors duration-200 hover:border-[var(--color-border-hover)]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Action Links */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-secondary text-xs sm:text-sm"
                            >
                              <Github size={16} />
                              <span>Source Code</span>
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
                              <span>Live Project</span>
                              <ExternalLink size={14} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>

        {/* Toggle More Projects */}
        {hiddenProjects.length > 0 && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: MOTION_EASE }}
            className="mt-8 sm:mt-10 flex justify-center"
          >
            <motion.button
              type="button"
              onClick={() => setShowMoreProjects((prev) => !prev)}
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              aria-expanded={showMoreProjects}
              className="btn-secondary text-sm sm:text-base min-w-[190px] cursor-pointer"
            >
              <span>{showMoreProjects ? 'Show Less' : 'More Projects'}</span>
              {showMoreProjects ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
