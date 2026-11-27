"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";

type Variant = "default" | "interactive" | "text";

const INTERACTIVE =
  'a, button, summary, label, select, [role="button"], [data-cursor="interactive"]';
const TEXT_INPUT =
  'input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"]';

const RING = 36;
const DOT = 8;
// Claude orange. Visible on both the dark and light themes without blending.
const FILL = "rgba(217,119,87,0.22)";
const FILL_NONE = "rgba(217,119,87,0)";

/**
 * Replaces the native arrow/hand with a round dot and a trailing ring.
 * Only active for mouse-like pointers; touch and keyboard users are unaffected.
 */
export function CustomCursor() {
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reducedMotion = useReducedMotion();

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 30, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 380, damping: 30, mass: 0.4 });

  const [variant, setVariant] = useState<Variant>("default");
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!finePointer) return;

    const root = document.documentElement;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      // Hide the native cursor only once ours has a real position.
      root.classList.add("has-custom-cursor");
      setVisible(true);

      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest(TEXT_INPUT)) setVariant("text");
      else if (target?.closest(INTERACTIVE)) setVariant("interactive");
      else setVariant("default");
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    root.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      root.removeEventListener("mouseleave", onLeave);
      root.classList.remove("has-custom-cursor");
    };
  }, [finePointer, x, y]);

  if (!finePointer) return null;

  const ringScale = pressed ? 0.8 : variant === "interactive" ? 1.7 : 1;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-100"
    >
      {/* Trailing ring */}
      <motion.div
        className="absolute left-0 top-0 rounded-full border-[1.5px] border-[#d97757]"
        style={{
          x: reducedMotion ? x : ringX,
          y: reducedMotion ? y : ringY,
          width: RING,
          height: RING,
          marginLeft: -RING / 2,
          marginTop: -RING / 2,
        }}
        animate={{
          opacity: visible ? 1 : 0,
          // Over text inputs the ring narrows to a caret-like bar.
          scaleX: variant === "text" ? 0.12 : ringScale,
          scaleY: variant === "text" ? 0.9 : ringScale,
          backgroundColor:
            variant === "default" ? FILL_NONE : FILL,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      />
      {/* Dot that sits exactly on the pointer */}
      <motion.div
        className="absolute left-0 top-0 rounded-full bg-[#d97757]"
        style={{
          x,
          y,
          width: DOT,
          height: DOT,
          marginLeft: -DOT / 2,
          marginTop: -DOT / 2,
        }}
        animate={{
          opacity: visible && variant !== "text" ? 1 : 0,
          scale: variant === "interactive" ? 0.5 : 1,
        }}
        transition={{ duration: 0.15 }}
      >
        {/* Ping: a copy of the dot that repeatedly expands and fades. */}
        <span className="absolute inset-0 rounded-full bg-[#d97757] opacity-75 motion-safe:animate-ping" />
      </motion.div>
    </div>
  );
}
