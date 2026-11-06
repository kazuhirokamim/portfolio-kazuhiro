"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { SKILLS, SkillItem } from "@/data/site-data";

const baseSize = "text-[clamp(1.05rem,2.3vw,2.2rem)]";

const styleMap: Record<SkillItem["style"], string> = {
  filled: `${baseSize} bg-ink px-[0.8em] py-[0.42em] font-semibold text-paper rounded-full`,
  outline: `${baseSize} border-[1.5px] border-ink px-[0.8em] py-[0.42em] font-medium rounded-full`,
  serif: `${baseSize} border-[1.5px] border-ink px-[0.9em] py-[0.42em] font-serif text-[1.15em] leading-none tracking-tight rounded-full`,
  dot: `${baseSize} border-[1.5px] border-ink px-[0.8em] py-[0.5em] font-dotmatrix text-[0.95em] font-bold leading-none rounded-full`,
  bold: `${baseSize} border-[1.5px] border-ink px-[0.8em] py-[0.42em] font-bold rounded-full`,
  "rot-left": `${baseSize} -rotate-[22deg] border-[1.5px] border-ink px-[0.8em] py-[0.42em] font-medium rounded-full`,
  "rot-right": `${baseSize} rotate-[18deg] border-[1.5px] border-ink px-[0.8em] py-[0.42em] font-medium rounded-full`,
  "circle-sm":
    "grid aspect-square w-[clamp(64px,6.8vw,92px)] place-items-center border-[1.5px] border-ink text-center text-[clamp(10px,0.95vw,13px)] font-bold leading-tight rounded-full",
  "circle-lg":
    "grid aspect-square w-[clamp(86px,9.8vw,136px)] place-items-center border-[1.5px] border-ink font-serif text-[clamp(3.4rem,7.4vw,6.2rem)] font-bold leading-none rounded-full",
};

export function DraggableSkills() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  return (
    <section className="px-5 pb-20 md:px-12 md:pb-36">
      <div className="mx-auto max-w-[1240px]">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-6 text-[clamp(1.15rem,2vw,1.75rem)] font-normal text-ink-soft"
        >
          with my skills in:
        </motion.p>

        <div
          ref={containerRef}
          className="flex flex-wrap items-center gap-x-3 gap-y-4 md:gap-x-4 md:gap-y-5"
        >
          {SKILLS.map((skill, index) => (
            <motion.div
              key={skill.label}
              drag
              dragSnapToOrigin
              dragConstraints={containerRef}
              dragElastic={0.45}
              dragTransition={{ bounceStiffness: 420, bounceDamping: 16 }}
              whileDrag={{ scale: 1.08, zIndex: 30, cursor: "grabbing" }}
              whileHover={{ scale: 1.03 }}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: 0.04 * index,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`cursor-grab select-none touch-none whitespace-nowrap shadow-sm transition-shadow hover:shadow-md ${styleMap[skill.style]}`}
            >
              {skill.label}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
