"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ExternalLink, Lock } from "lucide-react";
import { GithubIcon } from "./Icons";
import { useLanguage } from "@/context/LanguageContext";
import type { ProjectItem, ProjectLink } from "@/data/site-data";

const BUTTON_BASE = "inline-flex items-center gap-2 px-4 py-2 text-[0.88rem]";

function ProjectAction({ link }: { link: ProjectLink }) {
  const { language } = useLanguage();
  const label = link.label[language];

  if (link.kind === "pending" || !link.href) {
    return (
      <span
        className={`${BUTTON_BASE} cursor-default rounded-full border border-dashed border-border-strong font-semibold text-ink-soft`}
      >
        <Lock className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
      </span>
    );
  }

  if (link.kind === "case") {
    return (
      <Link href={link.href} className={`btn-duda-primary ${BUTTON_BASE}`}>
        <span>{label}</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    );
  }

  const isLive = link.kind === "live";
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${isLive ? "btn-duda-primary" : "btn-duda-secondary"} ${BUTTON_BASE}`}
    >
      {isLive ? (
        <ExternalLink className="h-4 w-4" aria-hidden="true" />
      ) : (
        <GithubIcon className="h-4 w-4" />
      )}
      <span>{label}</span>
    </a>
  );
}

interface ProjectCardProps {
  item: ProjectItem;
  index: number;
}

export function ProjectCard({ item, index }: ProjectCardProps) {
  const { language } = useLanguage();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: 0.08 * index, ease: [0.16, 1, 0.3, 1] }}
      className="card-duda group flex h-full flex-col justify-between p-5 hover:border-accent/40 md:p-6"
    >
      <div>
        {item.image && (
          <div className="relative mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border-subtle bg-bg">
            <Image
              src={item.image.src}
              alt={item.image.alt[language]}
              fill
              sizes="(min-width: 1100px) 520px, (min-width: 768px) 45vw, 92vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        )}

        {/* Category & Badge */}
        <div className="flex items-start justify-between gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
            {item.category[language]}
          </span>
          <span className="shrink-0 rounded-full border border-border-strong/40 bg-paper-elevated px-3 py-1 text-[11px] font-semibold text-ink">
            {item.badge}
          </span>
        </div>

        <h3 className="mt-3 font-sans text-2xl font-bold text-ink">{item.title}</h3>

        {/* Verifiable numbers */}
        <dl className={`mt-4 grid gap-3 ${item.metrics.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
          {item.metrics.map((metric) => (
            <div
              key={metric.value + metric.label.en}
              className="rounded-xl border border-border-subtle bg-bg p-3.5 transition-colors group-hover:border-accent/30"
            >
              <dt className="font-sans text-xl font-extrabold text-accent">{metric.value}</dt>
              <dd className="font-sans text-[12px] leading-snug text-ink-soft">
                {metric.label[language]}
              </dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 font-sans text-[0.95rem] leading-relaxed text-ink-soft">
          {item.description[language]}
        </p>

        {item.highlights.length > 0 && (
          <ul className="mt-3 flex flex-col gap-2">
            {item.highlights.map((highlight) => (
              <li
                key={highlight.en}
                className="relative pl-4 font-sans text-[0.9rem] leading-relaxed text-ink-soft before:absolute before:left-0 before:top-[0.6em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-accent"
              >
                {highlight[language]}
              </li>
            ))}
          </ul>
        )}

        {item.note && (
          <p className="mt-4 rounded-xl border border-accent/25 bg-accent/10 px-3.5 py-2.5 font-sans text-[0.85rem] font-medium leading-snug text-ink">
            {item.note[language]}
          </p>
        )}

        {/* Stack */}
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-border-subtle bg-bg px-2.5 py-1 text-[11px] text-ink-soft"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
        {item.links.map((link) => (
          <ProjectAction key={link.kind + link.label.en} link={link} />
        ))}
      </div>
    </motion.article>
  );
}
