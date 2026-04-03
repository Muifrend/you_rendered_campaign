import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "../lib/motion";

export function WhyNow() {
  return (
    <section className="py-20 md:py-[120px] px-6">
      <div className="max-w-[480px] md:max-w-[720px] mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="relative"
        >
          {/* Before */}
          <motion.p
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 },
            }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="text-text-secondary text-lg md:text-xl line-through decoration-text-secondary/40 mb-4"
          >
            "I don't know how to code a website."
          </motion.p>

          {/* After */}
          <motion.h2
            variants={{
              hidden: { opacity: 0, filter: "blur(12px)" },
              visible: { opacity: 1, filter: "blur(0px)" },
            }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE_OUT_EXPO }}
            className="text-[clamp(2rem,7vw,4.5rem)] font-display font-bold leading-tight tracking-tight text-text-primary"
          >
            You don't need to. Not anymore.
          </motion.h2>

          {/* Supporting line */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 12 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, delay: 0.7, ease: EASE_OUT_EXPO }}
            className="text-text-secondary text-base md:text-lg mt-6 max-w-[480px]"
          >
            AI-assisted tools collapsed the learning curve. Your taste is the only prerequisite now.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
