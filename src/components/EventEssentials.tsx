import { motion } from "motion/react";
import { EASE_OUT_EXPO } from "../lib/motion";

const details = [
  { label: "Event", value: "You, Rendered" },
  { label: "Date", value: "Monday, April 13" },
  { label: "Time", value: "5:30 PM → ~7:00 PM" },
  { label: "Location", value: "Shared in Telegram" },
  { label: "Bring", value: "Your laptop + an idea of who you are" },
];

export function EventEssentials() {
  return (
    <section className="py-20 md:py-[120px] px-6">
      <motion.div
        initial={{ opacity: 0, scale: 1.02, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="max-w-[420px] mx-auto border border-border p-8 relative"
      >
        {/* Top section */}
        <div className="space-y-5">
          {details.slice(0, 3).map((item) => (
            <div key={item.label}>
              <p className="font-mono text-xs text-text-secondary uppercase tracking-[0.1em] mb-1">
                {item.label}
              </p>
              <p className="font-display text-lg text-text-primary font-medium">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Ticket perforation */}
        <div className="border-t border-dashed border-text-secondary/30 my-6" />

        {/* Bottom section */}
        <div className="space-y-5">
          {details.slice(3).map((item) => (
            <div key={item.label}>
              <p className="font-mono text-xs text-text-secondary uppercase tracking-[0.1em] mb-1">
                {item.label}
              </p>
              <p className="font-display text-lg text-text-primary font-medium">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
