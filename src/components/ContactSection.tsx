"use client";

import { motion } from "motion/react";
import { SITE } from "@/data/site-data";

function FloatingCursorSvg({ className = "" }: { className?: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 130 150"
      overflow="visible"
      className={className}
      animate={{ x: [0, 6, 0], y: [0, -6, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="contactCur" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--cursor-a)" />
          <stop offset="1" stopColor="var(--cursor-b)" />
        </linearGradient>
        <filter id="curShadow" x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow dx="4" dy="8" stdDeviation="5" floodColor="#000" floodOpacity="0.28" />
        </filter>
      </defs>
      <g filter="url(#curShadow)">
        <path
          d="M14 8 108 62 66 76 90 126 68 136 44 86 14 114Z"
          style={{ fill: "var(--cursor-halo)", stroke: "var(--cursor-halo)" }}
          strokeWidth="14"
          strokeLinejoin="round"
        />
        <path
          d="M14 8 108 62 66 76 90 126 68 136 44 86 14 114Z"
          fill="url(#contactCur)"
          stroke="url(#contactCur)"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </g>
    </motion.svg>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden px-4 pb-36 pt-16 text-center md:pb-52 md:pt-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[1240px]"
      >
        <h2 className="font-display font-black leading-[0.95] tracking-[-0.04em] text-[min(9vw,7.6rem)] text-ink">
          Interested in
          <br />
          <span className="text-accent underline decoration-ink underline-offset-8">
            Working together?
          </span>
        </h2>

        {/* Contact Container with Floating 3D Cursor */}
        <div className="relative mx-auto mt-10 w-fit">
          <p className="font-sans text-[clamp(1.1rem,1.8vw,1.5rem)] font-light text-ink-soft">
            Contact me:
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-1 inline-block font-sans text-[clamp(1.1rem,2vw,1.75rem)] font-medium text-ink transition-colors hover:text-accent hover:underline"
          >
            {SITE.email}
          </a>

          <FloatingCursorSvg className="pointer-events-none absolute -right-[clamp(65px,8vw,120px)] top-[40%] h-[clamp(56px,7vw,96px)] w-[clamp(48px,6vw,84px)]" />
        </div>

        <p className="mt-6 font-mono text-[13px] text-ink-soft">
          {SITE.location} · {SITE.phone}
        </p>
      </motion.div>
    </section>
  );
}
