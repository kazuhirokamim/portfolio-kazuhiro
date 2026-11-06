"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { CONTENT, SITE } from "@/data/site-data";
import { ThemeSwitch } from "./ThemeSwitch";

export function Header() {
  const { language, toggleLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const nav = CONTENT.nav;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle/80 bg-bg/85 backdrop-blur-md transition-colors">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4 md:py-6">
        {/* Logo / Brand Name */}
        <Link
          href="/"
          className="font-sans text-xl font-bold tracking-tight text-ink transition-opacity hover:opacity-75 md:text-2xl"
        >
          {SITE.name}
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#about"
            className="text-[1.05rem] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            {nav.about[language]}
          </Link>
          <Link
            href="#experience"
            className="text-[1.05rem] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            {nav.experience[language]}
          </Link>
          <Link
            href="#projects"
            className="text-[1.05rem] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            {nav.projects[language]}
          </Link>
          <Link
            href="#contact"
            className="text-[1.05rem] font-medium text-ink-soft transition-colors hover:text-ink"
          >
            {nav.contact[language]}
          </Link>
        </nav>

        {/* Right Side Actions: Language Toggle & Theme Switch */}
        <div className="flex items-center gap-3">
          {/* Language Toggle Pill (Duda Style) */}
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Alternar idioma / Switch language"
            className="inline-flex items-center justify-center rounded-full border border-ink bg-ink px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-bg transition-all hover:border-accent hover:bg-accent hover:text-white"
          >
            {language === "pt" ? "EN" : "PT"}
          </button>

          {/* Theme Switcher */}
          <div className="flex items-center pl-1">
            <ThemeSwitch />
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg border border-border-subtle p-2 md:hidden"
          >
            <span
              className={`h-0.5 w-5 bg-ink transition-all ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-5 bg-ink transition-all ${mobileOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-5 bg-ink transition-all ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav className="flex flex-col gap-4 border-t border-border-subtle bg-bg px-6 py-5 md:hidden">
          <Link
            href="#about"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-ink"
          >
            {nav.about[language]}
          </Link>
          <Link
            href="#experience"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-ink"
          >
            {nav.experience[language]}
          </Link>
          <Link
            href="#projects"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-ink"
          >
            {nav.projects[language]}
          </Link>
          <Link
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-ink"
          >
            {nav.contact[language]}
          </Link>
        </nav>
      )}
    </header>
  );
}
