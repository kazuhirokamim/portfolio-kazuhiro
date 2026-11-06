"use client";

import { motion } from "motion/react";
import { CanvasParticles } from "./CanvasParticles";
import { ThemeSwitch } from "./ThemeSwitch";
import { SITE } from "@/data/site-data";

const easeCurve = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pb-16 pt-28 md:px-12"
    >
      {/* Background Reactive Particle Canvas */}
      <CanvasParticles className="opacity-75" />

      {/* Main Container */}
      <div className="relative w-full max-w-[1240px] text-[min(11.2vw,9.4rem)] md:text-[min(10.2vw,9.4rem)]">
        {/* Top Header Row with Kinetic Title and Theme Switch */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative">
            <motion.h1
              className="relative m-0 font-medium leading-[0.92] tracking-[-0.04em]"
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: easeCurve }}
            >
              {/* Dotmatrix Title */}
              <span className="font-dotmatrix block text-[1.12em] leading-[0.95] text-ink-soft">
                {SITE.roleTitle}
              </span>

              {/* Floating Technology Tag */}
              <motion.span
                aria-hidden="true"
                className="absolute -top-[0.25em] right-0 md:-right-[1.1em] rounded-full border border-ink/20 bg-accent px-[0.35em] py-[0.08em] font-sans text-[0.22em] font-semibold uppercase tracking-wider text-white shadow-md"
                initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
                animate={{ opacity: 1, scale: 1, rotate: -4 }}
                transition={{ duration: 0.6, delay: 0.4, ease: easeCurve }}
              >
                {SITE.roleTag}
              </motion.span>
            </motion.h1>
          </div>

          {/* Theme Switcher in the Hero */}
          <div className="flex items-center gap-3 self-start md:self-auto text-[0.28em] font-sans font-medium text-ink-soft">
            <span className="text-[13px] uppercase tracking-wider opacity-70">Theme:</span>
            <ThemeSwitch />
          </div>
        </div>

        {/* Floating Aside Bento Card */}
        <div className="mt-8 flex flex-col items-start justify-between gap-6 md:mt-16 md:flex-row md:items-end">
          <motion.aside
            initial={{ opacity: 0, y: 24, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: easeCurve }}
            className="w-[min(26vw,340px)] shrink-0 rounded-2xl border border-ink/10 bg-paper/80 p-3 text-[14px] shadow-[0_10px_30px_-12px_rgba(3,3,9,.25)] ring-1 ring-ink/5 backdrop-blur-md max-md:w-full"
          >
            {/* Visual Header / Badge */}
            <div className="relative aspect-[16/7] overflow-hidden rounded-xl bg-gradient-to-br from-ink to-ink-soft p-3 text-paper flex flex-col justify-between">
              <span className="inline-block w-fit rounded-full bg-accent/90 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                {SITE.portraitAside.badge}
              </span>
              <p className="font-mono text-[11px] text-paper/80">
                +250k events · edge sdk · 0-retention
              </p>
            </div>

            {/* Micro-copy value proposition */}
            <p className="px-1.5 pb-1 pt-3 text-[13px] leading-snug text-ink-soft font-sans font-normal">
              {SITE.portraitAside.text}
            </p>
          </motion.aside>

          {/* Scroll Down Indicator */}
          <div className="hidden items-center gap-2 pb-2 font-mono text-[12px] uppercase tracking-wider text-ink-soft opacity-60 md:flex">
            <span>Scroll ↓</span>
          </div>
        </div>
      </div>
    </section>
  );
}
