"use client";

import { motion } from "framer-motion";
import MagneticButton from "./MagneticButton";
import Monster from "./Monster";

export default function Footer() {
  return (
    <footer className="mx-auto w-[min(92%,72rem)] pb-12 sm:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="glass relative overflow-hidden rounded-3xl px-6 py-12 text-center shadow-xl shadow-black/5 sm:px-8 sm:py-14"
      >
        <div className="animate-aurora absolute -top-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/30 to-fuchsia-500/30 blur-3xl" />
        <Monster className="relative mx-auto mb-4 h-24 w-24" />
        <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">
          Ready to ship it?
        </h2>
        <p className="relative mx-auto mt-3 max-w-md opacity-70">
          Import this repo on Vercel and it deploys with zero configuration.
        </p>
        <div className="relative mt-7 flex justify-center">
          <MagneticButton href="https://vercel.com/new">
            Deploy on Vercel →
          </MagneticButton>
        </div>
      </motion.div>

      <p className="mt-8 text-center text-sm opacity-50">
        Built with Next.js · Tailwind CSS · Framer Motion
      </p>
    </footer>
  );
}
