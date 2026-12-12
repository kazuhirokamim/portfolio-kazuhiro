"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { createCursorTracker, isCursorEnabled, type CursorMode } from "./cursor-logic";
import { useMediaQuery } from "./useMediaQuery";

export function CustomCursor() {
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  // Só em dispositivos com ponteiro fino (mouse); false no servidor e na hidratação.
  const finePointer = useMediaQuery("(pointer: fine)");
  const enabled = isCursorEnabled({ reducedMotion, finePointer });

  const [mode, setMode] = useState<CursorMode>("hidden");
  const [isDown, setIsDown] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Fast, responsive spring without heavy inertia
  const springX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.2 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.2 });

  useEffect(() => {
    // Sem ponteiro fino ou com reduced-motion: nenhum listener global é registrado.
    if (!enabled) return;

    const tracker = createCursorTracker();
    let current: CursorMode = "hidden";

    // setState só quando o estado muda; esconder o cursor também solta o clique.
    const apply = (next: CursorMode) => {
      if (next === current) return;
      current = next;
      setMode(next);
      if (next === "hidden") setIsDown(false);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      apply(tracker.resolve(e.target instanceof Element ? e.target : null));
    };

    const handlePointerLeave = () => {
      tracker.reset();
      apply("hidden");
    };
    const handlePointerDown = () => {
      if (current !== "hidden") setIsDown(true);
    };
    const handlePointerUp = () => setIsDown(false);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      setMode("hidden");
      setIsDown(false);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const hover = mode === "hover";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] select-none transform-gpu"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        className="-ml-4 -mt-4 grid h-8 w-8 place-items-center rounded-full border border-ink/30 bg-ink/5"
        animate={{
          scale: isDown ? 0.75 : hover ? 1.6 : 1,
          opacity: mode === "hidden" ? 0 : 0.85,
          borderColor: hover ? "var(--accent)" : "rgba(28, 26, 23, 0.3)",
          backgroundColor: hover ? "rgba(253, 88, 16, 0.1)" : "rgba(28, 26, 23, 0.05)",
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full bg-ink transition-colors duration-150"
          style={{
            backgroundColor: hover ? "var(--accent)" : "var(--ink)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
