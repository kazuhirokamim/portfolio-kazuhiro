"use client";

import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./Icons";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT, ProjectItem } from "@/data/site-data";

export function ProjectsSection() {
  const { language } = useLanguage();
  const proj = CONTENT.projects;

  return (
    <section id="projects" className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-[1100px]">
        {/* Section Heading (Duda Style) */}
        <div className="text-center">
          <p className="text-[1rem] font-semibold text-ink-soft">
            {proj.subtitle[language]}
          </p>
          <h2 className="mt-1 font-sans text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
            {proj.title[language]}
          </h2>
        </div>

        {/* Projects Grid (Duda Style Rounded Cards + Rodrigo's Technical Metrics) */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {proj.items.map((item: ProjectItem, idx: number) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: 0.1 * idx,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="card-duda group flex flex-col justify-between p-7 md:p-8 hover:border-accent/40"
            >
              <div>
                {/* Category & Badge */}
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                    {item.category[language]}
                  </span>
                  <span className="rounded-full border border-border-strong/40 bg-paper-elevated px-3 py-1 font-mono text-[11px] font-semibold text-ink">
                    {item.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="mt-3 font-sans text-2xl font-bold text-ink">
                  {item.title}
                </h3>

                {/* Metrics Highlight HUD */}
                <div className="mt-4 rounded-xl border border-border-subtle bg-bg p-3.5 transition-colors group-hover:border-accent/30">
                  <p className="font-sans text-xl font-extrabold text-accent">
                    {item.metrics.value}
                  </p>
                  <p className="font-sans text-[12px] text-ink-soft">
                    {item.metrics.label[language]}
                  </p>
                </div>

                {/* Description */}
                <p className="mt-4 font-sans text-[0.95rem] leading-relaxed text-ink-soft">
                  {item.description[language]}
                </p>

                {/* Tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-border-subtle bg-bg px-2.5 py-1 font-mono text-[11px] text-ink-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex items-center gap-3 pt-2">
                {item.repo && (
                  <a
                    href={item.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-duda-secondary inline-flex items-center gap-2 text-[0.88rem] py-2 px-4"
                  >
                    <GithubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {item.live && (
                  <a
                    href={item.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-duda-primary inline-flex items-center gap-2 text-[0.88rem] py-2 px-4"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
