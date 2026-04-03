interface RadialGlowProps {
  className?: string;
}

export function RadialGlow({ className = "" }: RadialGlowProps) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none ${className}`}
      style={{
        background:
          "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(184, 255, 60, 0.06), transparent)",
      }}
      aria-hidden="true"
    />
  );
}
