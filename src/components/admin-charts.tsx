"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

type Point = { month: string; count: number };

export function BarChart({
  data,
  label,
  className,
}: {
  data: Point[];
  label: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const max = Math.max(...data.map((d) => d.count), 1);

  return (
    <div className={cn("rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow sm:p-6", className)}>
      <h3 className="text-sm font-semibold text-stone-900">{label}</h3>
      <div className="mt-6 flex h-48 items-end gap-2 sm:gap-3">
        {data.map((d, i) => {
          const pct = (d.count / max) * 100;
          return (
            <div key={d.month} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-[11px] font-medium text-stone-500">{d.count}</span>
              <div className="relative flex h-36 w-full items-end justify-center">
                <motion.div
                  className="w-full max-w-10 rounded-t-lg bg-stone-900"
                  initial={reduce ? false : { height: 0 }}
                  whileInView={{ height: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.7,
                    delay: i * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={reduce ? { height: `${pct}%` } : undefined}
                />
              </div>
              <span className="text-[11px] text-stone-400">{d.month}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function AreaChart({
  data,
  label,
  className,
}: {
  data: Point[];
  label: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const max = Math.max(...data.map((d) => d.count), 1);
  const min = Math.min(...data.map((d) => d.count));
  const pad = 8;
  const w = 320;
  const h = 140;
  const points = data.map((d, i) => {
    const x = pad + (i / (data.length - 1)) * (w - pad * 2);
    const y = h - pad - ((d.count - min) / (max - min || 1)) * (h - pad * 2);
    return { x, y, ...d };
  });
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = `${line} L${points[points.length - 1].x},${h - pad} L${points[0].x},${h - pad} Z`;

  return (
    <div className={cn("rounded-2xl border border-stone-100 bg-white p-5 atelier-shadow sm:p-6", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-semibold text-stone-900">{label}</h3>
        <p className="text-xs text-stone-400">
          {data[0]?.count} → {data[data.length - 1]?.count}
        </p>
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-4 h-44 w-full overflow-visible">
        <motion.path
          d={area}
          fill="rgba(28,25,23,0.06)"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
        <motion.path
          d={line}
          fill="none"
          stroke="#1c1917"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
        {points.map((p, i) => (
          <motion.circle
            key={p.month}
            cx={p.x}
            cy={p.y}
            r="4"
            fill="#1c1917"
            initial={reduce ? false : { scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.45 + i * 0.08, type: "spring", stiffness: 300, damping: 18 }}
          />
        ))}
      </svg>
      <div className="mt-1 flex justify-between px-1 text-[11px] text-stone-400">
        {data.map((d) => (
          <span key={d.month}>{d.month}</span>
        ))}
      </div>
    </div>
  );
}
