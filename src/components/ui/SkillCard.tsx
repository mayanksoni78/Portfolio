'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MOTION_EASE } from '@/lib/animations';
import type { IconType } from 'react-icons';
import {
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiExpo,
  SiNextdotjs,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiSupabase,
  SiLanggraph,
  SiGit,
  SiGithub,
  SiJsonwebtokens,
  SiRazorpay,
} from 'react-icons/si';
import {
  Database,
  Globe,
  Layers,
  Sparkles,
  SearchCode,
  Waypoints,
  SlidersHorizontal,
  Binary,
  Boxes,
  Server,
  Cpu,
  Network,
  Code2,
} from 'lucide-react';

interface IconConfig {
  icon: IconType | React.ComponentType<{ className?: string }>;
  colorClass: string;
}

const SKILL_ICON_MAP: Record<string, IconConfig> = {
  cpp: { icon: SiCplusplus, colorClass: 'text-blue-700 dark:text-[#60A5FA]' },
  python: { icon: SiPython, colorClass: 'text-sky-700 dark:text-sky-400' },
  javascript: { icon: SiJavascript, colorClass: 'text-amber-600 dark:text-yellow-400' },
  typescript: { icon: SiTypescript, colorClass: 'text-blue-700 dark:text-blue-400' },
  sql: { icon: Database, colorClass: 'text-cyan-700 dark:text-cyan-400' },
  react: { icon: SiReact, colorClass: 'text-cyan-700 dark:text-[#38BDF8]' },
  'react-native': { icon: SiReact, colorClass: 'text-sky-700 dark:text-sky-400' },
  expo: { icon: SiExpo, colorClass: 'text-[var(--color-heading)]' },
  nextjs: { icon: SiNextdotjs, colorClass: 'text-[var(--color-heading)]' },
  html5: { icon: SiHtml5, colorClass: 'text-orange-600 dark:text-orange-400' },
  css3: { icon: SiCss, colorClass: 'text-blue-700 dark:text-blue-400' },
  tailwind: { icon: SiTailwindcss, colorClass: 'text-cyan-700 dark:text-cyan-400' },
  nodejs: { icon: SiNodedotjs, colorClass: 'text-emerald-700 dark:text-emerald-400' },
  express: { icon: SiExpress, colorClass: 'text-[var(--color-heading)]' },
  fastapi: { icon: SiFastapi, colorClass: 'text-teal-700 dark:text-teal-400' },
  'rest-api': { icon: Globe, colorClass: 'text-cyan-700 dark:text-cyan-400' },
  mongodb: { icon: SiMongodb, colorClass: 'text-emerald-700 dark:text-emerald-400' },
  postgresql: { icon: SiPostgresql, colorClass: 'text-blue-700 dark:text-blue-400' },
  mysql: { icon: SiMysql, colorClass: 'text-sky-700 dark:text-sky-400' },
  supabase: { icon: SiSupabase, colorClass: 'text-emerald-700 dark:text-emerald-400' },
  pgvector: { icon: Layers, colorClass: 'text-indigo-700 dark:text-indigo-400' },
  rag: { icon: Sparkles, colorClass: 'text-cyan-700 dark:text-cyan-400' },
  langgraph: { icon: SiLanggraph, colorClass: 'text-emerald-700 dark:text-emerald-400' },
  bm25: { icon: SearchCode, colorClass: 'text-sky-700 dark:text-sky-400' },
  'vector-search': { icon: Waypoints, colorClass: 'text-cyan-700 dark:text-cyan-400' },
  reranking: { icon: SlidersHorizontal, colorClass: 'text-blue-700 dark:text-blue-400' },
  git: { icon: SiGit, colorClass: 'text-orange-600 dark:text-orange-400' },
  github: { icon: SiGithub, colorClass: 'text-[var(--color-heading)]' },
  jwt: { icon: SiJsonwebtokens, colorClass: 'text-pink-700 dark:text-pink-400' },
  razorpay: { icon: SiRazorpay, colorClass: 'text-blue-700 dark:text-blue-400' },
  dsa: { icon: Binary, colorClass: 'text-cyan-700 dark:text-cyan-400' },
  oop: { icon: Boxes, colorClass: 'text-sky-700 dark:text-sky-400' },
  dbms: { icon: Server, colorClass: 'text-blue-700 dark:text-blue-400' },
  os: { icon: Cpu, colorClass: 'text-teal-700 dark:text-teal-400' },
  networks: { icon: Network, colorClass: 'text-cyan-700 dark:text-cyan-400' },
};

interface SkillCardProps {
  name: string;
  iconKey: string;
}

export default function SkillCard({ name, iconKey }: SkillCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const config = SKILL_ICON_MAP[iconKey] ?? {
    icon: Code2,
    colorClass: 'text-[var(--color-accent)]',
  };
  const Icon = config.icon;

  return (
    <motion.div
      whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.03 }}
      transition={{ duration: 0.18, ease: MOTION_EASE }}
      className="group inline-flex items-center gap-2 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-card-secondary)]/85 px-3 py-1.5 transition-colors duration-200 hover:bg-[var(--color-card-elevated)] hover:border-[var(--color-border-hover)] cursor-default max-w-full"
    >
      <Icon className={`w-4 h-4 shrink-0 ${config.colorClass}`} />
      <span className="text-[13px] font-medium text-[var(--color-text-primary)] group-hover:text-[var(--color-heading)] transition-colors duration-200 leading-tight break-words">
        {name}
      </span>
    </motion.div>
  );
}
