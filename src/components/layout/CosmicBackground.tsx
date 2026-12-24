"use client";

import { useEffect, useRef } from "react";
import { BACKGROUND_EVENT, isBackgroundPaused } from "@/lib/background-motion";

interface Star {
  x: number;
  y: number;
  depth: number;
  size: number;
  alpha: number;
  phase: number;
}

const FRAME_MS = 1000 / 30;
const TURN = Math.PI * 2;

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

function createStars(count: number): Star[] {
  const random = seededRandom(270819);
  return Array.from({ length: count }, () => ({
    x: random(),
    y: random(),
    depth: 0.2 + random() * 0.8,
    size: 0.7 + random() * 1.7,
    alpha: 0.4 + random() * 0.6,
    phase: random() * TURN,
  }));
}

/** The galaxy is drawn once off screen, then turned as a picture. */
function createGalaxy(radius: number, alpha: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = radius * 2;
  const context = canvas.getContext("2d");
  if (!context) return canvas;
  context.translate(radius, radius);

  const haze = context.createRadialGradient(0, 0, 0, 0, 0, radius);
  haze.addColorStop(0, `rgba(255, 246, 194, ${alpha * 1.4})`);
  haze.addColorStop(0.12, `rgba(255, 212, 0, ${alpha})`);
  haze.addColorStop(0.45, `rgba(255, 176, 0, ${alpha * 0.28})`);
  haze.addColorStop(1, "rgba(255, 212, 0, 0)");
  context.fillStyle = haze;
  context.fillRect(-radius, -radius, radius * 2, radius * 2);

  for (let arm = 0; arm < 3; arm += 1) {
    for (let step = 3; step <= 72; step += 1) {
      const progress = step / 72;
      const angle = progress * Math.PI * 3.2 + (arm * TURN) / 3;
      const distance = radius * (0.08 + progress * 0.78);
      context.fillStyle = `rgba(255, 225, 82, ${alpha * (2.4 - progress * 1.8)})`;
      context.beginPath();
      context.arc(Math.cos(angle) * distance, Math.sin(angle) * distance, Math.max(0.8, radius * (0.01 - progress * 0.005)), 0, TURN);
      context.fill();
    }
  }
  return canvas;
}

/** A living night sky: drifting stars, a turning galaxy and a shooting star now and then. */
export default function CosmicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let galaxy = createGalaxy(1, 0);
    let time = 0;
    let previous = 0;
    let frame = 0;
    let nextMeteor = 3;
    let meteor: { x: number; y: number; start: number } | null = null;

    function draw() {
      if (!context) return;
      context.clearRect(0, 0, width, height);

      for (const star of stars) {
        // Near stars drift faster and move further with the scroll.
        const x = (star.x * width + time * star.depth * 5) % width;
        const y = (((star.y * height - window.scrollY * star.depth * 0.12) % height) + height) % height;
        const twinkle = 0.7 + 0.3 * Math.sin(time * (0.6 + star.depth) + star.phase);
        context.fillStyle = `rgba(255, ${Math.round(225 + star.depth * 28)}, ${Math.round(105 + star.depth * 105)}, ${star.alpha * twinkle})`;
        context.beginPath();
        context.arc(x, y, star.size * star.depth, 0, TURN);
        context.fill();
      }

      context.save();
      context.translate(width * 0.48, height * 0.8);
      context.rotate(0.3);
      context.scale(1, 0.34);
      context.rotate(time * 0.03);
      context.drawImage(galaxy, -galaxy.width / 2, -galaxy.height / 2);
      context.restore();

      if (meteor) {
        const progress = (time - meteor.start) / 1.1;
        if (progress >= 1) {
          meteor = null;
          nextMeteor = time + 4 + Math.random() * 5;
        } else {
          const travel = Math.max(width, 640) * 0.45;
          const length = travel * 0.35 * Math.sin(progress * Math.PI);
          const x = meteor.x - progress * travel;
          const y = meteor.y + progress * travel * 0.42;
          const trail = context.createLinearGradient(x, y, x + length, y - length * 0.42);
          trail.addColorStop(0, `rgba(255, 246, 194, ${0.9 * Math.sin(progress * Math.PI)})`);
          trail.addColorStop(1, "rgba(255, 212, 0, 0)");
          context.strokeStyle = trail;
          context.lineWidth = 2;
          context.lineCap = "round";
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(x + length, y - length * 0.42);
          context.stroke();
        }
      } else if (time > nextMeteor) {
        meteor = { x: width * (0.45 + Math.random() * 0.6), y: height * (0.05 + Math.random() * 0.35), start: time };
      }
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick);
      if (now - previous < FRAME_MS) return;
      time += Math.min(now - previous, 100) / 1000;
      previous = now;
      draw();
    }

    function resize() {
      if (!canvas || !context) return;
      // Phone browsers resize while scrolling as the address bar hides, so only grow for that.
      if (window.innerWidth === width && window.innerHeight <= height) return;
      width = window.innerWidth;
      height = window.innerHeight;
      const small = width < 640;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      stars = createStars(small ? 120 : 320);
      galaxy = createGalaxy(Math.round(Math.min(width, height) * (small ? 0.4 : 0.42)), small ? 0.1 : 0.13);
      draw();
    }

    function update() {
      cancelAnimationFrame(frame);
      if (reducedMotion.matches || isBackgroundPaused() || document.hidden) return;
      previous = performance.now();
      frame = requestAnimationFrame(tick);
    }

    resize();
    update();
    window.addEventListener("resize", resize);
    window.addEventListener(BACKGROUND_EVENT, update);
    document.addEventListener("visibilitychange", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener(BACKGROUND_EVENT, update);
      document.removeEventListener("visibilitychange", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  return (
    <div className="cosmic-background" aria-hidden="true">
      <div className="cosmic-glow" />
      <canvas ref={canvasRef} />
      <div className="cosmic-vignette" />
    </div>
  );
}
