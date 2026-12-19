"use client";

import { useEffect, useRef } from "react";

type Flake = {
  x: number;
  y: number;
  /** 0 is far away, 1 is right in front of the lens. */
  z: number;
  phase: number;
  sway: number;
};

/** A soft, slightly out-of-focus disc: the further forward the flake, the more blur. */
function sprite(radius: number, blur: number) {
  const size = Math.ceil((radius + blur) * 2) + 2;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  if (!g) return c;
  const mid = size / 2;
  const grad = g.createRadialGradient(mid, mid, 0, mid, mid, radius + blur);
  const solid = radius / (radius + blur);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(solid * 0.6, "rgba(255,255,255,0.92)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

/**
 * Snowfall behind a section's content, drawn on a canvas: small sharp flakes in
 * the distance, a few large blurred ones close to the lens, all drifting on the
 * same slow wind. Decorative only; it stands still under reduced motion and
 * stops drawing while it is off screen.
 */
export function Snow({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const sprites = [
      sprite(1.1 * dpr, 0.5 * dpr),
      sprite(1.8 * dpr, 1 * dpr),
      sprite(2.8 * dpr, 2.2 * dpr),
      sprite(4.5 * dpr, 6 * dpr),
    ];
    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];

    const seed = () => {
      const count = Math.min(170, Math.round(((w * h) / 9000) * density));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        // Most flakes are far away; only a handful pass close to the lens.
        z: Math.pow(Math.random(), 2.4),
        phase: Math.random() * Math.PI * 2,
        sway: 0.5 + Math.random(),
      }));
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      if (Math.round(box.width) === w && Math.round(box.height) === h) return;
      w = Math.round(box.width);
      h = Math.round(box.height);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      seed();
      if (still) draw(0, 0);
    };

    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const wind = 10 + Math.sin(t / 5300) * 9 + Math.sin(t / 1900) * 4;
      for (const f of flakes) {
        const speed = 16 + f.z * 62;
        f.y += speed * dt;
        f.x +=
          (wind * (0.35 + f.z) + Math.sin(t / 1400 + f.phase) * 9 * f.sway) *
          dt;
        if (f.y > h + 12) {
          f.y = -12;
          f.x = Math.random() * w;
        }
        if (f.x > w + 12) f.x = -12;
        else if (f.x < -12) f.x = w + 12;
        const s = sprites[f.z > 0.82 ? 3 : f.z > 0.5 ? 2 : f.z > 0.2 ? 1 : 0];
        ctx.globalAlpha = f.z > 0.82 ? 0.28 : 0.38 + f.z * 0.5;
        ctx.drawImage(s, f.x * dpr - s.width / 2, f.y * dpr - s.height / 2);
      }
    };

    let frame = 0;
    let last = 0;
    let visible = false;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      draw(now, dt);
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (still || frame || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    resize();
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    seen.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      sizes.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density]);

  return (
    <canvas
      ref={ref}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}
