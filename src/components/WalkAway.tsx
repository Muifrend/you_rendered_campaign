import { motion } from "motion/react";
import { EASE_OUT_EXPO, STAGGER_CHILDREN } from "../lib/motion";

const outcomes = [
  "A personal website, live on the internet",
  "A domain that is yours",
  "A shareable link that replaces your resume",
  "The confidence to keep building",
  "A room full of people doing the same thing",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: STAGGER_CHILDREN,
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

export function WalkAway() {
  return (
    <section className="py-20 md:py-[120px] px-6">
      <div className="max-w-[480px] md:max-w-[720px] mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.h2
            variants={itemVariants}
            className="text-[clamp(2rem,7vw,4.5rem)] font-display font-bold leading-tight tracking-tight mb-12"
          >
            After one evening, you leave with:
          </motion.h2>

          <motion.div variants={containerVariants} className="space-y-6 md:space-y-8">
            {outcomes.map((outcome, i) => (
              <motion.p
                key={i}
                variants={itemVariants}
                className="text-text-primary text-xl md:text-3xl font-display font-bold leading-snug"
              >
                {outcome}
              </motion.p>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
