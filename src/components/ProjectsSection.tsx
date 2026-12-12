"use client";

import { useLanguage } from "@/context/LanguageContext";
import { CONTENT } from "@/data/site-data";
import { ProjectCard } from "./ProjectCard";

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

        {/* 4 featured projects */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {proj.items.map((item, idx) => (
            <ProjectCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
