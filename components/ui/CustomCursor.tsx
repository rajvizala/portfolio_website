"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export default function CustomCursor() {
  const [show, setShow] = useState(false);

  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);

  // Fast spring for the dot
  const dotSpringX = useSpring(mx, { stiffness: 900, damping: 45 });
  const dotSpringY = useSpring(my, { stiffness: 900, damping: 45 });

  // Slow spring for the ring — creates the lag effect
  const ringSpringX = useSpring(mx, { stiffness: 130, damping: 20 });
  const ringSpringY = useSpring(my, { stiffness: 130, damping: 20 });

  // Center offsets so element center aligns with cursor
  const dotX = useTransform(dotSpringX, (v) => v - 3);
  const dotY = useTransform(dotSpringY, (v) => v - 3);
  const ringX = useTransform(ringSpringX, (v) => v - 16);
  const ringY = useTransform(ringSpringY, (v) => v - 16);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.body.classList.add("has-custom-cursor");
    setShow(true);

    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX);
      my.set(e.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [mx, my]);

  if (!show) return null;

  return (
    <>
      {/* Precise dot */}
      <motion.span
        className="pointer-events-none fixed top-0 left-0 z-[9999] block h-1.5 w-1.5 rounded-full bg-[var(--orange)]"
        style={{ x: dotX, y: dotY }}
      />
      {/* Lagging ring */}
      <motion.span
        className="pointer-events-none fixed top-0 left-0 z-[9998] block h-8 w-8 rounded-full border border-[var(--orange)]/50"
        style={{ x: ringX, y: ringY }}
      />
    </>
  );
}
