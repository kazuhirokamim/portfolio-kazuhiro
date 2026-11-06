"use client";

import { useState, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ExternalLink } from "lucide-react";
import { CASES, CaseStudy } from "@/data/site-data";

function GithubIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 .2a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.33c-2.22.48-2.69-1.07-2.69-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.81.06 1.23.84 1.23.84.72 1.23 1.88.88 2.34.67.07-.52.28-.88.5-1.08-1.77-.2-3.63-.88-3.63-3.93 0-.87.31-1.58.82-2.14-.08-.2-.36-1.01.08-2.11 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.91.08 2.11.51.56.82 1.27.82 2.14 0 3.06-1.86 3.73-3.64 3.93.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 8 .2Z" />
    </svg>
  );
}

function CardMarquee({ text }: { text: string }) {
  const items = Array.from({ length: 14 }, (_, i) => (
    <span key={i} className="mx-[0.7em] whitespace-nowrap">
      ✦ {text}
    </span>
  ));

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 z-20 h-[clamp(14px,1.6vw,22px)] overflow-hidden bg-white/20 text-[clamp(9px,0.85vw,12px)] font-light leading-[clamp(14px,1.6vw,22px)] text-white/90 backdrop-blur-sm [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)]"
    >
      <div className="flex w-max animate-marquee">
        <div className="flex">{items}</div>
        <div className="flex">{items}</div>
      </div>
    </div>
  );
}

function CaseCard({ item, isFull }: { item: CaseStudy; isFull: boolean }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`flex h-full flex-col overflow-hidden rounded-[clamp(14px,2vw,28px)] border border-ink bg-bg ${
        isFull ? "col-span-1 md:col-span-2" : "col-span-1"
      }`}
    >
      {/* Visual Canvas / Mockup Area */}
      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative overflow-hidden rounded-t-[inherit] bg-gradient-to-br from-[#12141c] via-[#1a1f2e] to-[#0d1017] p-6 text-white"
        style={{ aspectRatio: isFull ? "2.18 / 1" : "1 / 0.95" }}
      >
        <CardMarquee text={item.read} />

        {/* Mockup / Visual Center Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
          {/* Subtle blueprint grid mask */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
              maskImage: "radial-gradient(ellipse at center, #000 40%, transparent 75%)",
            }}
          />

          <p className="font-mono text-[11px] uppercase tracking-widest text-accent">
            {item.read} · Engineering
          </p>

          <h4
            className="font-display font-bold text-white mt-2"
            style={{ fontSize: isFull ? "clamp(32px, 5.5vw, 68px)" : "clamp(24px, 4vw, 48px)" }}
          >
            {item.headline[0].text}
          </h4>

          {/* Technical Pills / Tags */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/20 bg-white/5 px-3 py-1 font-mono text-[11px] text-white/90 backdrop-blur-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Left HUD: Key Insights */}
        <div className="absolute bottom-0 left-0 z-10 rounded-tr-xl bg-black/40 p-4 text-white backdrop-blur-md">
          <p className="text-[10px] font-mono uppercase tracking-wider text-white/70">
            Impact Metrics
          </p>
          <div className="mt-1 flex flex-col gap-1">
            {item.insights.map((insight, idx) => (
              <div key={idx} className={idx > 0 ? "hidden md:block" : ""}>
                <span className="text-[16px] font-bold text-accent">{insight.value}</span>
                <span className="ml-2 text-[11px] text-white/85">{insight.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Right HUD: Actions */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2">
          {item.repo && (
            <a
              href={item.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3.5 py-1.5 text-[12px] text-white backdrop-blur-md transition-colors hover:bg-white hover:text-ink"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
          )}
          {item.live && (
            <a
              href={item.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-accent px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-md transition-transform hover:scale-105"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live</span>
            </a>
          )}
        </div>
      </div>

      {/* Narrative Footer */}
      <div className="relative flex flex-1 flex-col justify-between p-6">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-ink-soft">
            Case Study {item.n}
          </span>
          <h3 className="mt-2 text-[clamp(1.1rem,1.9vw,1.75rem)] font-light leading-snug text-ink">
            {item.headline.map((chunk, i) =>
              chunk.bold ? (
                <strong key={i} className="font-bold text-ink">
                  {chunk.text}
                </strong>
              ) : (
                <span key={i}>{chunk.text}</span>
              )
            )}
          </h3>
        </div>

        {/* Bottom tags */}
        <ul className="mt-6 flex flex-wrap gap-x-3 text-[11px] font-mono text-ink-soft uppercase">
          {item.tags.map((tag) => (
            <li key={tag}>• {tag}</li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export function FeaturedWork() {
  return (
    <section id="work" className="mx-auto max-w-[1340px] px-5 pb-24 md:px-12 md:pb-40">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="mb-10 md:mb-16"
      >
        <h2 className="font-display text-[clamp(2.8rem,8.5vw,7.8rem)] font-black uppercase leading-none tracking-[-0.04em] text-ink">
          Featured Work
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {CASES.map((item) => (
          <CaseCard key={item.slug} item={item} isFull={item.layout === "full"} />
        ))}
      </div>
    </section>
  );
}
