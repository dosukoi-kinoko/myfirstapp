"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

function Counter({
  to,
  suffix = "",
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setValue(v),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const stats = [
  { to: 60, suffix: "fps", label: "Buttery animations", decimals: 0 },
  { to: 0, suffix: "kb", label: "Runtime CSS config", decimals: 0 },
  { to: 100, suffix: "", label: "Lighthouse-ready", decimals: 0 },
  { to: 1, suffix: "-click", label: "Deploy to Vercel", decimals: 0 },
];

export default function Stats() {
  return (
    <section id="stats" className="mx-auto w-[min(92%,72rem)] py-12 sm:py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 shadow-xl shadow-black/5 sm:grid-cols-4 sm:p-12"
      >
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-4xl font-bold tracking-tight text-gradient sm:text-5xl">
              <Counter to={s.to} suffix={s.suffix} decimals={s.decimals} />
            </div>
            <div className="mt-2 text-sm opacity-70">{s.label}</div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
