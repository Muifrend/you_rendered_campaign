interface ButtonProps {
  variant: "primary" | "secondary";
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function Button({ variant, href, children, className = "" }: ButtonProps) {
  const base =
    "inline-flex items-center justify-center w-full h-[52px] uppercase tracking-[0.08em] font-medium text-sm transition-all duration-200 no-underline";

  const variants = {
    primary:
      "bg-accent text-black hover:shadow-[0_0_24px_rgba(184,255,60,0.3)]",
    secondary:
      "border border-white text-white hover:bg-white hover:text-black",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
