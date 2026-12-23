'use client';
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { socialLinks } from '@/lib/data';
import { MOTION_EASE } from '@/lib/animations';
import { FaGithub as Github, FaTwitter as Twitter } from 'react-icons/fa';

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Github': return <Github size={22} />;
      case 'Twitter': return <Twitter size={22} />;
      default: return null;
    }
  };

  // Filter out the platforms you want to remove
  const filteredLinks = socialLinks.filter(
    (link) => link.name === 'Github' || link.name === 'Twitter'
  );

  return (
    <footer className="relative border-t border-[var(--color-border-subtle)] bg-[var(--color-bg-secondary)]">
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: MOTION_EASE }}
        className="section-container py-7 flex flex-col items-center justify-center gap-4"
      >
        {/* Social Links */}
        <div className="flex items-center justify-center gap-4">
          {filteredLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.08 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="w-10 h-10 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:border-[var(--color-border-hover)] hover:bg-[var(--color-card-hover)] transition-colors duration-200"
              aria-label={link.name}
            >
              {renderIcon(link.name)}
            </motion.a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-[var(--color-text-secondary)] text-xs md:text-sm tracking-wide text-center uppercase font-mono mt-1">
          Designed & Built &copy; {new Date().getFullYear()}
        </p>
      </motion.div>
    </footer>
  );
}