"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT, SITE } from "@/data/site-data";

export function Footer() {
  const { language } = useLanguage();
  const nav = CONTENT.nav;
  const footer = CONTENT.footer;

  return (
    <footer className="border-t border-border-subtle bg-paper/60 px-6 py-12 transition-colors">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        {/* Navigation Links */}
        <nav className="flex flex-wrap items-center justify-center gap-6 font-sans text-sm font-medium text-ink-soft">
          <Link href="/#about" className="transition-colors hover:text-ink">
            {nav.about[language]}
          </Link>
          <Link href="/#experience" className="transition-colors hover:text-ink">
            {nav.experience[language]}
          </Link>
          <Link href="/#projects" className="transition-colors hover:text-ink">
            {nav.projects[language]}
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-ink">
            {nav.contact[language]}
          </Link>
        </nav>

        {/* Copyright */}
        <p className="font-sans text-[13px] text-ink-soft">
          {footer.madeBy[language]}{" "}
          <span className="font-semibold text-ink">{SITE.name}</span>.{" "}
          {footer.rights[language]}
        </p>

        {/* Back to top */}
        <a
          href="#profile"
          className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-ink transition-transform hover:-translate-y-0.5"
        >
          <span>Top</span>
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
