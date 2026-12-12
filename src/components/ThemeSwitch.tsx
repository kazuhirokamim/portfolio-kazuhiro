"use client";

import { useSyncExternalStore, useCallback } from "react";
import { motion } from "motion/react";

const getThemeSnapshot = () =>
  typeof document !== "undefined" && document.documentElement.dataset.theme === "dark";

function subscribeTheme(callback: () => void) {
  if (typeof document === "undefined") return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const subscribeNever = () => () => {};

export function ThemeSwitch() {
  // false no servidor e na hidratação, true depois: evita divergência de HTML do botão.
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const isDark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, () => false);

  const toggleTheme = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const doc = document.documentElement;
      const nextDark = !isDark;

      const applyTheme = () => {
        if (nextDark) {
          doc.dataset.theme = "dark";
        } else {
          delete doc.dataset.theme;
        }
        try {
          localStorage.setItem("theme", nextDark ? "dark" : "light");
        } catch {}
      };

      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      // Check View Transitions API
      if (!("startViewTransition" in document) || prefersReducedMotion) {
        applyTheme();
        return;
      }

      const rect = e.currentTarget.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      doc.style.setProperty("--vt-origin", `${x}px ${y}px`);

      if ("startViewTransition" in document) {
        (document as unknown as { startViewTransition: (cb: () => void) => void }).startViewTransition(applyTheme);
      } else {
        applyTheme();
      }
    },
    [isDark]
  );

  if (!mounted) {
    return <div className="h-[0.74em] w-[1.6em]" aria-hidden="true" />;
  }

  return (
    <motion.button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label="Alternar modo escuro"
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="relative mx-[0.06em] inline-block h-[0.74em] w-[1.6em] shrink-0 -translate-y-[0.05em] cursor-pointer rounded-full align-middle transition-colors duration-300"
      style={{
        background: isDark
          ? "linear-gradient(180deg, #ff8a4d 0%, #e2451a 100%)"
          : "linear-gradient(180deg, #f3a07e 0%, #d97f6f 100%)",
        boxShadow:
          "inset 0 0.03em 0.05em rgba(255,255,255,.55), inset 0 -0.04em 0.06em rgba(120,30,10,.35), 0 0.05em 0.09em rgba(160,70,40,.35)",
      }}
    >
      <span
        className="absolute inset-[0.06em] rounded-full transition-colors duration-300"
        style={{
          background: isDark
            ? "linear-gradient(90deg, #f0583a 0%, #c93b26 100%)"
            : "linear-gradient(90deg, #e08b88 0%, #c77873 100%)",
          boxShadow: "inset 0 0.05em 0.09em rgba(90,20,10,.45)",
        }}
      />
      <motion.span
        className="absolute left-[0.1em] top-[0.09em] h-[0.56em] w-[0.56em] rounded-full"
        animate={{ x: isDark ? "0.84em" : "0em" }}
        transition={{ type: "spring", stiffness: 420, damping: 22 }}
        style={{
          background: "radial-gradient(circle at 35% 30%, #ffffff 0%, #f1f1f1 55%, #d7d7d7 100%)",
          boxShadow: "0 0.05em 0.09em rgba(60,10,0,.45), inset 0 -0.03em 0.05em rgba(0,0,0,.12)",
        }}
      />
    </motion.button>
  );
}
