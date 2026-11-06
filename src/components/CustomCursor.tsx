"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorState, setCursorState] = useState<"idle" | "hover" | "hero">("idle");
  const [isDown, setIsDown] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  // Subamortecido suave per engenharia reversa
  const springX = useSpring(mouseX, { stiffness: 140, damping: 20, mass: 0.7 });
  const springY = useSpring(mouseY, { stiffness: 140, damping: 20, mass: 0.7 });

  useEffect(() => {
    setMounted(true);
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (shouldReduceMotion) {
        springX.jump(e.clientX);
        springY.jump(e.clientY);
      }

      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest("a, button, [role=switch], [data-cursor=hover], input, textarea")) {
        setCursorState("hover");
      } else if (target?.closest("#hero")) {
        setCursorState("hero");
      } else {
        setCursorState("idle");
      }
    };

    const handlePointerLeave = () => setVisible(false);
    const handlePointerDown = () => setIsDown(true);
    const handlePointerUp = () => setIsDown(false);

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [mouseX, mouseY, springX, springY, shouldReduceMotion]);

  if (!mounted || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] select-none"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        className="-ml-[60px] -mt-[60px] grid h-[120px] w-[120px] place-items-center rounded-full bg-bg/40 border border-ink/10 backdrop-blur-[4px]"
        animate={{
          scale: isDown ? 0.75 : cursorState === "hover" ? 1.45 : cursorState === "hero" ? 1.1 : 0.85,
          opacity: visible ? 0.95 : 0,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      >
        {cursorState === "hero" && (
          <svg viewBox="0 0 120 120" className="h-full w-full animate-sticker-spin">
            <defs>
              <path id="cursor-ring" d="M60 60 m-40 0 a40 40 0 1 1 80 0 a40 40 0 1 1 -80 0" />
            </defs>
            <text
              className="fill-ink"
              fontSize="9"
              fontWeight="600"
              letterSpacing="3.2"
              style={{ textTransform: "uppercase" }}
            >
              <textPath href="#cursor-ring">✦ Scroll ✦ Scroll ✦ Scroll ✦ Scroll</textPath>
            </text>
          </svg>
        )}
      </motion.div>
    </motion.div>
  );
}
