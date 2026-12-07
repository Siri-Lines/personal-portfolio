"use client";

import { useEffect, useRef } from "react";

interface Particle {
  ox: number;
  oy: number;
  ax: number;
  ay: number;
  dx: number;
  dy: number;
  size: number;
  delay: number;
  drift: number;
  tone: number;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * The name holds together as type, then breaks into particles and is carried
 * off by the scroll. Reversible: scroll back up and it reassembles.
 */
export function NameParticles({ text }: { text: string }) {
  const wrapRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const textEl = textRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !textEl || !canvas) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context2d = canvas.getContext("2d");
    if (!context2d) return;
    const ctx: CanvasRenderingContext2D = context2d;

    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let disposed = false;
    let built = false;
    let frame = 0;
    let startTime = 0;
    let progress = 0;
    let target = 0;
    let running = false;

    const pointer = { x: -9999, y: -9999, active: false };
    let pointerTimer = 0;

    const build = () => {
      const box = textEl.getBoundingClientRect();
      const surface = canvas.getBoundingClientRect();
      if (box.width < 4 || box.height < 4 || surface.width < 4) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = surface.width;
      height = surface.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const offsetX = box.left - surface.left;
      const offsetY = box.top - surface.top;

      const style = window.getComputedStyle(textEl);
      const fontSize = parseFloat(style.fontSize) || 96;
      const family = style.fontFamily || "serif";
      const weight = style.fontWeight || "500";

      // Pad the sampling buffer so glyphs that overflow a tight line box
      // are not clipped. Text is centred, so the em box stays centred too.
      const pad = Math.ceil(fontSize * 0.4);
      const buffer = document.createElement("canvas");
      buffer.width = Math.max(1, Math.round(box.width + pad * 2));
      buffer.height = Math.max(1, Math.round(box.height + pad * 2));
      const bctx = buffer.getContext("2d", { willReadFrequently: true });
      if (!bctx) return;

      bctx.font = `${weight} ${fontSize}px ${family}`;
      try {
        (bctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
      } catch {
        /* letter spacing is a nicety, not a requirement */
      }
      bctx.fillStyle = "#ffffff";
      bctx.textAlign = "center";
      bctx.textBaseline = "middle";
      bctx.fillText(text, buffer.width / 2, buffer.height / 2);

      const data = bctx.getImageData(0, 0, buffer.width, buffer.height).data;
      const gap = clamp(Math.round(fontSize / 44), 2, 4);
      const next: Particle[] = [];

      for (let y = 0; y < buffer.height; y += gap) {
        for (let x = 0; x < buffer.width; x += gap) {
          if (data[(y * buffer.width + x) * 4 + 3] < 90) continue;
          const ox = offsetX - pad + x;
          const oy = offsetY - pad + y;
          const spread = width * (0.28 + Math.random() * 0.5);
          next.push({
            ox,
            oy,
            ax: ox + (Math.random() < 0.5 ? -spread : spread),
            ay: oy - height * (0.1 + Math.random() * 0.45),
            dx: ox + width * (0.35 + Math.random() * 0.6),
            dy: oy - height * (0.06 + Math.random() * 0.28),
            size: 1.5 + Math.random() * 1.3,
            delay: (x / Math.max(1, buffer.width)) * 420 + Math.random() * 240,
            drift: Math.random() * 2 - 1,
            tone: Math.random(),
          });
        }
      }

      particles = next;
      startTime = performance.now();
      built = true;
      textEl.dataset.live = "true";
      kick();
    };

    function draw(now: number) {
      if (disposed || !built) return;
      ctx.clearRect(0, 0, width, height);

      const elapsed = now - startTime;
      let busy = false;

      for (const p of particles) {
        const assemble = clamp((elapsed - p.delay) / 720, 0, 1);
        const easedIn = 1 - Math.pow(1 - assemble, 3);
        if (assemble < 1) busy = true;

        let x = p.ax + (p.ox - p.ax) * easedIn;
        let y = p.ay + (p.oy - p.ay) * easedIn;

        if (progress > 0) {
          const blow = progress * progress;
          x += (p.dx - p.ox) * blow + Math.sin(blow * 5 + p.drift * 3) * blow * 22;
          y += (p.dy - p.oy) * blow + Math.cos(blow * 4 + p.drift * 2) * blow * 14;
        }

        if (pointer.active && progress < 0.05) {
          const ddx = x - pointer.x;
          const ddy = y - pointer.y;
          const dist = Math.hypot(ddx, ddy);
          if (dist < 76 && dist > 0.001) {
            const push = (1 - dist / 76) ** 2 * 20;
            x += (ddx / dist) * push;
            y += (ddy / dist) * push;
          }
        }

        const alpha = easedIn * (1 - clamp(progress * 1.08, 0, 1));
        if (alpha <= 0.012) continue;

        ctx.fillStyle =
          p.tone > 0.94
            ? `rgba(255, 182, 205, ${alpha})`
            : `rgba(249, 163, 192, ${alpha})`;
        const size = Math.max(0.9, p.size * (1 - progress * 0.35));
        ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(size), Math.ceil(size));
      }

      if (progress !== target) {
        progress += (target - progress) * 0.12;
        if (Math.abs(target - progress) < 0.002) progress = target;
        busy = true;
      }

      if (busy || pointer.active) {
        frame = requestAnimationFrame(draw);
      } else {
        running = false;
      }
    }

    function kick() {
      if (running || disposed) return;
      running = true;
      frame = requestAnimationFrame(draw);
    }

    const sync = () => {
      target = clamp(window.scrollY / (window.innerHeight * 0.62), 0, 1);
      kick();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      window.clearTimeout(pointerTimer);
      pointerTimer = window.setTimeout(() => {
        pointer.active = false;
        kick();
      }, 160);
      kick();
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        textEl.dataset.live = "false";
        build();
        sync();
      }, 180);
    };

    const ready = () => {
      build();
      sync();
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(ready).catch(ready);
    } else {
      ready();
    }

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      window.clearTimeout(pointerTimer);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [text]);

  return (
    <>
      <canvas ref={canvasRef} className="name-canvas" aria-hidden="true" />
      <span className="name-block" ref={wrapRef}>
        <h1 className="name-text" ref={textRef}>
          {text}
        </h1>
      </span>
    </>
  );
}
