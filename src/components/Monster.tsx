"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";

/**
 * Bubbles — a cute, simple monster mascot.
 * Its eyes follow the pointer (or finger), it bobs gently, blinks now and
 * then, and does a little squish when tapped. Pure SVG, no assets.
 */
export default function Monster({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // Normalised pointer direction (-1..1) from the monster's centre.
  const nx = useMotionValue(0);
  const ny = useMotionValue(0);
  const sx = useSpring(nx, { stiffness: 150, damping: 18 });
  const sy = useSpring(ny, { stiffness: 150, damping: 18 });

  // Pupils travel a few px; the whole head tilts a touch toward the pointer.
  const pupilX = useTransform(sx, (v) => v * 6);
  const pupilY = useTransform(sy, (v) => v * 6);
  const tilt = useTransform(sx, (v) => v * 6);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) / (window.innerWidth / 2);
      const dy = (e.clientY - cy) / (window.innerHeight / 2);
      nx.set(Math.max(-1, Math.min(1, dx)));
      ny.set(Math.max(-1, Math.min(1, dy)));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [nx, ny]);

  return (
    <motion.div
      ref={ref}
      className={`select-none ${className}`}
      animate={{ y: [0, -10, 0], rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      whileTap={{ scale: 0.9, rotate: 0 }}
      style={{ rotate: tilt }}
    >
      <svg
        viewBox="0 0 220 250"
        className="h-full w-full drop-shadow-xl"
        aria-label="A cute monster mascot named Bubbles"
        role="img"
      >
        <defs>
          <linearGradient id="bodyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="55%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#f0abfc" />
          </linearGradient>
          <radialGradient id="tummyGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
          </radialGradient>
        </defs>

        {/* antennae */}
        <g stroke="#a78bfa" strokeWidth="6" strokeLinecap="round">
          <path d="M88 60 Q78 28 84 18" fill="none" />
          <path d="M134 60 Q146 26 140 16" fill="none" />
        </g>
        <circle cx="84" cy="14" r="9" fill="#f472b6" />
        <circle cx="140" cy="12" r="9" fill="#22d3ee" />

        {/* feet */}
        <ellipse cx="82" cy="214" rx="26" ry="16" fill="#7c83f0" />
        <ellipse cx="140" cy="214" rx="26" ry="16" fill="#7c83f0" />

        {/* body */}
        <rect
          x="40"
          y="52"
          width="142"
          height="158"
          rx="64"
          fill="url(#bodyGrad)"
        />

        {/* arms */}
        <ellipse cx="40" cy="150" rx="16" ry="22" fill="#9b8cf7" />
        <ellipse cx="182" cy="150" rx="16" ry="22" fill="#9b8cf7" />

        {/* tummy */}
        <ellipse cx="111" cy="150" rx="48" ry="56" fill="url(#tummyGrad)" />

        {/* cheeks */}
        <circle cx="72" cy="146" r="10" fill="#fb7185" opacity="0.55" />
        <circle cx="150" cy="146" r="10" fill="#fb7185" opacity="0.55" />

        {/* eyes — each group blinks; pupils track the pointer */}
        {[88, 134].map((ex) => (
          <motion.g
            key={ex}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            animate={{ scaleY: [1, 1, 0.1, 1] }}
            transition={{
              duration: 0.32,
              repeat: Infinity,
              repeatDelay: 3.6,
              times: [0, 0.88, 0.94, 1],
              ease: "easeInOut",
            }}
          >
            <circle cx={ex} cy="112" r="24" fill="#ffffff" />
            <motion.g style={{ x: pupilX, y: pupilY }}>
              <circle cx={ex} cy="112" r="11" fill="#2a2a3c" />
              <circle cx={ex - 4} cy="108" r="4" fill="#ffffff" />
            </motion.g>
          </motion.g>
        ))}

        {/* mouth with a single tooth */}
        <path
          d="M96 158 Q111 178 126 158"
          fill="none"
          stroke="#2a2a3c"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <rect x="106" y="159" width="10" height="8" rx="2" fill="#ffffff" />
      </svg>
    </motion.div>
  );
}
