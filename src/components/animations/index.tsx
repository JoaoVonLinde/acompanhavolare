"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from "motion/react";

export const motionTiming = {
  hover: 0.12,
  click: 0.1,
  micro: 0.15,
  component: 0.2,
  entry: 0.3,
  special: 0.45,
};
const ease = [0.22, 1, 0.36, 1] as const;
type MotionDiv = HTMLMotionProps<"div">;

export function FadeIn({
  timing = "entry",
  ...props
}: MotionDiv & { timing?: keyof typeof motionTiming }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduced ? 0 : motionTiming[timing], ease }}
      {...props}
    />
  );
}

export function SlideIn(props: MotionDiv) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : motionTiming.entry, ease }}
      {...props}
    />
  );
}

export function ScaleIn(props: MotionDiv) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduced ? 0 : motionTiming.component, ease }}
      {...props}
    />
  );
}

export function Reveal(props: MotionDiv) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: reduced ? 0 : motionTiming.entry, ease }}
      {...props}
    />
  );
}

export function StaggerContainer(props: MotionDiv) {
  const reduced = useReducedMotion();
  const variants: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: reduced ? 0 : 0.05 } },
  };
  return (
    <motion.div
      variants={variants}
      initial={reduced ? false : "hidden"}
      animate="visible"
      {...props}
    />
  );
}

export function StaggerItem(props: MotionDiv) {
  const reduced = useReducedMotion();
  const variants: Variants = {
    hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduced ? 0 : motionTiming.entry, ease },
    },
  };
  return <motion.div variants={variants} {...props} />;
}

export function AnimatedPresence(
  props: React.ComponentProps<typeof AnimatePresence>,
) {
  return <AnimatePresence initial={false} {...props} />;
}

export function ContentTransition(props: MotionDiv) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduced ? 0 : motionTiming.component, ease }}
      {...props}
    />
  );
}
