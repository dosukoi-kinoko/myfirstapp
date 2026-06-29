"use client";

import { motion } from "framer-motion";
import TiltCard from "./TiltCard";

const features = [
  {
    icon: "✦",
    title: "Pointer-aware everything",
    body: "Backgrounds, buttons and cards all react to where you point — built on hardware-accelerated motion values.",
  },
  {
    icon: "◐",
    title: "Instant dark mode",
    body: "A flicker-free theme toggle that remembers your choice and respects your system preference.",
  },
  {
    icon: "❖",
    title: "Tilt & glare cards",
    body: "True 3D perspective with a glare that tracks your cursor. This very card is one of them.",
  },
  {
    icon: "⟁",
    title: "Live playground",
    body: "Drag sliders to remix a gradient in real time and copy the CSS straight to your clipboard.",
  },
  {
    icon: "◔",
    title: "Scroll-reveal motion",
    body: "Sections animate into view as you scroll, with springs tuned to feel physical, never janky.",
  },
  {
    icon: "▣",
    title: "One-click deploy",
    body: "Zero config for Vercel — import the repo and it ships. No env vars, no database, no fuss.",
  },
];

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

export default function Features() {
  return (
    <section id="features" className="mx-auto w-[min(92%,72rem)] py-16 sm:py-28">
      <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Small details, <span className="text-gradient">big delight</span>
        </h2>
        <p className="mt-4 opacity-70">
          Every component here is interactive. Hover, tap and tilt — it all
          responds in real time.
        </p>
      </div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ staggerChildren: 0.1 }}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {features.map((f) => (
          <motion.div key={f.title} variants={item}>
            <TiltCard className="h-full">
              <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-tr from-indigo-500 to-fuchsia-500 text-lg text-white shadow-md">
                {f.icon}
              </div>
              <h3 className="mb-2 text-lg font-semibold">{f.title}</h3>
              <p className="text-sm leading-relaxed opacity-70">{f.body}</p>
            </TiltCard>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
