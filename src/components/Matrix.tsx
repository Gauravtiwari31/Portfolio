import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/gsap";
import { Frame, glyphs, type GlyphName } from "../lib/glyphs";
import "./styles/matrix.css";

type Props = {
  glyph: GlyphName;
  cols: number;
  rows: number;
  /** read out in place of the animation; omit when the text beside it says the same */
  label?: string;
  className?: string;
};

const FPS = 30;
const RED = "#e2201f";

/**
 * A small LED panel. Unlit cells are drawn once to a backing canvas; each
 * frame only paints the lit ones, eased towards the program's target so they
 * fade out like a real display. Runs only while on screen.
 */
const Matrix = ({ glyph, cols, rows, label, className = "" }: Props) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const base = document.createElement("canvas");
    const program = glyphs[glyph];
    const frame = new Frame(cols, rows);
    const level = new Float32Array(cols * rows);
    const heat = new Uint8Array(cols * rows);
    const still = prefersReducedMotion();
    const lit = getComputedStyle(canvas).color;

    let pitch = 0;
    let raf = 0;
    let last = 0;
    let t = 0;

    const dot = (c: CanvasRenderingContext2D, i: number, r: number) => {
      c.beginPath();
      c.arc(((i % cols) + 0.5) * pitch, (Math.floor(i / cols) + 0.5) * pitch, r, 0, Math.PI * 2);
      c.fill();
    };

    const paint = (rise: number, fall: number) => {
      frame.clear();
      program(frame, t);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(base, 0, 0);

      for (let i = 0; i < level.length; i++) {
        const target = frame.v[i];
        level[i] += (target - level[i]) * (target > level[i] ? rise : fall);
        if (target > 0) heat[i] = frame.hot[i];
        const v = level[i];
        if (v < 0.03) continue;
        ctx.globalAlpha = Math.min(1, 0.12 + v);
        ctx.fillStyle = heat[i] ? RED : lit;
        dot(ctx, i, pitch * (0.2 + 0.2 * v));
      }
      ctx.globalAlpha = 1;
    };

    const measure = () => {
      const width = canvas.clientWidth;
      if (!width) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pitch = (width * dpr) / cols;
      canvas.width = base.width = Math.round(width * dpr);
      canvas.height = base.height = Math.round(pitch * rows);

      const b = base.getContext("2d")!;
      b.fillStyle = lit;
      b.globalAlpha = 0.15;
      for (let i = 0; i < level.length; i++) dot(b, i, pitch * 0.17);
      paint(1, 1);
    };

    // start part-way in, so a still frame shows the idea and not a blank panel
    t = 2.6;

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < 1000 / FPS) return;
      t += Math.min((now - last) / 1000, 0.1);
      last = now;
      paint(0.65, 0.22);
    };

    const resize = new ResizeObserver(measure);
    resize.observe(canvas);

    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting && !still) raf = requestAnimationFrame(loop);
    });
    view.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      view.disconnect();
    };
  }, [glyph, cols, rows]);

  return (
    <canvas
      ref={ref}
      className={`matrix ${className}`}
      style={{ aspectRatio: `${cols} / ${rows}` }}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    />
  );
};

export default Matrix;
