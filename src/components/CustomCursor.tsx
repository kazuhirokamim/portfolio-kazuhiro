"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

const POINTER_FINE = "(pointer: fine)";

function subscribePointer(callback: () => void) {
  const query = window.matchMedia(POINTER_FINE);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function CustomCursor() {
  const shouldReduceMotion = useReducedMotion();
  // Só em dispositivos com ponteiro fino (mouse); false no servidor e na hidratação.
  const hasFinePointer = useSyncExternalStore(
    subscribePointer,
    () => window.matchMedia(POINTER_FINE).matches,
    () => false
  );
  const [visible, setVisible] = useState(false);
  // Espelho de `visible` para os handlers lerem sem re-registrar listeners a cada mudança.
  const visibleRef = useRef(false);
  const [cursorState, setCursorState] = useState<"idle" | "hover">("idle");
  const [isDown, setIsDown] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Fast, responsive spring without heavy inertia
  const springX = useSpring(mouseX, { stiffness: 450, damping: 32, mass: 0.2 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32, mass: 0.2 });

  useEffect(() => {
    if (!hasFinePointer) return;

    const updateVisible = (next: boolean) => {
      if (visibleRef.current === next) return;
      visibleRef.current = next;
      setVisible(next);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      if (shouldReduceMotion) {
        springX.jump(e.clientX);
        springY.jump(e.clientY);
      }

      const target = e.target as HTMLElement | null;

      // Seção de contato: sem cursor personalizado, o cursor padrão do sistema aparece.
      if (target?.closest("#contact")) {
        updateVisible(false);
        return;
      }

      updateVisible(true);

      if (target?.closest("a, button, [role=switch], [data-cursor=hover], input, textarea")) {
        setCursorState("hover");
      } else {
        setCursorState("idle");
      }
    };

    const handlePointerLeave = () => updateVisible(false);
    const handlePointerDown = () => setIsDown(true);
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
    };
  }, [hasFinePointer, mouseX, mouseY, springX, springY, shouldReduceMotion]);

  if (!hasFinePointer || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] select-none transform-gpu"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        className="-ml-4 -mt-4 grid h-8 w-8 place-items-center rounded-full border border-ink/30 bg-ink/5"
        animate={{
          scale: isDown ? 0.75 : cursorState === "hover" ? 1.6 : 1,
          opacity: visible ? 0.85 : 0,
          borderColor: cursorState === "hover" ? "var(--accent)" : "rgba(28, 26, 23, 0.3)",
          backgroundColor: cursorState === "hover" ? "rgba(253, 88, 16, 0.1)" : "rgba(28, 26, 23, 0.05)",
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        <span
          className="h-1.5 w-1.5 rounded-full bg-ink transition-colors duration-150"
          style={{
            backgroundColor: cursorState === "hover" ? "var(--accent)" : "var(--ink)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
