"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cardHover, springSoft } from "@/lib/motion";
import { cn } from "@/lib/utils";

type MotionCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Disable lift on hover */
  static?: boolean;
  onClick?: () => void;
  href?: never;
};

/**
 * Interactive surface with Apple-soft lift + shadow deepen on hover.
 */
export function MotionCard({
  children,
  className,
  static: isStatic = false,
  onClick,
}: MotionCardProps) {
  const reduce = useReducedMotion();

  if (reduce || isStatic) {
    return (
      <div
        className={cn("atelier-card", className)}
        onClick={onClick}
        role={onClick ? "button" : undefined}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={cn("atelier-card atelier-card-interactive", className)}
      initial="rest"
      whileHover="hover"
      whileTap="tap"
      variants={cardHover}
      transition={springSoft}
      onClick={onClick}
      role={onClick ? "button" : undefined}
    >
      {children}
    </motion.div>
  );
}
