"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE, NAV } from "@/data/site-data";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
      <div className="relative mx-auto flex items-center justify-between px-5 py-5 text-[13px] uppercase md:px-12 md:py-6 md:text-[14px]">
        {/* Logo / Name */}
        <Link
          href="/"
          className="font-normal tracking-wide transition-opacity hover:opacity-70"
        >
          {SITE.name}
        </Link>

        {/* Desktop Nav */}
        <nav className="absolute left-1/2 hidden -translate-x-1/2 gap-10 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-normal transition-opacity hover:opacity-60"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA / Social */}
        <div className="hidden items-center gap-6 md:flex">
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-normal transition-opacity hover:opacity-60"
          >
            LinkedIn
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white px-5 py-2 text-[12px] font-normal uppercase transition-transform hover:scale-[1.03]"
          >
            GitHub
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-label="Abrir menu de navegação"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="font-normal md:hidden"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {menuOpen && (
        <nav className="flex flex-col gap-4 bg-ink/95 px-5 pb-6 pt-2 text-[15px] uppercase text-paper md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-1 transition-opacity hover:opacity-60"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1"
          >
            LinkedIn
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1"
          >
            GitHub
          </a>
        </nav>
      )}
    </header>
  );
}
