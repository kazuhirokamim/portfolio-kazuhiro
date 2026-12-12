"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT } from "@/data/site-data";

export function ExperienceSection() {
  const { language } = useLanguage();
  const exp = CONTENT.experience;

  return (
    <section id="experience" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-[1000px]">
        {/* Section Heading (Duda Style) */}
        <div className="text-center">
          <p className="text-[1rem] font-semibold text-ink-soft">
            {exp.subtitle[language]}
          </p>
          <h2 className="mt-1 font-sans text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            {exp.title[language]}
          </h2>
        </div>

        {/* Timeline of roles (same order as the CV) */}
        <ol className="mt-12 flex flex-col gap-6 md:gap-8">
          {exp.items.map((item, idx) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.1 * idx, ease: [0.16, 1, 0.3, 1] }}
              className="card-duda p-6 md:p-8"
            >
              <header className="flex flex-col gap-1 md:flex-row md:items-start md:justify-between md:gap-6">
                <div>
                  <h3 className="font-sans text-xl font-bold text-ink md:text-2xl">
                    {item.company}
                  </h3>
                  <p className="mt-1 font-sans text-[1rem] font-semibold text-ink">
                    {item.role[language]}
                  </p>
                  {item.sector && (
                    <p className="text-[12px] text-ink-soft">
                      {item.sector[language]}
                    </p>
                  )}
                </div>
                <p className="shrink-0 text-[13px] font-semibold text-ink-soft md:text-right">
                  {item.period[language]}
                  {item.location && <> · {item.location[language]}</>}
                </p>
              </header>

              <ul className="mt-5 flex flex-col gap-3">
                {item.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="relative pl-5 font-sans text-[0.95rem] leading-relaxed text-ink-soft before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent"
                  >
                    {bullet[language]}
                  </li>
                ))}
              </ul>

              {item.caseLink && (
                <Link
                  href={item.caseLink.href}
                  className="btn-duda-secondary mt-6 inline-flex items-center gap-2 px-4 py-2 text-[0.88rem]"
                >
                  <span>{item.caseLink.label[language]}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </motion.li>
          ))}
        </ol>

        {/* Earlier experience line */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-8 max-w-[860px] text-center font-sans text-[0.95rem] leading-relaxed text-ink-soft"
        >
          <strong className="font-semibold text-ink">{exp.earlier.label[language]}:</strong>{" "}
          {exp.earlier.text[language]}
        </motion.p>
      </div>
    </section>
  );
}
