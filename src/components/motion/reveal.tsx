"use client";

import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";
import {
  fadeIn,
  fadeUp,
  scaleIn,
  slideIn,
  slideInLeft,
  slideUp,
  stagger,
  staggerFast,
  tweenOut,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type RevealProps = HTMLMotionProps<"div"> & {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** When false, skip motion (useful for SSR-safe shells). Default true. */
  enabled?: boolean;
};

function useMotionSafe() {
  return useReducedMotion();
}

export function FadeIn({
  children,
  className,
  delay = 0,
  enabled = true,
  ...props
}: RevealProps) {
  const reduce = useMotionSafe();
  if (!enabled || reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={tweenOut(0.45, delay)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function FadeUp({
  children,
  className,
  delay = 0,
  enabled = true,
  ...props
}: RevealProps) {
  const reduce = useMotionSafe();
  if (!enabled || reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={tweenOut(0.55, delay)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SlideIn({
  children,
  className,
  delay = 0,
  from = "right",
  enabled = true,
  ...props
}: RevealProps & { from?: "left" | "right" | "up" }) {
  const reduce = useMotionSafe();
  if (!enabled || reduce) {
    return <div className={className}>{children}</div>;
  }
  const initial =
    from === "left"
      ? { opacity: 0, x: -18 }
      : from === "up"
        ? { opacity: 0, y: 18 }
        : { opacity: 0, x: 18 };

  return (
    <motion.div
      className={className}
      initial={initial}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={tweenOut(0.5, delay)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function ScaleIn({
  children,
  className,
  delay = 0,
  enabled = true,
  ...props
}: RevealProps) {
  const reduce = useMotionSafe();
  if (!enabled || reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={tweenOut(0.5, delay)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  fast = false,
  ...props
}: RevealProps & { fast?: boolean }) {
  const reduce = useMotionSafe();
  if (reduce) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={fast ? staggerFast : stagger}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  variant = "up",
  ...props
}: RevealProps & { variant?: "up" | "fade" | "scale" | "left" | "right" }) {
  const map = {
    up: fadeUp,
    fade: fadeIn,
    scale: scaleIn,
    left: slideInLeft,
    right: slideIn,
  };
  return (
    <motion.div className={className} variants={map[variant] ?? slideUp} {...props}>
      {children}
    </motion.div>
  );
}

export function RevealOnView({
  children,
  className,
  delay = 0,
  ...props
}: RevealProps) {
  const reduce = useMotionSafe();
  if (reduce) {
    return <div className={cn(className)}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={tweenOut(0.55, delay)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
