"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT } from "@/data/site-data";

export function ExperienceSection() {
  const { language } = useLanguage();
  const exp = CONTENT.experience;
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <section id="experience" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-[1100px]" ref={containerRef}>
        {/* Section Heading (Duda Style) */}
        <div className="text-center">
          <p className="text-[1rem] font-semibold text-ink-soft">
            {exp.subtitle[language]}
          </p>
          <h2 className="mt-1 font-sans text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            {exp.title[language]}
          </h2>
        </div>

        {/* 3 Experience & Skill Cards (Duda Structure + Rodrigo Physics) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {exp.groups.map((group, groupIdx) => (
            <motion.div
              key={groupIdx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: 0.1 * groupIdx,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="card-duda flex flex-col p-6 md:p-8"
            >
              <h3 className="text-center font-sans text-xl font-bold text-ink mb-6">
                {group.title[language]}
              </h3>

              <div className="flex flex-col gap-4">
                {group.skills.map((skill, skillIdx) => (
                  <motion.div
                    key={skillIdx}
                    drag
                    dragSnapToOrigin
                    dragConstraints={containerRef}
                    dragElastic={0.35}
                    dragTransition={{ bounceStiffness: 400, bounceDamping: 18 }}
                    whileDrag={{ scale: 1.05, zIndex: 20, cursor: "grabbing" }}
                    whileHover={{ x: 4 }}
                    className="flex cursor-grab select-none items-start gap-3 rounded-xl border border-border-subtle/70 bg-bg p-2.5 transition-colors hover:border-accent/40"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="font-sans text-[0.95rem] font-semibold leading-tight text-ink">
                        {skill.name}
                      </p>
                      <p className="font-mono text-[11px] text-ink-soft mt-0.5">
                        {skill.level[language]}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
