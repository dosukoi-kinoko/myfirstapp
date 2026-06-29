"use client";

import { motion } from "framer-motion";
import { useTheme } from "./useTheme";

export default function Nav() {
  const { isDark, toggle, mounted } = useTheme();

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed inset-x-0 top-0 z-50 mx-auto mt-3 w-[min(92%,72rem)]"
    >
      <nav className="glass flex items-center justify-between rounded-2xl px-4 py-2.5 shadow-lg shadow-black/5">
        <a href="#top" className="flex items-center gap-2 font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-tr from-indigo-500 to-fuchsia-500 text-white shadow-md">
            ◆
          </span>
          <span className="tracking-tight">Prism</span>
        </a>

        <div className="hidden items-center gap-6 text-sm font-medium sm:flex">
          <a href="#features" className="opacity-70 transition hover:opacity-100">
            Features
          </a>
          <a href="#stats" className="opacity-70 transition hover:opacity-100">
            Stats
          </a>
          <a href="#playground" className="opacity-70 transition hover:opacity-100">
            Playground
          </a>
        </div>

        <button
          onClick={toggle}
          aria-label="Toggle color theme"
          className="relative grid h-9 w-9 place-items-center rounded-xl border border-black/10 bg-white/40 transition hover:scale-105 active:scale-95 dark:border-white/10 dark:bg-white/5"
        >
          <span className="text-base">{mounted ? (isDark ? "🌙" : "☀️") : "☀️"}</span>
        </button>
      </nav>
    </motion.header>
  );
}
