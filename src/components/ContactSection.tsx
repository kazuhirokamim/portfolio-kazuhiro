"use client";

import { motion } from "motion/react";
import { Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT, SITE } from "@/data/site-data";

function FloatingCursorSvg({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 130 150"
      overflow="visible"
      className={className}
      animate={{ x: [0, 5, 0], y: [0, -5, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="dudaContactCur" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--cursor-a)" />
          <stop offset="1" stopColor="var(--cursor-b)" />
        </linearGradient>
        <filter id="dudaCurShadow" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="3" dy="6" stdDeviation="4" floodColor="#000" floodOpacity="0.18" />
        </filter>
      </defs>
      <g filter="url(#dudaCurShadow)">
        <path
          d="M14 8 108 62 66 76 90 126 68 136 44 86 14 114Z"
          style={{ fill: "var(--cursor-halo)", stroke: "var(--cursor-halo)" }}
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M14 8 108 62 66 76 90 126 68 136 44 86 14 114Z"
          fill="url(#dudaContactCur)"
          stroke="url(#dudaContactCur)"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
      </g>
    </motion.svg>
  );
}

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

        {/* Central Contact Rounded Box (Duda Style + Rodrigo Cursor) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-10 flex flex-wrap items-center justify-center gap-6 rounded-[2.2rem] border border-border-strong/70 bg-paper p-6 md:p-8"
        >
          {/* Email Container */}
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

          {/* Subtle floating 3D cursor from Rodrigo Scharp */}
          <FloatingCursorSvg className="pointer-events-none absolute -right-6 -top-6 hidden h-16 w-14 md:block" />
        </motion.div>

        {/* Additional Location & Phone Details */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-[13px] font-mono text-ink-soft">
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            {SITE.location}
          </span>
          <span className="flex items-center gap-1.5">
            <Phone className="h-4 w-4" />
            {SITE.phone}
          </span>
        </div>
      </div>
    </section>
  );
}
