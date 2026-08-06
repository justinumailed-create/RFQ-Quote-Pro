"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { AnimatedNumber } from "@/components/motion/animated-number";
import { fadeUp, springSoft } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Parsed =
  | { kind: "currency"; n: number }
  | { kind: "number"; n: number }
  | { kind: "text" };

function parseStatValue(value: string): Parsed {
  const trimmed = value.trim();
  if (/^\$[\d,]+(\.\d+)?$/.test(trimmed)) {
    return { kind: "currency", n: Number(trimmed.replace(/[$,]/g, "")) };
  }
  if (/^-?[\d,]+(\.\d+)?$/.test(trimmed)) {
    return { kind: "number", n: Number(trimmed.replace(/,/g, "")) };
  }
  return { kind: "text" };
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  className,
  animateValue = true,
}: {
  label: string;
  value: string;
  hint?: string;
  icon?: LucideIcon;
  className?: string;
  animateValue?: boolean;
}) {
  const reduce = useReducedMotion();
  const parsed = animateValue ? parseStatValue(value) : { kind: "text" as const };

  return (
    <motion.div
      variants={fadeUp}
      whileHover={reduce ? undefined : { y: -3, transition: springSoft }}
      className={cn(
        "atelier-card rounded-2xl border border-stone-100 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03),0_8px_24px_rgba(0,0,0,0.04)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_40px_rgba(0,0,0,0.08)]",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone-400">
            {label}
          </p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-stone-900 sm:text-3xl">
            {parsed.kind === "currency" ? (
              <AnimatedNumber
                value={parsed.n}
                format={(n) =>
                  new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }).format(n)
                }
              />
            ) : parsed.kind === "number" ? (
              <AnimatedNumber value={parsed.n} />
            ) : (
              value
            )}
          </p>
          {hint && <p className="mt-1.5 text-sm text-stone-500">{hint}</p>}
        </div>
        {Icon && (
          <motion.div
            whileHover={reduce ? undefined : { scale: 1.06 }}
            transition={springSoft}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-stone-50 text-stone-600"
          >
            <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
