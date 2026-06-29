"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";

const line1 = "Build interfaces".split(" ");
const line2 = "people love to touch".split(" ");

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};
const word = {
  hidden: { y: "100%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { type: "spring" as const, stiffness: 120, damping: 18 },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[92vh] w-[min(92%,72rem)] flex-col items-center justify-center pt-28 text-center"
    >
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
        Live demo · Next.js + Framer Motion on Vercel
      </motion.span>

      <motion.h1
        variants={container}
        initial="hidden"
        animate="show"
        className="text-balance text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl"
      >
        <span className="block overflow-hidden">
          {line1.map((w, i) => (
            <motion.span key={i} variants={word} className="mr-3 inline-block">
              {w}
            </motion.span>
          ))}
        </span>
        <span className="block overflow-hidden">
          {line2.map((w, i) => (
            <motion.span
              key={i}
              variants={word}
              className="mr-3 inline-block text-gradient"
            >
              {w}
            </motion.span>
          ))}
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mx-auto mt-7 max-w-xl text-pretty text-base opacity-70 sm:text-lg"
      >
        A rich, interactive showcase you can deploy in one click. Move your
        pointer, tilt the cards, drag the sliders — every pixel responds.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85 }}
        className="mt-9 flex flex-wrap items-center justify-center gap-3"
      >
        <MagneticButton href="#playground">Try the playground →</MagneticButton>
        <MagneticButton href="#features" variant="ghost">
          See features
        </MagneticButton>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-6 flex flex-col items-center gap-2 text-xs opacity-50"
      >
        <span>Scroll to explore</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}
