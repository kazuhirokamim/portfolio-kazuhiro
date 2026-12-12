"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CASE_STUDY } from "@/data/case-study-data";

export function CaseStudyView() {
  const { language } = useLanguage();
  const study = CASE_STUDY;

  return (
    // id="profile" mantém o link "Top" do rodapé funcional nesta rota.
    <article id="profile" className="px-6 py-14 md:py-20">
      <div className="mx-auto max-w-[860px]">
        <Link
          href="/#experience"
          className="inline-flex items-center gap-2 font-sans text-[0.95rem] font-semibold text-ink-soft transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{study.back[language]}</span>
        </Link>

        <motion.header
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <p className="text-[12px] font-semibold uppercase tracking-wider text-accent">
            {study.eyebrow[language]}
          </p>
          <h1 className="mt-2 font-sans text-3xl font-extrabold tracking-tight text-ink md:text-5xl">
            {study.title[language]}
          </h1>

          <dl className="card-duda mt-8 grid grid-cols-1 gap-4 p-6 md:grid-cols-2 md:p-8">
            {study.meta.map((entry) => (
              <div key={entry.label.en}>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                  {entry.label[language]}
                </dt>
                <dd className="mt-1 font-sans text-[0.95rem] font-medium leading-snug text-ink">
                  {entry.value[language]}
                </dd>
              </div>
            ))}
          </dl>
        </motion.header>

        {study.sections.map((section) => {
          const ListTag = section.ordered ? "ol" : "ul";
          return (
            <motion.section
              key={section.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              aria-labelledby={`case-${section.id}`}
              className="mt-14"
            >
              <h2
                id={`case-${section.id}`}
                className="font-sans text-2xl font-extrabold tracking-tight text-ink md:text-3xl"
              >
                {section.title[language]}
              </h2>

              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph.en}
                  className="mt-4 font-sans text-[1rem] leading-relaxed text-ink-soft"
                >
                  {paragraph[language]}
                </p>
              ))}

              {section.items && (
                <ListTag className="mt-5 flex flex-col gap-4">
                  {section.items.map((item, idx) => (
                    <li
                      key={item.text.en}
                      className="card-duda flex gap-4 p-5 md:p-6"
                    >
                      {section.ordered && (
                        <span
                          aria-hidden="true"
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-accent/25 bg-accent/10 text-[13px] font-bold text-accent"
                        >
                          {idx + 1}
                        </span>
                      )}
                      <p className="font-sans text-[0.97rem] leading-relaxed text-ink-soft">
                        {item.lead && (
                          <strong className="font-semibold text-ink">
                            {item.lead[language]}{" "}
                          </strong>
                        )}
                        {item.text[language]}
                      </p>
                    </li>
                  ))}
                </ListTag>
              )}
            </motion.section>
          );
        })}

        <div className="mt-16 text-center">
          <Link
            href="/#experience"
            className="btn-duda-secondary inline-flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{study.back[language]}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
