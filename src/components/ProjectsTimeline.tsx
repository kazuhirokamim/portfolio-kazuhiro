"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { TIMELINE } from "@/data/site-data";
import { ArrowUpRight } from "lucide-react";

export function ProjectsTimeline() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="timeline" className="px-5 pb-24 md:px-12 md:pb-40">
      <div className="mx-auto max-w-[1240px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-10 md:mb-14"
        >
          <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.8rem)] font-extrabold leading-none tracking-[-0.04em] text-ink">
            Projects Timeline
          </h2>
        </motion.div>

        {/* Table Header */}
        <div className="hidden grid-cols-[38%_1fr_auto] pb-3 font-mono text-[12px] font-bold uppercase text-ink-soft md:grid">
          <span>Year</span>
          <span>Project &amp; Architecture</span>
          <span className="invisible">Action</span>
        </div>

        {/* Table Rows */}
        <ul className="border-t border-ink">
          {TIMELINE.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <li
                key={item.title}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="border-b border-ink/40 transition-colors hover:bg-ink/[0.02]"
              >
                <motion.div
                  animate={{ x: isHovered ? 14 : 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 26 }}
                  className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-5 md:grid-cols-[38%_1fr_auto] md:py-6"
                >
                  {/* Year */}
                  <span className="order-1 font-mono text-[13px] font-semibold text-ink-soft md:order-none md:text-[18px]">
                    {item.year}
                  </span>

                  {/* Title */}
                  <span className="order-3 col-span-2 text-[17px] font-medium leading-snug text-ink md:order-none md:col-span-1 md:text-[20px]">
                    {item.title}
                  </span>

                  {/* Action Badge / CTA */}
                  <div className="order-2 justify-self-end md:order-none">
                    {item.cta === "repo" && item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-accent-2 px-4 py-2 font-mono text-[12px] font-medium text-white transition-transform hover:scale-105"
                      >
                        <span>View Repo</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : item.cta === "live" && item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-ink px-4 py-2 font-mono text-[12px] font-medium text-paper transition-transform hover:scale-105"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="inline-block rounded-full bg-ink/10 px-4 py-2 font-mono text-[12px] font-medium text-ink-soft">
                        Internal SaaS
                      </span>
                    )}
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
