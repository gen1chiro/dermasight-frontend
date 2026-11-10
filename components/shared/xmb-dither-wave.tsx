"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type XmbDitherWaveProps = {
  /** Base and highlight colors, in #RGB or #RRGGBB format. */
  color?: string;
  gradientColor?: string;
  /** Clockwise angle in degrees: 0 is horizontal, 45 diagonal, 90 vertical. */
  orientation?: number;
  /** Animation speed multiplier; 0 renders a still wave. */
  speed?: number;
  /** Vertical wave height and ribbon thickness multipliers. */
  amplitude?: number;
  thickness?: number;
  /** Number of overlapping ribbons (1–8). */
  waveCount?: number;
  /** Circular dot spacing in CSS pixels (1–12); dots are 80% of this size. */
  pixelSize?: number;
  /** Opacity steps in the dither pattern (2–16). */
  ditherLevels?: number;
  /** Overall opacity (0–1). */
  opacity?: number;
  /** Maximum animation frame rate (1–60). */
  fps?: number;
  /** Override positioning, width, and height with Tailwind classes. */
  className?: string;
};

const bounded = (value: number, min: number, max: number, fallback: number) =>
  Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;

const parseHex = (value: string, fallback: string) => {
  const hex = /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(value) ? value.slice(1) : fallback;
  const full = hex.length === 3 ? [...hex].map((digit) => digit + digit).join("") : hex;
  return [0, 2, 4].map((offset) => parseInt(full.slice(offset, offset + 2), 16));
};

const XmbDitherWave = ({
  color = "#60A5FA",
  gradientColor = "#4378D8",
  orientation = 0,
  speed = 1,
  amplitude = 1,
  thickness = 1,
  waveCount = 4,
  pixelSize = 3,
  ditherLevels = 4,
  opacity = 180 / 255,
  fps = 24,
  className,
}: XmbDitherWaveProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const base = parseHex(color, "60A5FA");
    const accent = parseHex(gradientColor, "4378D8");
    const rate = bounded(speed, 0, 10, 1);
    const heightScale = bounded(amplitude, 0, 3, 1);
    const widthScale = bounded(thickness, 0.1, 4, 1);
    const count = Math.round(bounded(waveCount, 1, 8, 4));
    const cellSize = bounded(pixelSize, 1, 12, 3);
    const levels = Math.round(bounded(ditherLevels, 2, 16, 4));
    const alphaScale = bounded(opacity, 0, 1, 180 / 255);
    const frameRate = bounded(fps, 1, 60, 24);
    const angle = (Number.isFinite(orientation) ? orientation % 360 : 0) * Math.PI / 180;

    // Ordered dithering controls opacity on a grid of separated circular dots.
    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = false;
    let previous = 0;
    let elapsed = 0;

    const draw = () => {
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      context.save();
      context.translate(canvas.clientWidth / 2, canvas.clientHeight / 2);
      context.rotate(angle);
      context.translate(-width * cellSize / 2, -height * cellSize / 2);
      for (let x = 0; x < width; x++) {
        const u = x / width;
        const spread = 0.65 + 0.35 * Math.pow(Math.abs(u - 0.42) * 1.7, 1.2);
        const ribbons = Array.from({ length: count }, (_, layer) => ({
          center: 0.5 + heightScale * (-0.04 + layer * 0.025
            + Math.sin(u * (3.8 + layer * 0.85) + elapsed * (0.11 + layer * 0.027) + layer * 1.3)
              * (0.18 + layer * 0.035) * spread
            + Math.cos(u * (9.2 - layer * 0.7) - elapsed * 0.09 + layer * 2.1) * 0.055),
          width: widthScale * (0.075 + layer * 0.018) * (0.8 + 0.2 * Math.sin(u * 6 + layer)),
        }));
        const edgeFade = Math.min(1, u * 12, (1 - u) * 12);
        for (let y = 0; y < height; y++) {
          let density = 0;
          for (const { center, width: ribbonWidth } of ribbons) {
            const distance = y / height - center;
            const falloff = (distance > 0 ? ribbonWidth : ribbonWidth * 0.2) * spread;
            density += Math.exp(-Math.abs(distance) / falloff) * 0.32;
          }
          const value = Math.min(0.85, density * edgeFade);
          const threshold = (bayer[(y % 4) * 4 + x % 4] + 0.5) / 16;
          const alpha = Math.floor(value * levels + threshold) / levels;
          if (alpha === 0) continue;
          const red = Math.round(base[0] + value * (accent[0] - base[0]));
          const green = Math.round(base[1] + value * (accent[1] - base[1]));
          const blue = Math.round(base[2] + value * (accent[2] - base[2]));
          context.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha * alphaScale})`;
          context.beginPath();
          context.arc((x + 0.5) * cellSize, (y + 0.5) * cellSize, cellSize * 0.4, 0, Math.PI * 2);
          context.fill();
        }
      }
      context.restore();
    };

    const tick = (now: number) => {
      if (now - previous >= 1000 / frameRate) {
        if (previous) elapsed += Math.min((now - previous) / 1000, 1 / frameRate + 0.05) * rate;
        previous = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      previous = 0;
      draw();
      if (visible && !document.hidden && !preference.matches && rate > 0) frame = requestAnimationFrame(tick);
    };
    const resize = new ResizeObserver(() => {
      // Keep the sampling grid coarse but render smooth circles at display resolution.
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.ceil(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.ceil(canvas.clientHeight * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      // Cover the canvas at any angle without stretching the circular dots.
      const cosine = Math.abs(Math.cos(angle));
      const sine = Math.abs(Math.sin(angle));
      width = Math.ceil((canvas.clientWidth * cosine + canvas.clientHeight * sine) / cellSize);
      height = Math.ceil((canvas.clientWidth * sine + canvas.clientHeight * cosine) / cellSize);
      draw();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    resize.observe(canvas);
    observer.observe(canvas);
    preference.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      preference.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
    };
  }, [color, gradientColor, orientation, speed, amplitude, thickness, waveCount, pixelSize, ditherLevels, opacity, fps]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute top-1/2 left-0 h-[clamp(320px,65dvh,680px)] w-full -translate-y-1/2", className)}
    />
  );
};

export default XmbDitherWave;
