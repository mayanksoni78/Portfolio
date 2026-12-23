'use client';

import React, { useCallback, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/lib/animations';
import { formatApproxMilestone } from '@/lib/format';
import {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  Cpu,
  type LucideIcon,
} from 'lucide-react';
import {
  achievements,
  skillCategories,
} from '@/lib/data';
import AchievementCard from '@/components/ui/AchievementCard';
import LeetCodeStatCard from '@/components/ui/LeetCodeStatCard';
import CodeforcesStatCard from '@/components/ui/CodeforcesStatCard';
import CodeChefStatCard from '@/components/ui/CodeChefStatCard';
import GeeksforGeeksStatCard from '@/components/ui/GeeksforGeeksStatCard';
import SkillCard from '@/components/ui/SkillCard';

const CATEGORY_META: Record<string, { icon: LucideIcon; layoutClass: string }> = {
  languages: {
    icon: Code2,
    layoutClass: 'md:col-span-1 lg:col-span-3 lg:order-1',
  },
  frontend: {
    icon: Layout,
    layoutClass: 'md:col-span-1 lg:col-span-3 lg:order-2',
  },
  backend: {
    icon: Server,
    layoutClass: 'md:col-span-1 lg:col-span-2 lg:order-3',
  },
  databases: {
    icon: Database,
    layoutClass: 'md:col-span-1 lg:col-span-2 lg:order-4',
  },
  'ai-ml': {
    icon: BrainCircuit,
    layoutClass: 'md:col-span-1 lg:col-span-3 lg:order-6',
  },
  tools: {
    icon: Wrench,
    layoutClass: 'md:col-span-1 lg:col-span-2 lg:order-5',
  },
  'core-cs': {
    icon: Cpu,
    layoutClass: 'md:col-span-2 lg:col-span-3 lg:order-7',
  },
};

export default function About() {
  const prefersReducedMotion = useReducedMotion();
  const [solvedCounts, setSolvedCounts] = useState({
    leetcode: 636,
    codeforces: 198,
    codechef: 103,
    geeksforgeeks: 281,
  });

  const handleLeetCodeSolved = useCallback((count: number) => {
    setSolvedCounts((prev) => (prev.leetcode === count ? prev : { ...prev, leetcode: count }));
  }, []);

  const handleCodeforcesSolved = useCallback((count: number) => {
    setSolvedCounts((prev) => (prev.codeforces === count ? prev : { ...prev, codeforces: count }));
  }, []);

  const handleCodeChefSolved = useCallback((count: number) => {
    setSolvedCounts((prev) => (prev.codechef === count ? prev : { ...prev, codechef: count }));
  }, []);

  const handleGfgSolved = useCallback((count: number) => {
    setSolvedCounts((prev) =>
      prev.geeksforgeeks === count ? prev : { ...prev, geeksforgeeks: count }
    );
  }, []);

  const computedAchievements = useMemo(() => {
    const totalSolved =
      solvedCounts.leetcode +
      solvedCounts.codeforces +
      solvedCounts.codechef +
      solvedCounts.geeksforgeeks;
    const milestone = formatApproxMilestone(totalSolved);

    return achievements.map((item) =>
      item.id === 'overall-dsa'
        ? {
            ...item,
            stat: milestone,
            description: `Solved ${milestone} DSA problems across LeetCode, CodeChef, Codeforces, and GeeksforGeeks, demonstrating strong algorithmic and problem-solving skills.`,
          }
        : item
    );
  }, [solvedCounts]);

  return (
    <section
      id="about"
      className="section-shell bg-gradient-to-b from-transparent via-[var(--color-bg-secondary)]/18 to-transparent"
    >
      <div className="section-container relative z-10 flex flex-col items-center gap-12 sm:gap-14">
        {/* Heading + Bio */}
        <div className="w-full flex flex-col items-center">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="section-heading-wrap"
          >
            <h2 className="section-heading-text font-normal font-[family-name:var(--font-heading)] gradient-text tracking-[0.03em]">
              About Me
            </h2>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.985 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: 0.06, duration: 0.55, ease: MOTION_EASE }}
            className="w-full max-w-4xl mx-auto rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)]/90 px-5 py-6 sm:px-8 sm:py-7 flex flex-col gap-4 text-[var(--color-text-secondary)] text-left sm:text-center text-[15px] sm:text-base md:text-[17px] leading-[1.75] transition-colors duration-200 hover:border-[var(--color-border-hover)]"
          >
            <p>
              I am a <span className="text-[var(--color-accent)] font-medium">Full Stack Developer</span> and Computer Science undergraduate at <span className="text-[var(--color-heading)] font-medium">IIIT Vadodara</span>, passionate about building high-performance web applications and intelligent AI-powered solutions. With a strong foundation in <span className="text-[var(--color-heading)] font-medium">Data Structures &amp; Algorithms</span>, <span className="text-[var(--color-accent)] font-medium">competitive programming</span>, and modern <span className="text-[var(--color-accent)] font-medium">MERN stack</span> development, I enjoy transforming complex problems into scalable, efficient, and user-centric software.
            </p>
            <p>
              Beyond web development, I am exploring <span className="text-[var(--color-accent)] font-medium">Artificial Intelligence</span>, <span className="text-[var(--color-accent)] font-medium">Generative AI</span>, and <span className="text-[var(--color-accent)] font-medium">Retrieval-Augmented Generation (RAG)</span>, with a keen interest in integrating intelligent systems into real-world applications. I believe in combining strong engineering fundamentals with emerging technologies to build products that are not just functional but genuinely impactful.
            </p>
            <p className="text-[var(--color-text-secondary)]/90">
              I am constantly learning, experimenting with new technologies, and looking for opportunities to collaborate, innovate, and build solutions that make a difference.
            </p>
          </motion.div>
        </div>

        {/* ─── Achievements ─── */}
        <div className="w-full flex flex-col gap-5 sm:gap-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="flex flex-col items-center text-center gap-2"
          >
            <h3 className="text-xl sm:text-2xl font-normal font-[family-name:var(--font-heading)] tracking-[0.03em] text-[var(--color-heading)]">
              Achievements
            </h3>
            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1, ease: MOTION_EASE }}
              className="w-12 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-65 origin-center"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {computedAchievements.map((achievement) => (
              <AchievementCard key={achievement.id} achievement={achievement} />
            ))}
          </div>
        </div>

        {/* ─── Competitive Programming ─── */}
        <div className="w-full flex flex-col gap-5 sm:gap-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="flex flex-col items-center text-center gap-2"
          >
            <h3 className="text-xl sm:text-2xl font-normal font-[family-name:var(--font-heading)] tracking-[0.03em] text-[var(--color-heading)]">
              Competitive Programming
            </h3>
            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1, ease: MOTION_EASE }}
              className="w-12 h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-65 origin-center"
            />
          </motion.div>

          <LeetCodeStatCard onSolvedChange={handleLeetCodeSolved} />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            <CodeforcesStatCard onSolvedChange={handleCodeforcesSolved} />
            <CodeChefStatCard onSolvedChange={handleCodeChefSolved} />
            <GeeksforGeeksStatCard onSolvedChange={handleGfgSolved} />
          </div>
        </div>

        {/* ─── My Skills (Balanced 2-3-2 Categorized Grid) ─── */}
        <div className="w-full flex flex-col gap-6 sm:gap-7">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="flex flex-col items-center text-center"
          >
            <h2 className="text-3xl sm:text-4xl font-normal font-[family-name:var(--font-heading)] tracking-[0.03em] leading-tight">
              <span className="gradient-text">My Skills</span>
            </h2>
            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={prefersReducedMotion ? undefined : { scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.12, ease: MOTION_EASE }}
              className="mt-3 w-16 h-[2px] rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent-blue)] opacity-80 origin-center"
            />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 sm:gap-5 items-stretch">
            {skillCategories.map((category, idx) => {
              const meta = CATEGORY_META[category.id] ?? {
                icon: Code2,
                layoutClass: 'md:col-span-1 lg:col-span-3',
              };
              const CategoryIcon = meta.icon;

              return (
                <motion.div
                  key={category.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.05, 0.25),
                    ease: MOTION_EASE,
                  }}
                  className={`${meta.layoutClass} rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-5 sm:p-6 transition-colors duration-200 hover:border-[var(--color-border-hover)] hover:bg-[var(--color-card-hover)]/50 hover:shadow-[var(--color-shadow-subtle)] flex flex-col gap-4`}
                >
                  <div className="flex items-center gap-3 pb-3 border-b border-[var(--color-border-subtle)]">
                    <span className="w-8 h-8 rounded-lg bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/20 flex items-center justify-center text-[var(--color-accent)] shrink-0">
                      <CategoryIcon className="w-4 h-4" />
                    </span>
                    <h3 className="text-[13px] sm:text-sm font-bold uppercase tracking-[0.06em] text-[var(--color-heading)]">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {category.skills.map((skill) => (
                      <SkillCard
                        key={`${category.id}-${skill.name}`}
                        name={skill.name}
                        iconKey={skill.iconKey}
                      />
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
