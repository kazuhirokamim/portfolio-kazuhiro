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
  ph: number;
}

export function CanvasParticles({
  className = "",
  count = 210,
}: {
  className?: string;
  count?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    const mouse = { x: -9999, y: -9999 };
    let animId = 0;
    let isVisible = true;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Deterministic PRNG seed
      let seed = 90210 + 7919 * count;
      const rnd = () => (seed = (16807 * seed) % 0x7fffffff) / 0x7fffffff;

      particles = Array.from({ length: count }, () => {
        const angle = rnd() * Math.PI * 2;
        const speed = 2 + 5 * rnd();
        return {
          x: rnd() * width,
          y: rnd() * height,
          ox: 0,
          oy: 0,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1 + 1.4 * rnd(),
          a: 0.35 + 0.45 * rnd(),
          ph: rnd() * Math.PI * 2,
        };
      });
    };

    const getThemeColor = () => {
      if (typeof window === "undefined") return "#222222";
      return (
        getComputedStyle(document.documentElement).getPropertyValue("--ink-soft").trim() ||
        "#222222"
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
      // dt normalization per Claude audit: 60Hz baseline
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = fillColor;

      const friction = Math.pow(0.94, dt * 60);
      const lerpFactor = 1 - Math.pow(1 - 0.12, dt * 60);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx * dt * 4;
          p.y += p.vy * dt * 4;

          // Boundary wrap
          if (p.x < -4) p.x = width + 4;
          else if (p.x > width + 4) p.x = -4;
          if (p.y < -4) p.y = height + 4;
          else if (p.y > height + 4) p.y = -4;

          // Mouse repulsion (130px radius)
          const dx = p.x + p.ox - mouse.x;
          const dy = p.y + p.oy - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 130 && dist > 0.01) {
            const force = (1 - dist / 130) * 65;
            p.ox += ((dx / dist) * force - p.ox) * lerpFactor;
            p.oy += ((dy / dist) * force - p.oy) * lerpFactor;
          } else {
            p.ox *= friction;
            p.oy *= friction;
          }
        }

        const wave = prefersReducedMotion ? 0 : 2 * Math.sin(now / 1400 + p.ph);
        ctx.globalAlpha = p.a;
        ctx.beginPath();
        ctx.arc(p.x + p.ox + wave, p.y + p.oy + 0.6 * wave, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (!prefersReducedMotion && isVisible && document.visibilityState === "visible") {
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
      if (prefersReducedMotion) requestAnimationFrame(loop);
    });
    resizeObserver.observe(canvas);

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !prefersReducedMotion && document.visibilityState === "visible") {
        lastTime = performance.now();
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(loop);
      }
    });
    intersectionObserver.observe(canvas);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && isVisible && !prefersReducedMotion) {
        lastTime = performance.now();
        cancelAnimationFrame(animId);
        animId = requestAnimationFrame(loop);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    window.addEventListener("pointermove", handlePointerMove);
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
