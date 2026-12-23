'use client';
import React, { useEffect, useState, useSyncExternalStore } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { navItems } from '@/lib/data';
import { MOTION_EASE } from '@/lib/animations';
import Link from 'next/link';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';

const emptySubscribe = () => () => {};

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const { theme, resolvedTheme, setTheme } = useTheme();
  const isDark = (resolvedTheme ?? theme ?? 'light') === 'dark';
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Smooth Spring Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] scroll-progress origin-left z-[60]"
        style={{ scaleX: smoothProgress }}
      />

      {/* Desktop & Mobile Header */}
      <header className="fixed top-0 left-0 right-0 h-18 sm:h-20 w-full z-50 backdrop-blur-md bg-[var(--color-bg-primary)]/90 border-b border-[var(--color-border-subtle)] transition-colors duration-200">
        <div className="section-container h-full flex items-center justify-between">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="#home"
              className="text-xl sm:text-2xl font-[family-name:var(--font-heading)] tracking-wider text-[var(--color-heading)] inline-block"
            >
              Mayank Soni
            </Link>
          </motion.div>

          {/* Desktop Nav & Theme Toggle */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex items-center gap-8">
              {navItems.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative text-sm uppercase tracking-wider transition-colors duration-200 pb-1.5 ${
                      isActive
                        ? 'text-[var(--color-accent)] font-medium'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] animated-underline'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[var(--color-accent)]"
                      />
                    )}
                  </Link>
                );
              })}
            </nav>
            {mounted && (
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className="p-2 rounded-full border border-[var(--color-border)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors text-[var(--color-text-secondary)] cursor-pointer"
                aria-label="Toggle Theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={isDark ? 'sun' : 'moon'}
                    initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                    transition={{ duration: 0.16, ease: MOTION_EASE }}
                    className="flex items-center justify-center"
                  >
                    {isDark ? <Sun size={18} /> : <Moon size={18} />}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            )}
          </div>

          {/* Mobile Toggle & Theme */}
          <div className="flex md:hidden items-center gap-4">
            {mounted && (
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className="p-2 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
                aria-label="Toggle Theme"
              >
                {isDark ? <Sun size={24} /> : <Moon size={24} />}
              </motion.button>
            )}
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="text-[var(--color-text-primary)] p-2 -mr-2 hover:text-[var(--color-accent)] transition-colors"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={28} />
            </motion.button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            className="fixed inset-0 z-[70] bg-[var(--color-bg-primary)]/95 backdrop-blur-2xl flex flex-col p-6"
          >
            <div className="flex justify-end pt-4">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[var(--color-text-primary)] p-2 hover:text-[var(--color-accent)] transition-colors"
                aria-label="Close menu"
              >
                <X size={32} />
              </motion.button>
            </div>

            <nav className="flex flex-col items-center justify-center flex-1 gap-8">
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + idx * 0.05, duration: 0.3, ease: MOTION_EASE }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-3xl font-[family-name:var(--font-heading)] font-bold transition-colors ${
                      activeHref === item.href
                        ? 'text-[var(--color-accent)]'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-accent)]'
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}