"use client";

import { motion } from "motion/react";
import { Activity, ShieldCheck, ShoppingCart, Sparkles } from "lucide-react";
import { SITE } from "@/data/site-data";

export function AboutSection() {
  return (
    <section id="about" className="px-5 py-20 md:px-12 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[1240px]"
      >
        <p className="text-[clamp(1.85rem,3.8vw,3.4rem)] font-medium leading-[1.25] tracking-[-0.02em] text-ink">
          Hi, I&apos;m{" "}
          <span className="font-semibold underline decoration-accent underline-offset-4">
            {SITE.name}
          </span>{" "}
          <span className="inline-block animate-bounce text-[0.9em]">👋</span>,
          building software since{" "}
          <span className="whitespace-nowrap">
            <span className="mx-[0.05em] inline-block rounded-full border-[1.5px] border-ink px-[0.38em] py-[0.02em] text-[0.9em] font-semibold">
              {SITE.startYear}
            </span>
            ,
          </span>{" "}
          focused on{" "}
          <span className="font-semibold text-accent">telemetry &amp; Edge SDKs</span>{" "}
          <Activity
            className="inline-block h-[0.95em] w-[0.95em] align-[-0.12em] text-accent"
            aria-hidden="true"
          />
          , resilient APIs{" "}
          <ShieldCheck
            className="inline-block h-[0.95em] w-[0.95em] align-[-0.12em] text-accent-2"
            aria-hidden="true"
          />
          , high-conversion e-commerce{" "}
          <ShoppingCart
            className="inline-block h-[0.95em] w-[0.95em] align-[-0.12em] text-success"
            aria-hidden="true"
          />{" "}
          and real-world impact{" "}
          <Sparkles
            className="inline-block h-[0.95em] w-[0.95em] align-[-0.12em] text-accent"
            aria-hidden="true"
          />
          .
        </p>
      </motion.div>
    </section>
  );
}
