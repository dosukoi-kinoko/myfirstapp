"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  suffix = "",
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-center justify-between text-sm">
        <span className="opacity-70">{label}</span>
        <span className="font-mono tabular-nums opacity-90">
          {value}
          {suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider h-3 w-full cursor-pointer touch-none appearance-none rounded-full bg-black/10 dark:bg-white/15"
      />
    </label>
  );
}

export default function Playground() {
  const [angle, setAngle] = useState(120);
  const [hue, setHue] = useState(245);
  const [spread, setSpread] = useState(90);
  const [radius, setRadius] = useState(28);
  const [copied, setCopied] = useState(false);

  const c1 = `hsl(${hue} 85% 60%)`;
  const c2 = `hsl(${(hue + spread) % 360} 85% 60%)`;
  const c3 = `hsl(${(hue + spread * 2) % 360} 85% 62%)`;

  const css = useMemo(
    () => `background: linear-gradient(${angle}deg, ${c1}, ${c2}, ${c3});\nborder-radius: ${radius}px;`,
    [angle, c1, c2, c3, radius],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked — ignore */
    }
  };

  return (
    <section id="playground" className="mx-auto w-[min(92%,72rem)] py-16 sm:py-28">
      <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Remix it <span className="text-gradient">live</span>
        </h2>
        <p className="mt-4 opacity-70">
          Drag the sliders and watch the preview update instantly. Happy with
          it? Copy the CSS.
        </p>
      </div>

      <div className="grid items-stretch gap-6 lg:grid-cols-2">
        {/* Live preview */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative grid min-h-[20rem] place-items-center overflow-hidden p-2"
          style={{
            background: `linear-gradient(${angle}deg, ${c1}, ${c2}, ${c3})`,
            borderRadius: radius,
          }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-2xl bg-white/15 px-6 py-4 text-center backdrop-blur-md"
          >
            <div className="text-sm font-medium text-white/80">preview</div>
            <div className="text-2xl font-bold text-white">Your gradient ✨</div>
          </motion.div>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="glass flex flex-col gap-5 rounded-3xl p-7 shadow-xl shadow-black/5"
        >
          <Slider label="Angle" value={angle} min={0} max={360} suffix="°" onChange={setAngle} />
          <Slider label="Base hue" value={hue} min={0} max={360} onChange={setHue} />
          <Slider label="Hue spread" value={spread} min={10} max={160} onChange={setSpread} />
          <Slider label="Corner radius" value={radius} min={0} max={64} suffix="px" onChange={setRadius} />

          <pre className="mt-1 overflow-x-auto rounded-2xl bg-black/80 p-4 text-xs leading-relaxed text-emerald-300">
            <code>{css}</code>
          </pre>

          <button
            onClick={copy}
            className="rounded-2xl bg-gradient-to-tr from-indigo-500 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition active:scale-95"
          >
            {copied ? "Copied! ✓" : "Copy CSS"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
