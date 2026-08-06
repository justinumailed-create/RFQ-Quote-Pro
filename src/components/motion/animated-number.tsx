"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

type AnimatedNumberProps = {
  value: number;
  /** Format before render. Default: locale integer. */
  format?: (n: number) => string;
  className?: string;
  /** Spring duration feel — higher = slower. Default 0.9s-ish. */
  stiffness?: number;
  damping?: number;
};

/**
 * Smooth counting number — Stripe/Linear dashboard style.
 */
export function AnimatedNumber({
  value,
  format = (n) =>
    new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n),
  className,
  stiffness = 90,
  damping = 22,
}: AnimatedNumberProps) {
  const reduce = useReducedMotion();
  const mv = useMotionValue(reduce ? value : 0);
  const spring = useSpring(mv, { stiffness, damping, mass: 0.8 });
  const formatRef = useRef(format);
  formatRef.current = format;
  const [display, setDisplay] = useState(() => format(reduce ? value : 0));
  const mounted = useRef(false);

  useEffect(() => {
    if (reduce) {
      setDisplay(formatRef.current(value));
      return;
    }
    if (!mounted.current) {
      mv.set(0);
      mounted.current = true;
    }
    mv.set(value);
  }, [value, reduce, mv]);

  useEffect(() => {
    if (reduce) return;
    const unsub = spring.on("change", (latest) => {
      setDisplay(formatRef.current(latest));
    });
    return unsub;
  }, [spring, reduce]);

  return (
    <motion.span className={cn("tabular-nums", className)}>{display}</motion.span>
  );
}

/** Convenience for currency with animated digits. */
export function AnimatedCurrency({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  return (
    <AnimatedNumber
      value={value}
      className={className}
      format={(n) =>
        new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format(n)
      }
    />
  );
}

/** Percentage counter e.g. confidence score */
export function AnimatedPercent({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  return (
    <AnimatedNumber
      value={value}
      className={className}
      format={(n) => `${Math.round(n)}%`}
    />
  );
}
