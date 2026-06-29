"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

/**
 * A full-viewport animated aurora that gently follows the pointer.
 * Pure decoration — sits behind all content and ignores pointer events.
 */
export default function AuroraBackground() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.2);
  const x = useSpring(mx, { stiffness: 40, damping: 20 });
  const y = useSpring(my, { stiffness: 40, damping: 20 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* base wash */}
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-50 via-white to-rose-50 dark:from-[#0a0a12] dark:via-[#0d0d1a] dark:to-[#120a18]" />

      {/* pointer-reactive blob */}
      <motion.div
        className="absolute h-[60vmax] w-[60vmax] rounded-full blur-3xl"
        style={{
          left: x,
          top: y,
          translateX: "-50%",
          translateY: "-50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.45), rgba(99,102,241,0) 60%)",
        }}
      />

      {/* drifting aurora blobs */}
      <div className="animate-aurora absolute -left-1/4 top-1/4 h-[45vmax] w-[45vmax] rounded-full bg-gradient-to-tr from-fuchsia-400/40 to-cyan-400/40 blur-3xl dark:from-fuchsia-600/30 dark:to-cyan-600/30" />
      <div
        className="animate-aurora absolute right-0 top-0 h-[40vmax] w-[40vmax] rounded-full bg-gradient-to-tr from-amber-300/30 to-rose-400/40 blur-3xl dark:from-amber-500/20 dark:to-rose-600/25"
        style={{ animationDelay: "-6s" }}
      />

      {/* fine grid + grain for texture */}
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
    </div>
  );
}
