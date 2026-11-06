"use client";

import { SITE } from "@/data/site-data";
import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="grid items-end gap-6 border-t border-ink/20 px-6 py-10 text-[13px] md:grid-cols-3 md:px-14">
      {/* Col 1 */}
      <div>
        <p className="font-sans font-medium leading-tight text-ink">
          Designed &amp; Developed
          <br />
          by <span className="font-semibold text-accent">{SITE.name}</span>
        </p>
      </div>

      {/* Col 2 */}
      <div className="flex flex-wrap gap-3 md:justify-center">
        <a
          href={SITE.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-ink px-5 py-2 font-mono text-[11px] uppercase text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          LinkedIn
        </a>
        <a
          href={SITE.github}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-ink px-5 py-2 font-mono text-[11px] uppercase text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          GitHub
        </a>
      </div>

      {/* Col 3 */}
      <div className="font-mono text-[12px] md:text-right">
        <p className="text-ink-soft">© 2026 - All Rights Reserved</p>
        <a
          href="#hero"
          className="mt-1 inline-flex items-center gap-1 font-sans font-medium text-ink transition-colors hover:text-accent"
        >
          Back to top <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  );
}
