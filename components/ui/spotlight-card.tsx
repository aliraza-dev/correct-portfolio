"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. 0 disables the tilt. */
  tilt?: number;
};

const spring = { stiffness: 220, damping: 20, mass: 0.5 };

/** Card with a border glow that follows the pointer and an optional slight 3D tilt. */
export function SpotlightCard({
  children,
  className = "",
  tilt = 0,
}: SpotlightCardProps) {
  const rotateX = useSpring(useMotionValue(0), spring);
  const rotateY = useSpring(useMotionValue(0), spring);

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    el.style.setProperty("--mx", `${px}px`);
    el.style.setProperty("--my", `${py}px`);

    if (tilt && e.pointerType === "mouse") {
      rotateY.set((px / rect.width - 0.5) * 2 * tilt);
      rotateX.set(-(py / rect.height - 0.5) * 2 * tilt);
    }
  }

  function onPointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      data-cursor="interactive"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={`spotlight rounded-card border border-line bg-surface ${className}`}
    >
      {children}
    </motion.div>
  );
}
