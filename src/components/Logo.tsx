type LogoProps = {
  className?: string;
  variant?: "default" | "bold";
};

export function Logo({ className = "", variant = "default" }: LogoProps) {
  return (
    <span
      className={`font-serif tracking-wide text-poca-red ${variant === "bold" ? "text-2xl font-bold leading-tight md:text-3xl" : "text-lg font-semibold md:text-xl"} ${className}`}
    >
      POCA
      <br className={variant === "bold" ? "md:hidden" : "hidden"} />
      <span className={variant === "bold" ? "hidden md:inline"> </span>
      PIZZERIA
    </span>
  );
}
