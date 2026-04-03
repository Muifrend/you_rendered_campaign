import { motion } from "motion/react";
import { BLUR_TRANSITION, STAGGER_CHILDREN_SLOW } from "../../lib/motion";

interface BlurFadeTextProps {
  text: string;
  className?: string;
  delay?: number;
  trigger?: "mount" | "inView";
}

const wordVariants = {
  hidden: { opacity: 0, filter: "blur(12px)" },
  visible: { opacity: 1, filter: "blur(0px)" },
};

export function BlurFadeText({
  text,
  className = "",
  delay = 0,
  trigger = "mount",
}: BlurFadeTextProps) {
  const words = text.split(" ");

  const containerProps =
    trigger === "mount"
      ? {
          initial: "hidden" as const,
          animate: "visible" as const,
        }
      : {
          initial: "hidden" as const,
          whileInView: "visible" as const,
          viewport: { once: true, amount: 0.5 },
        };

  return (
    <motion.div
      {...containerProps}
      transition={{ ...STAGGER_CHILDREN_SLOW, delayChildren: delay }}
      className={className}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={wordVariants}
          transition={BLUR_TRANSITION}
          className="inline-block mr-[0.3em]"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}
