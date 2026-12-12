"use client";

import { motion } from "motion/react";
import { Award, BookOpen, Globe2, GraduationCap, Plane } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT } from "@/data/site-data";

const MILESTONE_ICONS: Record<string, LucideIcon> = {
  ucdb: GraduationCap,
  soka: Plane,
  agu: Award,
  alura: BookOpen,
  languages: Globe2,
};

export function AboutSection() {
  const { language } = useLanguage();
  const about = CONTENT.about;
  const milestones = about.milestones;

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

        {/* Narrative Bio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-8 max-w-[860px] text-center"
        >
          <p className="font-sans text-[1.02rem] leading-relaxed text-ink-soft md:text-[1.08rem]">
            {about.bio[language]}
          </p>
        </motion.div>

        {/* Education & Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="card-duda mt-12 p-6 md:p-10"
        >
          <h3 className="text-center font-sans text-xl font-bold text-ink md:text-2xl">
            {milestones.title[language]}
          </h3>

          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {milestones.items.map((item) => {
              const Icon = MILESTONE_ICONS[item.id] ?? Award;
              return (
                <li
                  key={item.id}
                  className="flex items-start gap-4 rounded-2xl border border-border-subtle/70 bg-bg p-4"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-accent/20 bg-accent/10 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-[0.97rem] font-semibold leading-snug text-ink">
                      {item.title[language]}
                    </p>
                    <p className="mt-1 font-sans text-[0.88rem] leading-relaxed text-ink-soft">
                      {item.detail[language]}
                    </p>
                    {item.meta && (
                      <p className="mt-1 text-[12px] font-semibold text-ink-soft">
                        {item.meta[language]}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
