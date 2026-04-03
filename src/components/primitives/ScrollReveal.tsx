import { motion } from "motion/react";
import { EASE_OUT_EXPO, REVEAL_TRANSITION } from "../../lib/motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  stagger?: boolean;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
  stagger = false,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.3 }}
      transition={
        stagger
          ? { ...REVEAL_TRANSITION, delay, staggerChildren: 0.1, ease: EASE_OUT_EXPO }
          : { ...REVEAL_TRANSITION, delay }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
