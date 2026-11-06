"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  r: number;
  a: number;
}

export function CanvasParticles({
  className = "",
  count = 32,
}: {
  className?: string;
  count?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Only run on desktop fine pointers and without reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.innerWidth < 768 || !window.matchMedia("(pointer: fine)").matches;

    if (prefersReducedMotion || isMobile) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };
    let animId = 0;
    let isVisible = true;
    let lastTime = performance.now();

    const actualCount = Math.min(count, 36);

    const resize = () => {
      // DPR clamped to 1 for high efficiency and zero GPU fillrate bottlenecks
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width;
      canvas.height = height;

      let seed = 90210 + 7919 * actualCount;
      const rnd = () => (seed = (16807 * seed) % 0x7fffffff) / 0x7fffffff;

      particles = Array.from({ length: actualCount }, () => {
        const angle = rnd() * Math.PI * 2;
        const speed = 1.5 + 3 * rnd();
        return {
          x: rnd() * width,
          y: rnd() * height,
          ox: 0,
          oy: 0,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1 + 1.2 * rnd(),
          a: 0.25 + 0.35 * rnd(),
        };
      });
    };

    const getThemeColor = () => {
      if (typeof window === "undefined") return "#575249";
      return (
        getComputedStyle(document.documentElement).getPropertyValue("--ink-soft").trim() ||
        "#575249"
      );
    };

    let fillColor = getThemeColor();
    const themeObserver = new MutationObserver(() => {
      fillColor = getThemeColor();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const loop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = fillColor;

      const friction = Math.pow(0.92, dt * 60);
      const lerpFactor = 1 - Math.pow(1 - 0.12, dt * 60);

      for (const p of particles) {
        p.x += p.vx * dt * 3;
        p.y += p.vy * dt * 3;

        // Boundary wrap
        if (p.x < -4) p.x = width + 4;
        else if (p.x > width + 4) p.x = -4;
        if (p.y < -4) p.y = height + 4;
        else if (p.y > height + 4) p.y = -4;

        // Mouse repulsion (110px radius)
        const dx = p.x + p.ox - mouse.x;
        const dy = p.y + p.oy - mouse.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < 12100 && distSq > 0.01) {
          const dist = Math.sqrt(distSq);
          const force = (1 - dist / 110) * 55;
          p.ox += ((dx / dist) * force - p.ox) * lerpFactor;
          p.oy += ((dy / dist) * force - p.oy) * lerpFactor;
        } else {
          p.ox *= friction;
          p.oy *= friction;
        }

        ctx.globalAlpha = p.a;
        ctx.beginPath();
        ctx.arc(p.x + p.ox, p.y + p.oy, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (isVisible && document.visibilityState === "visible") {
        animId = requestAnimationFrame(loop);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    animId = requestAnimationFrame(loop);

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && document.visibilityState === "visible") {
        lastTime = performance.now();
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(loop);
      }
    });
    intersectionObserver.observe(canvas);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && isVisible) {
        lastTime = performance.now();
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(loop);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
