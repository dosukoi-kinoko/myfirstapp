"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import Monster from "./Monster";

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
      className="relative mx-auto flex min-h-[100svh] w-[min(92%,72rem)] flex-col items-center justify-center gap-2 pb-16 pt-24 text-center sm:pt-28"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.1 }}
        className="h-36 w-36 sm:h-44 sm:w-44"
      >
        <Monster className="h-full w-full" />
      </motion.div>

      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass mb-1 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium"
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
        Hi, I&apos;m Bubbles 👋 tap me!
      </motion.span>

      <motion.h1
        variants={container}
        initial="hidden"
        animate="show"
        className="text-balance text-[2.6rem] font-bold leading-[1.05] tracking-tight sm:text-7xl"
      >
        <span className="block overflow-hidden pb-1">
          {line1.map((w, i) => (
            <motion.span key={i} variants={word} className="mr-3 inline-block">
              {w}
            </motion.span>
          ))}
        </span>
        <span className="block overflow-hidden pb-1">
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
        className="mx-auto mt-4 max-w-md text-pretty text-base opacity-70 sm:max-w-xl sm:text-lg"
      >
        A rich, interactive showcase you can deploy in one click. Move your
        finger, tilt the cards, drag the sliders — every pixel responds.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.85 }}
        className="mt-7 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center"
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
        className="mt-10 flex flex-col items-center gap-1 text-xs opacity-50"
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
