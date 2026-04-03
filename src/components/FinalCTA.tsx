import { motion } from "motion/react";
import { BlurFadeText } from "./primitives/BlurFadeText";
import { Button } from "./primitives/Button";
import { RadialGlow } from "./primitives/RadialGlow";
import { EASE_OUT_EXPO } from "../lib/motion";

export function FinalCTA() {
  return (
    <section className="relative py-24 md:py-[160px] px-6 overflow-hidden">
      <RadialGlow />

      <div className="relative z-10 max-w-[480px] md:max-w-[720px] mx-auto">
        <BlurFadeText
          text="The internet is wide open. Claim your corner."
          className="text-[clamp(2rem,7vw,4.5rem)] font-display font-bold leading-tight tracking-tight mb-12"
          trigger="inView"
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.6, ease: EASE_OUT_EXPO }}
          className="space-y-4 max-w-[320px]"
        >
          <Button variant="primary" href="https://t.me/+e_hyfJj_EvNlZGJk">
            Join the Build
          </Button>
          <Button variant="secondary" href="https://t.me/+e_hyfJj_EvNlZGJk">
            RSVP
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1, ease: EASE_OUT_EXPO }}
          className="text-text-secondary text-sm mt-8"
        >
          No experience needed. Just show up ready to start.
        </motion.p>
      </div>
    </section>
  );
}
