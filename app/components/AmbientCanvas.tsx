"use client";

import { useEffect, useRef } from "react";
import { useImmersiveContext } from "./immersive/ImmersiveProvider";

interface Motes {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
}

/**
 * Serene, ultra-lightweight drifting saffron/gold meditation motes on a subtle
 * fixed canvas. Automatically halts on reduced motion, touch-only low-power
 * devices, or hidden browser tabs so battery and reading clarity come first.
 */
export function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { motionEnabled, tabVisible } = useImmersiveContext();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !motionEnabled || !tabVisible) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const count = width < 768 ? 16 : 30;
    const motes: Motes[] = Array.from({ length: count }, (_, i) => ({
      x: ((i * 137.5) % 100) * (width / 100),
      y: ((i * 73.1) % 100) * (height / 100),
      r: 1.2 + (i % 3) * 0.65,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.08 + (i % 4) * 0.03)),
      vy: -(0.1 + (i % 5) * 0.035),
      alpha: 0.09 + (i % 4) * 0.03,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const m of motes) {
        m.x += m.vx;
        m.y += m.vy;
        if (m.y < -10) m.y = height + 10;
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 82, 42, ${m.alpha})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [motionEnabled, tabVisible]);

  if (!motionEnabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] opacity-70"
    />
  );
}
