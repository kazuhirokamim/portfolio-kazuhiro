"use client";

import { motion } from "motion/react";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT, SITE } from "@/data/site-data";
import { CanvasParticles } from "./CanvasParticles";

export function ProfileHero() {
  const { language } = useLanguage();
  const hero = CONTENT.hero;

  return (
    <section
      id="profile"
      className="relative flex min-h-[82vh] items-center justify-center overflow-hidden px-6 py-16 md:py-24"
    >
      {/* Subtle particle canvas from Rodrigo Scharp, calibrated for light mode */}
      <CanvasParticles className="opacity-30" count={140} />

      <div className="relative mx-auto flex max-w-[1000px] flex-col items-center justify-center gap-10 md:flex-row md:gap-16">
        {/* Profile Visual (Duda Style Rounded / Circle) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-[240px] w-[240px] shrink-0 overflow-hidden rounded-[2.5rem] border border-border-subtle bg-paper p-4 shadow-sm md:h-[300px] md:w-[300px]"
        >
          {/* Internal Graphic Presentation */}
          <div className="flex h-full w-full flex-col items-center justify-between rounded-[2rem] bg-gradient-to-b from-[#f2f2f4] to-[#e4e4e7] p-6 text-center">
            <span className="rounded-full bg-ink px-3 py-1 font-mono text-[11px] font-semibold text-paper">
              Edge &amp; Telemetry
            </span>
            <div className="my-auto">
              <span className="font-dotmatrix text-5xl font-black text-ink">PK</span>
            </div>
            <p className="font-mono text-[11px] text-ink-soft">
              +250k events · zero-retention
            </p>
          </div>
        </motion.div>

        {/* Text Presentation (Duda Style Centered / Left) */}
        <div className="text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[1.1rem] font-semibold text-ink-soft"
          >
            {hero.greeting[language]}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-1 font-sans text-4xl font-extrabold tracking-tight text-ink md:text-5xl lg:text-6xl"
          >
            {SITE.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-2 text-xl font-semibold text-ink md:text-2xl"
          >
            {hero.role[language]}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-2 max-w-[520px] font-sans text-[0.98rem] leading-relaxed text-ink-soft"
          >
            {hero.subtitle[language]}
          </motion.p>

          {/* Action Buttons (Duda Style) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-4 md:justify-start"
          >
            <a
              href="#contact"
              className="btn-duda-primary inline-flex items-center gap-2"
            >
              <Mail className="h-4 w-4" />
              <span>{hero.ctaContact[language]}</span>
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-duda-secondary inline-flex items-center gap-2"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 flex items-center justify-center gap-4 text-ink-soft md:justify-start"
          >
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-full border border-border-subtle p-2.5 transition-all hover:border-ink hover:text-ink hover:scale-105"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-full border border-border-subtle p-2.5 transition-all hover:border-ink hover:text-ink hover:scale-105"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
