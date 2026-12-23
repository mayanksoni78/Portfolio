'use client';

import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { staggerContainer, heroItemVariants, MOTION_EASE } from '@/lib/animations';
import { personalInfo, socialLinks } from '@/lib/data';
import { Briefcase, ChevronDown, Mail, FileText } from 'lucide-react';

import {
  FaGithub as Github,
  FaLinkedin as Linkedin,
  FaInstagram as Instagram,
} from 'react-icons/fa';

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const blobYSlow = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const blobYFast = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  const renderIcon = (name: string) => {
    const key = name.toLowerCase();

    if (key.includes('github')) {
      return <Github size={22} className="text-[var(--color-text-primary)]" />;
    }
    if (key.includes('linkedin')) {
      return <Linkedin size={22} className="text-[#0077b5]" />;
    }
    if (key.includes('twitter') || key.includes('x')) {
      return <span className="text-[var(--color-text-primary)] text-lg font-bold">𝕏</span>;
    }
    if (key.includes('email') || key.includes('mail')) {
      return <Mail size={22} className="text-[#EA4335]" />;
    }
    if (key.includes('instagram')) {
      return <Instagram size={22} className="text-[#E1306C]" />;
    }
    return null;
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full pt-28 sm:pt-32 pb-12 sm:pb-16 overflow-x-clip"
    >
      {/* Subtle Outer Framing Glow with Scroll Parallax */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          style={prefersReducedMotion ? undefined : { y: blobYSlow }}
          className="absolute top-[12%] -left-24 w-80 h-80 bg-[var(--color-accent-secondary)]/[0.08] rounded-full blur-[120px]"
        />
        <motion.div
          style={prefersReducedMotion ? undefined : { y: blobYFast }}
          className="absolute top-[42%] -right-20 w-80 h-80 bg-[var(--color-glow)] rounded-full blur-[120px]"
        />
      </div>

      <motion.div
        style={prefersReducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
        className="section-container relative z-10"
      >
        <motion.div
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial={prefersReducedMotion ? false : 'hidden'}
          animate={prefersReducedMotion ? undefined : 'visible'}
          className="flex flex-col items-center text-center w-full max-w-4xl mx-auto gap-4 sm:gap-5"
        >
          <motion.p
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            className="text-base sm:text-xl text-[var(--color-text-secondary)] font-mono tracking-wide"
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            className="text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.1] font-normal font-[family-name:var(--font-heading)] gradient-text tracking-[0.03em]"
          >
            {personalInfo?.name || 'Mayank Soni'}
          </motion.h1>

          <motion.h2
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            className="text-[clamp(1.35rem,3vw,2.15rem)] text-[var(--color-text-tertiary)] leading-[1.3] font-semibold"
          >
            {personalInfo?.tagline || 'Full Stack Developer'}
          </motion.h2>

          <motion.p
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            className="text-[var(--color-text-secondary)] text-base sm:text-lg w-full max-w-3xl leading-relaxed mt-1"
          >
            I am a Full Stack Developer and CS undergraduate at IIIT Vadodara building scalable web applications and intelligent AI-powered systems. Blending strong competitive programming fundamentals with React, FastAPI, Node.js, LangGraph, and hybrid RAG architectures, I turn complex engineering challenges into clean, evidence-driven software.
          </motion.p>

          <motion.div
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            className="flex flex-wrap items-center justify-center gap-4 sm:gap-5 relative z-20 w-full mt-2"
          >
            {socialLinks?.map((link) => (
              <motion.a
                key={link.name}
                href={link.url}
                target={link.name.toLowerCase() !== 'email' ? '_blank' : undefined}
                rel={link.name.toLowerCase() !== 'email' ? 'noopener noreferrer' : undefined}
                aria-label={link.name}
                whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.08 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                transition={{ duration: 0.2, ease: MOTION_EASE }}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] flex items-center justify-center hover:bg-[var(--color-card-hover)] hover:border-[var(--color-border-hover)] transition-colors duration-200"
              >
                {renderIcon(link.name)}
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            variants={prefersReducedMotion ? undefined : heroItemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 relative z-20 w-full sm:w-auto mt-2"
          >
            <motion.a
              href="#projects"
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.18, ease: MOTION_EASE }}
              className="btn-primary text-sm sm:text-base min-w-[180px]"
            >
              <Briefcase size={18} />
              <span>View Projects</span>
            </motion.a>

            <motion.a
              href={personalInfo.resumeUrl}
              download
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.18, ease: MOTION_EASE }}
              className="btn-secondary text-sm sm:text-base min-w-[180px]"
            >
              <FileText size={18} />
              <span>Resume</span>
            </motion.a>
          </motion.div>

          <motion.a
            href="#about"
            aria-label="Scroll to About section"
            className="mt-4 inline-flex items-center justify-center text-[var(--color-text-tertiary)] hover:text-[var(--color-accent)] transition-colors"
            animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.15 }}
          >
            <ChevronDown size={22} />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
