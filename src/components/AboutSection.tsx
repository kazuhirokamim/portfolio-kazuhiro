"use client";

import { motion } from "motion/react";
import { Award, Briefcase, GraduationCap } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT } from "@/data/site-data";

export function AboutSection() {
  const { language } = useLanguage();
  const about = CONTENT.about;

  return (
    <section id="about" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-[1050px]">
        {/* Section Heading (Duda Style) */}
        <div className="text-center">
          <p className="text-[1rem] font-semibold text-ink-soft">
            {about.subtitle[language]}
          </p>
          <h2 className="mt-1 font-sans text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            {about.title[language]}
          </h2>
        </div>

        {/* 2 Symmetric Rounded Bento Cards (Duda Style) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {/* Card 1: Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="card-duda flex flex-col items-center p-8 text-center"
          >
            <div className="grid h-12 w-12 place-items-center rounded-full border border-accent/20 bg-accent/10 text-accent">
              <Briefcase className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-sans text-xl font-bold text-ink">
              {about.cards.experience.title[language]}
            </h3>
            <p className="mt-1 font-mono text-[13px] font-semibold text-ink-soft">
              {about.cards.experience.role[language]}
            </p>
            <p className="mt-3 font-sans text-[0.95rem] leading-relaxed text-ink-soft">
              {about.cards.experience.text[language]}
            </p>
          </motion.div>

          {/* Card 2: Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="card-duda flex flex-col items-center p-8 text-center"
          >
            <div className="grid h-12 w-12 place-items-center rounded-full border border-accent/20 bg-accent/10 text-accent">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-sans text-xl font-bold text-ink">
              {about.cards.education.title[language]}
            </h3>
            <p className="mt-1 font-mono text-[13px] font-semibold text-ink-soft">
              {about.cards.education.role[language]}
            </p>
            <p className="mt-3 font-sans text-[0.95rem] leading-relaxed text-ink-soft">
              {about.cards.education.text[language]}
            </p>
          </motion.div>
        </div>

        {/* Narrative Bio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-10 max-w-[860px] text-center"
        >
          <p className="font-sans text-[1.02rem] leading-relaxed text-ink-soft md:text-[1.08rem]">
            {about.bio[language]}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
