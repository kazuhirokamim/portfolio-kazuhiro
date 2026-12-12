"use client";

import { motion } from "motion/react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT } from "@/data/site-data";

export function SkillsSection() {
  const { language } = useLanguage();
  const skills = CONTENT.skills;

  return (
    <section id="skills" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-[1050px]">
        <div className="text-center">
          <p className="text-[1rem] font-semibold text-ink-soft">
            {skills.subtitle[language]}
          </p>
          <h2 className="mt-1 font-sans text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            {skills.title[language]}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {skills.groups.map((group, groupIdx) => (
            <motion.div
              key={group.title.en}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.08 * groupIdx, ease: [0.16, 1, 0.3, 1] }}
              className="card-duda p-6 md:p-8"
            >
              <h3 className="font-sans text-lg font-bold text-ink md:text-xl">
                {group.title[language]}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills[language].map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-border-subtle bg-bg px-3.5 py-1.5 text-[12px] font-semibold text-ink transition-colors hover:border-accent/50"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
