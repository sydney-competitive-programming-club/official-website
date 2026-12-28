"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only for a real mouse, and not for people who prefer less motion.
    if (!matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const glow = ref.current!;
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0, seen = false;

    const step = () => {
      x += (tx - x) * 0.15;
      y += (ty - y) * 0.15;
      glow.style.transform = `translate(${x}px, ${y}px)`;
      // Stop animating once the glow has caught up.
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) { x = tx; y = ty; seen = true; glow.style.opacity = "1"; }
      if (!frame) frame = requestAnimationFrame(step);
    };

    addEventListener("pointermove", move);
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 -ml-30 -mt-30 size-60 rounded-full opacity-0 mix-blend-screen"
      style={{ background: "radial-gradient(circle, #ff7a1a55, transparent 65%)" }} />
  );
}

