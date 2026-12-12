"use client";

import { motion } from "motion/react";
import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT, SITE } from "@/data/site-data";

export function ContactSection() {
  const { language } = useLanguage();
  const contact = CONTENT.contact;

  return (
    <section id="contact" className="px-6 py-20 md:py-32">
      <div className="mx-auto max-w-[900px] text-center">
        {/* Section Heading (Duda Style) */}
        <p className="text-[1rem] font-semibold text-ink-soft">
          {contact.subtitle[language]}
        </p>
        <h2 className="mt-1 font-sans text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
          {contact.title[language]}
        </h2>

        {/* Central Contact Rounded Box (Duda Style) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-10 flex flex-wrap items-center justify-center gap-6 rounded-[2.2rem] border border-border-strong/70 bg-paper p-6 md:p-8"
        >
          {/* Email Container (só renderiza com NEXT_PUBLIC_CONTACT_EMAIL válida; trim e formato em site.ts) */}
          {SITE.email && (
            <a
              href={`mailto:${SITE.email}`}
              className="group flex items-center gap-3 rounded-full border border-border-subtle bg-bg px-5 py-3 transition-all hover:border-accent hover:scale-105 hover:shadow-xs"
            >
              <div className="grid h-9 w-9 place-items-center rounded-full bg-ink text-bg transition-colors group-hover:bg-accent">
                <Mail className="h-4 w-4" />
              </div>
              <span className="font-sans text-[0.98rem] font-medium text-ink">
                {SITE.email}
              </span>
            </a>
          )}

          {/* LinkedIn Container */}
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full border border-border-subtle bg-bg px-5 py-3 transition-all hover:border-accent hover:scale-105 hover:shadow-xs"
          >
            <div className="grid h-9 w-9 place-items-center rounded-full bg-ink text-bg transition-colors group-hover:bg-accent">
              <LinkedinIcon className="h-4 w-4" />
            </div>
            <span className="font-sans text-[0.98rem] font-medium text-ink">
              LinkedIn
            </span>
          </a>

          {/* GitHub Container */}
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full border border-border-subtle bg-bg px-5 py-3 transition-all hover:border-accent hover:scale-105 hover:shadow-xs"
          >
            <div className="grid h-9 w-9 place-items-center rounded-full bg-ink text-bg transition-colors group-hover:bg-accent">
              <GithubIcon className="h-4 w-4" />
            </div>
            <span className="font-sans text-[0.98rem] font-medium text-ink">
              GitHub
            </span>
          </a>

        </motion.div>

        {/* Location Details */}
        <div className="mt-8 flex items-center justify-center text-[13px] text-ink-soft">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            {SITE.location}
          </span>
        </div>
      </div>
    </section>
  );
}
