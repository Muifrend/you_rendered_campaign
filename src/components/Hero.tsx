import { motion } from "motion/react";
import { BlurFadeText } from "./primitives/BlurFadeText";
import { Button } from "./primitives/Button";
import { RadialGlow } from "./primitives/RadialGlow";
import { ScrollIndicator } from "./primitives/ScrollIndicator";
import { EASE_OUT_EXPO } from "../lib/motion";

export function Hero() {
  const headlineDelay = 0.3;
  const headlineWords = 7; // "You are not late. You are early."
  const subDelay = headlineDelay + headlineWords * 0.15 + 0.2;
  const ctaDelay = subDelay + 0.4;

  return (
    <section className="relative h-[100svh] flex flex-col justify-center px-6 overflow-hidden">
      <RadialGlow />

      <div className="relative z-10 w-full max-w-[480px] md:max-w-[720px] mx-auto">
        {/* Overline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="font-mono text-xs text-text-secondary tracking-[0.1em] mb-6"
        >
          // a workshop on building what's yours
        </motion.p>

        {/* Headline */}
        <BlurFadeText
          text="You are not late. You are early."
          className="text-[clamp(3rem,12vw,8rem)] font-display font-bold leading-[0.95] tracking-tight"
          delay={headlineDelay}
        />

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: subDelay, ease: EASE_OUT_EXPO }}
          className="text-text-secondary text-lg md:text-xl mt-6 max-w-[480px]"
        >
          Build a personal website that proves you were here before everyone else.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: ctaDelay, ease: EASE_OUT_EXPO }}
          className="mt-10 max-w-[320px]"
        >
          <Button variant="primary" href="https://t.me/+e_hyfJj_EvNlZGJk">
            Join the Build
          </Button>
        </motion.div>
      </div>

      <ScrollIndicator />
    </section>
  );
}
