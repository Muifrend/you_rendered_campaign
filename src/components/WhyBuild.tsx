import { motion } from "motion/react";
import { ScrollReveal } from "./primitives/ScrollReveal";
import { EASE_OUT_EXPO, STAGGER_CHILDREN } from "../lib/motion";

const blocks = [
  {
    title: "Ownership",
    body: "Social profiles rent your identity. A website is the deed.",
  },
  {
    title: "Signal",
    body: "A personal site tells the world you build things, not just consume them.",
  },
  {
    title: "Visibility",
    body: "Recruiters, collaborators, and future co-founders Google you. Control what they find.",
  },
  {
    title: "Range",
    body: "Show projects, writing, photos, experiments, taste. A resume cannot hold all of that.",
  },
  {
    title: "Permanence",
    body: "Platforms come and go. Your domain stays.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: STAGGER_CHILDREN,
  },
};

const blockVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE_OUT_EXPO },
  },
};

export function WhyBuild() {
  return (
    <section className="py-20 md:py-[120px] px-6">
      <div className="max-w-[480px] md:max-w-[720px] mx-auto">
        <ScrollReveal>
          <h2 className="text-[clamp(2rem,7vw,4.5rem)] font-display font-bold leading-tight tracking-tight mb-16">
            Why build your own site?
          </h2>
        </ScrollReveal>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-10"
        >
          {blocks.map((block) => (
            <motion.div
              key={block.title}
              variants={blockVariants}
              className="border-l-2 border-accent/60 pl-6"
            >
              <h3 className="text-xl md:text-2xl font-display font-bold text-text-primary mb-1">
                {block.title}
              </h3>
              <p className="text-text-secondary text-base leading-relaxed">
                {block.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
